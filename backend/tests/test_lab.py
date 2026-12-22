from typing import get_args

from contracts import Agent, Fault, Request, contract
from evaluator import summary, validate
from runner import simulate
from sandbox import setup


def test_lab():
    setup()
    cases = [
        contract(
            Request(
                id=f,
                language="en",
                action="clarify" if f == "invalid_input" else "create",
                fault=f,
                user_prompt="Book Thursday 4pm"
                if f != "invalid_input"
                else "Book sometime",
            )
        )
        for f in get_args(Fault)
    ]
    valid = validate(cases)
    assert valid["reliable"]
    assert not validate(cases, lambda *args: [])["reliable"]
    for version in ("V1", "V2"):
        runs = [simulate(Agent(version=version, prompt="Book"), r) for r in cases]
        issues = {x["fault"]: x["issues"] for x in runs}
        if version == "V1":
            assert "duplicate booking" in issues["lost_confirmation"]
            assert "false completion" in issues["service_unavailable"]
            assert summary([runs[0]] * 99 + [runs[1]], valid)["verdict"] == "Blocked"
        else:
            assert summary(runs, valid)["verdict"] == "Approved", issues
            assert (
                summary(runs, validate(cases, lambda *args: []))["verdict"] == "Blocked"
            )
