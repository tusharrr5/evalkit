import json
import os
from contextlib import asynccontextmanager
from threading import Event, Thread
from typing import Literal

from fastapi import FastAPI, HTTPException, Response
from fastapi.encoders import jsonable_encoder
from pydantic import BaseModel
from sqlalchemy.exc import IntegrityError

from contracts import Agent, Request, contract
from evaluator import summary, validate
from jobs import agents, enqueue, initialize, read, scenarios, work, write


@asynccontextmanager
async def lifespan(app):
    initialize()
    stop = Event()
    worker = Thread(target=work, args=(stop,), daemon=True)
    worker.start()
    yield
    stop.set()
    worker.join(timeout=35)


app = FastAPI(title="EvalKit", lifespan=lifespan)
app.get("/api/agents")(agents)
app.get("/api/scenarios")(scenarios)
app.get("/api/business-contracts")(scenarios)


@app.put("/api/agents")
def configure(agent: Agent):
    if agent.model != "offline":
        if not os.getenv("GEMINI_API_KEY"):
            raise HTTPException(422, "Set GEMINI_API_KEY before enabling Gemini")
        if not agent.input_per_million or not agent.output_per_million:
            raise HTTPException(422, "Enter both token prices for Gemini")
    write(
        "UPDATE agents SET data=cast(:data as jsonb) WHERE version=:v",
        v=agent.version,
        data=agent.model_dump_json(),
    )
    return agent


@app.post("/api/scenarios", status_code=201)
def create(request: Request):
    try:
        r = contract(request)
        write(
            "INSERT INTO business_contracts VALUES(:id,cast(:data as jsonb))",
            id=request.id,
            data=json.dumps(r),
        )
        return r
    except ValueError as exc:
        raise HTTPException(422, str(exc)) from exc
    except IntegrityError as exc:
        raise HTTPException(409, "Scenario ID already exists") from exc


class Launch(BaseModel):
    version: Literal["V1", "V2", "both"] = "both"
    scenario: str | None = None
    demo: bool = False


@app.post("/api/runs", status_code=202)
def run(body: Launch):
    configs = [a for a in agents() if body.version in ("both", a["version"])]
    cases = [
        r for r in scenarios() if body.scenario is None or r["id"] == body.scenario
    ]
    if not cases:
        raise HTTPException(404, "Unknown scenario")
    if body.demo:
        configs = [dict(a, model="offline") for a in agents()]
        from dataset import dataset

        cases = dataset()
    return enqueue(configs, cases)


@app.get("/api/runs")
def history():
    return read(
        "SELECT id,seed,created,status,configs,total,done,comparison,error FROM jobs ORDER BY id DESC"
    )


def first(rows):
    if not rows:
        raise HTTPException(404, "Evidence not found")
    return rows[0]


@app.get("/api/runs/{id}")
def detail(id: int):
    job = first(read("SELECT * FROM jobs WHERE id=:id", id=id))
    job["runs"] = [
        dict(x["data"], id=x["id"])
        for x in read(
            "SELECT id,data FROM evaluation_results WHERE job=:id ORDER BY id", id=id
        )
    ]
    order = {r["id"]: i for i, r in enumerate(job["cases"])}
    job["runs"].sort(key=lambda r: (r["version"], order[r["scenario"]]))
    return job


@app.get("/api/evaluations/{id}/diff")
def diff(id: int):
    return first(read("SELECT data FROM evaluation_results WHERE id=:id", id=id))[
        "data"
    ]


@app.get("/api/validation")
def validation():
    return validate(scenarios())


@app.get("/api/runs/{id}/comparison")
def comparison(id: int):
    job = detail(id)
    return {"comparison": job["comparison"], "runs": job["runs"]}


@app.get("/api/runs/{id}/report.{fmt}")
def report(id: int, fmt: Literal["json", "md"]):
    job = detail(id)
    if job["status"] != "complete":
        raise HTTPException(409, "Run incomplete")
    headers = {"Content-Disposition": f'attachment; filename="evalkit-{id}.{fmt}"'}
    if fmt == "json":
        return Response(
            json.dumps(jsonable_encoder(job), ensure_ascii=False, indent=2),
            media_type="application/json",
            headers=headers,
        )
    lines = [f"# EvalKit release report · Run {id}", str(job["created"])]
    for version, gate in job["comparison"].items():
        lines.extend(
            [
                f"## Agent {version} · {gate['verdict']}",
                *[f"- {x}" for x in gate["reasons"]],
                "",
                *[
                    f"- {k} — {v if v is not None else 'N/A'}"
                    for k, v in gate["metrics"].items()
                ],
            ]
        )
    lines.append("## Evidence")
    for r in job["runs"]:
        lines.extend(
            [
                f"### {r['version']} · {r['scenario']} · {r['fault']}",
                f"Model {r['model']} · {r['latency_ms']} ms · {r.get('tokens') or 'offline'} · estimated USD {r['cost_usd']:.8f}",
                f"Claimed {r['claim']} — {', '.join(r['issues']) or 'Pass'}",
                "",
                *[
                    f"- {k.title()} appointments `{json.dumps(r[k]['appointments'])}`"
                    for k in ("before", "expected", "actual")
                ],
            ]
        )
    return Response("\n".join(lines), media_type="text/markdown", headers=headers)


@app.get("/api/health")
def health():
    rows = read("""SELECT id AS seed_id, done AS evaluations,
        (SELECT max(version) FROM schema_migrations) AS migration
        FROM jobs WHERE seed AND status='complete' AND done=total
        AND total=(SELECT count(*) FROM evaluation_results WHERE job=jobs.id)""")
    if not rows:
        raise HTTPException(503, "Baseline evidence incomplete")
    return {"status": "ready", **rows[0]}


@app.post("/api/runs/{id}/break-evaluator")
def break_evaluator(id: int):
    job = detail(id)
    if job["status"] != "complete":
        raise HTTPException(409, "Run incomplete")
    # A deliberately broken evaluator accepts every reference. Never persist it.
    simulated = validate(job["cases"], lambda *_: [])
    gate = summary(job["runs"], simulated)
    return {**simulated, "verdict": gate["verdict"]}
