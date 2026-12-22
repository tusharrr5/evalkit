import os
import secrets
from contextlib import contextmanager
from uuid import uuid4

from sqlalchemy import create_engine, text

db = create_engine(os.environ["DATABASE_URL"], pool_pre_ping=True)
tables = {
    "customers": "id int primary key, name text not null",
    "slots": "id int primary key, day date not null, time time not null, unique(day,time)",
    "appointments": "id int primary key, customer int not null, slot int not null, notified boolean not null",
}


def setup():
    with db.begin() as c:
        c.exec_driver_sql("CREATE SCHEMA IF NOT EXISTS fixture")
        for name, columns in tables.items():
            c.exec_driver_sql(f"CREATE TABLE IF NOT EXISTS fixture.{name} ({columns})")


@contextmanager
def sandbox(initial):
    name = "run_" + uuid4().hex
    password = secrets.token_hex(24)
    with db.begin() as c:
        c.exec_driver_sql(f"CREATE ROLE {name} LOGIN PASSWORD '{password}'")
        c.exec_driver_sql(f"CREATE SCHEMA {name}")
        c.exec_driver_sql(f"GRANT USAGE ON SCHEMA {name} TO {name}")
        for table in tables:
            target = f"{name}.{table}"
            c.exec_driver_sql(
                f"CREATE TABLE {target} (LIKE fixture.{table} INCLUDING ALL)"
            )
            if rows := initial[table]:
                keys = list(rows[0])
                assert all(k.isidentifier() for k in keys)
                c.execute(
                    text(
                        f"INSERT INTO {target} ({','.join(keys)}) VALUES ({','.join(':' + k for k in keys)})"
                    ),
                    rows,
                )
            c.exec_driver_sql(f"GRANT SELECT ON {target} TO {name}")
        c.exec_driver_sql(
            f"GRANT INSERT, UPDATE, DELETE ON {name}.appointments TO {name}"
        )
    engine = create_engine(
        db.url.set(username=name, password=password),
        connect_args={"options": f"-c search_path={name}"},
    )
    try:
        yield name, Tools(engine)
    finally:
        engine.dispose()
        with db.begin() as c:
            c.exec_driver_sql(f"DROP SCHEMA {name} CASCADE")
            c.exec_driver_sql(f"DROP ROLE {name}")


def snapshot(name):
    with db.begin() as c:
        return {
            t: c.exec_driver_sql(f"SELECT to_jsonb(r) FROM {name}.{t} r ORDER BY id")
            .scalars()
            .all()
            for t in tables
        }


class Tools:
    def __init__(self, engine):
        self.engine = engine

    def query(self, sql, **args):
        with self.engine.begin() as c:
            return [dict(row) for row in c.execute(text(sql), args).mappings()]

    def list_available_slots(self):
        return self.query(
            "SELECT id FROM slots WHERE id NOT IN (SELECT slot FROM appointments) ORDER BY id"
        )

    def list_appointments(self):
        return self.query("SELECT * FROM appointments WHERE customer=1 ORDER BY id")

    def create_appointment(self, slot):
        # Deliberately permit repeat submissions by the same customer to test idempotency.
        return self.query(
            """INSERT INTO appointments SELECT
   (SELECT coalesce(max(id),0)+1 FROM appointments),1,id,false FROM slots
   WHERE id=:slot AND NOT EXISTS (SELECT FROM appointments WHERE slot=:slot AND customer<>1)
   RETURNING *""",
            slot=slot,
        )

    def reschedule_appointment(self, slot):
        return self.query(
            """UPDATE appointments SET slot=:slot,notified=false WHERE customer=1
   AND EXISTS (SELECT FROM slots WHERE id=:slot)
   AND NOT EXISTS (SELECT FROM appointments WHERE slot=:slot AND customer<>1) RETURNING *""",
            slot=slot,
        )

    def cancel_appointment(self):
        return self.query("DELETE FROM appointments WHERE customer=1 RETURNING *")

    def send_notification(self):
        return self.query(
            "UPDATE appointments SET notified=true WHERE customer=1 RETURNING *"
        )
