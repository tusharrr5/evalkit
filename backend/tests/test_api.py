import time

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.exc import ProgrammingError

from main import app
from sandbox import sandbox


def test_api():
    with TestClient(app) as c:
        case = c.get("/api/scenarios").json()[0]
        with sandbox(case["initial_state"]) as (_, tools):
            for table in ("evaluation_results", "business_contracts"):
                with pytest.raises(ProgrammingError):
                    tools.query(f"DELETE FROM public.{table} WHERE false RETURNING *")
        assert c.get("/api/validation").json()["reliable"]
        id = c.post("/api/runs", json={"demo": True}).json()["id"]
        path = f"/api/runs/{id}"
        for _ in range(300):
            job = c.get("/api/runs").json()[0]
            if job["status"] in ("complete", "failed"):
                break
            time.sleep(0.1)
        assert job["status"] == "complete", job
        data = c.get(path + "/comparison").json()
        assert len(data["runs"]) == 60
        assert [data["comparison"][v]["verdict"] for v in ("V1", "V2")] == [
            "Blocked",
            "Approved",
        ]
        assert c.get(path + "/report.json").json()["validation"]["reliable"]
        assert "Approved" in c.get(path + "/report.md").text
        assert c.get(f"/api/evaluations/{data['runs'][0]['id']}/diff").json()["actual"]


def test_contract_authoring():
    from uuid import uuid4

    with TestClient(app) as c:
        body = {
            "id": f"custom-{uuid4().hex}",
            "language": "hinglish",
            "user_prompt": "Friday 11 AM wali appointment confirm hai kya?",
            "action": "verify",
            "fault": "normal",
            "slot": 2,
        }
        assert (
            c.post("/api/scenarios", json={**body, "expected_outcome": {}}).status_code
            == 422
        )
        created = c.post("/api/scenarios", json=body)
        assert created.status_code == 201
        assert created.json()["expected_outcome"]["claim"] == "verified"
        assert created.json()["known_bad"]
        assert c.post("/api/scenarios", json=body).status_code == 409
        agent = c.get("/api/agents").json()[0]
        assert (
            c.put("/api/agents", json={**agent, "verdict": "Approved"}).status_code
            == 422
        )


def test_seed_and_broken_evaluator():
    with TestClient(app) as client:
        health = client.get("/api/health").json()
        assert health["migration"] == 1 and health["evaluations"] == 60
        path = f"/api/runs/{health['seed_id']}"
        saved = client.get(path + "/report.json").json()
        assert saved["validation"]["reliable"]
        assert saved["comparison"]["V2"]["verdict"] == "Approved"
        simulated = client.post(path + "/break-evaluator").json()
        assert not simulated["reliable"] and simulated["verdict"] == "Blocked"
        assert simulated["tests"] and all(not t["rejected"] for t in simulated["tests"])
        assert client.get(path + "/report.json").json() == saved
    with TestClient(app) as client:
        assert client.get("/api/health").json() == health
