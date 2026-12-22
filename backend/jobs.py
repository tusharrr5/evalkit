import json
import logging

from sqlalchemy import text

from contracts import Agent
from dataset import dataset
from evaluator import summary, validate
from runner import simulate
from sandbox import db, setup


def read(sql, **args):
    with db.begin() as c:
        return [dict(x) for x in c.execute(text(sql), args).mappings()]


def write(sql, **args):
    with db.begin() as c:
        c.execute(text(sql), args)


def agents():
    return [x["data"] for x in read("SELECT data FROM agents ORDER BY version")]


def scenarios():
    return [x["data"] for x in read("SELECT data FROM business_contracts ORDER BY id")]


def enqueue(configs, cases, *, inline=False):
    return read(
        "INSERT INTO jobs (configs,cases,total,status) VALUES (cast(:a as jsonb), cast(:b as jsonb),:n,:status) RETURNING id",
        a=json.dumps(configs),
        b=json.dumps(cases),
        n=len(configs) * len(cases),
        status="running" if inline else "queued",
    )[0]


def initialize():
    setup()
    with db.begin() as c:
        c.exec_driver_sql("""CREATE TABLE IF NOT EXISTS agents(version text primary key,data jsonb not null);
  CREATE TABLE IF NOT EXISTS business_contracts(id text primary key,data jsonb not null);
  CREATE TABLE IF NOT EXISTS jobs(id serial primary key,created timestamptz default now(),status text default 'queued',configs jsonb,cases jsonb,total int,done int default 0,comparison jsonb,validation jsonb,error text);
  CREATE TABLE IF NOT EXISTS evaluation_results(id serial primary key,job int references jobs(id),data jsonb not null);
  REVOKE ALL ON business_contracts,evaluation_results,jobs,agents FROM PUBLIC""")
        c.exec_driver_sql("""
            CREATE TABLE IF NOT EXISTS schema_migrations (
                version int PRIMARY KEY, applied_at timestamptz DEFAULT now()
            );
            ALTER TABLE jobs ADD COLUMN IF NOT EXISTS seed boolean NOT NULL DEFAULT false;
            CREATE UNIQUE INDEX IF NOT EXISTS one_completed_seed ON jobs(seed)
                WHERE seed AND status='complete';
            CREATE INDEX IF NOT EXISTS results_job ON evaluation_results(job, id);
            INSERT INTO schema_migrations(version) VALUES (1) ON CONFLICT DO NOTHING
        """)
        for version in ["V1", "V2"]:
            agent = Agent(
                version=version,
                prompt="Identify the appointment operation and requested slot."
                if version == "V1"
                else "Distinguish verification from creation. Ask for clarification for uncertain dates and times.",
            )
            c.execute(
                text(
                    "INSERT INTO agents VALUES(:v,cast(:d as jsonb)) ON CONFLICT DO NOTHING"
                ),
                {"v": version, "d": agent.model_dump_json()},
            )
        for r in dataset():
            c.execute(
                text(
                    "INSERT INTO business_contracts VALUES(:id,cast(:d as jsonb)) ON CONFLICT DO NOTHING"
                ),
                {"id": r["id"], "d": json.dumps(r)},
            )
        c.exec_driver_sql(
            "UPDATE jobs SET status='failed',error='Worker interrupted' WHERE status='running'"
        )
    # Do not serve the UI until the offline baseline has committed its evidence.
    if not read("SELECT id FROM jobs WHERE seed AND status='complete'"):
        ticket = enqueue([dict(a, model="offline") for a in agents()], dataset())
        job = read(
            "UPDATE jobs SET seed=true,status='running' WHERE id=:id RETURNING *",
            **ticket,
        )[0]
        evaluate(job)


def work(stop):
    while not stop.is_set():
        try:
            batch = read("""UPDATE jobs SET status='running' WHERE id=(
   SELECT id FROM jobs WHERE status='queued' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED) RETURNING *""")
            if not batch:
                stop.wait(0.25)
                continue
            job = batch[0]
            try:
                evaluate(job)
            except Exception as exc:  # noqa: BLE001 - isolate individual job failures
                write(
                    "UPDATE jobs SET status='failed',error=:error WHERE id=:id",
                    id=job["id"],
                    error=f"{type(exc).__name__}: check model, database and worker configuration",
                )
        except Exception:
            logging.getLogger(__name__).exception("Queue unavailable")
            stop.wait(2)


def evaluate(job, workers=1):
    test = validate(job["cases"])
    comparison = {}
    saved = read("SELECT data FROM evaluation_results WHERE job=:id", id=job["id"])
    existing = {
        (row["data"]["version"], row["data"]["scenario"]): row["data"] for row in saved
    }

    def run_one(case):
        evidence = existing.get((agent.version, case["id"]))
        if evidence is not None:
            return evidence
        evidence = simulate(agent, case)
        with db.begin() as c:
            c.execute(
                text(
                    "INSERT INTO evaluation_results(job,data) VALUES(:id,cast(:data as jsonb))"
                ),
                {"id": job["id"], "data": json.dumps(evidence)},
            )
            c.execute(
                text("UPDATE jobs SET done=done+1 WHERE id=:id"), {"id": job["id"]}
            )
        return evidence

    for config in job["configs"]:
        agent = Agent(**config)
        if workers > 1:
            from concurrent.futures import ThreadPoolExecutor

            with ThreadPoolExecutor(max_workers=workers) as pool:
                runs = list(pool.map(run_one, job["cases"]))
        else:
            runs = list(map(run_one, job["cases"]))
        comparison[agent.version] = summary(runs, test)
    write(
        "UPDATE jobs SET status='complete',comparison=cast(:a as jsonb),validation=cast(:b as jsonb) WHERE id=:id",
        id=job["id"],
        a=json.dumps(comparison),
        b=json.dumps(test),
    )
