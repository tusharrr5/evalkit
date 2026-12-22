"""Verify two synthetic comparisons and write the data used by the public dashboard."""

import argparse
import json
from decimal import Decimal
from pathlib import Path

import httpx

from dataset import dataset
from evaluator import check, summary, validate
from reports import markdown


def verify(job, model):
    cases = dataset()
    if (
        job["cases"] != cases
        or job["status"] != "complete"
        or len(job["runs"]) != 2 * len(cases)
    ):
        raise ValueError("Only complete built-in comparisons may be published")
    validation = validate(cases)
    if not validation["reliable"] or job["validation"] != validation:
        raise ValueError("Invalid evaluator evidence")
    for version in ("V1", "V2"):
        group = [r for r in job["runs"] if r["version"] == version]
        by_id = {r["scenario"]: r for r in group}
        for case in cases:
            r = by_id[case["id"]]
            expected = {
                **case["initial_state"],
                "appointments": case["expected_outcome"]["appointments"],
            }
            if (
                r["model"] != model
                or r["prompt"] != case["user_prompt"]
                or r["before"] != case["initial_state"]
                or r["expected"] != expected
                or r["issues"]
                != check(case, r["before"], r["actual"], r["claim"], r["trace"])
            ):
                raise ValueError(f"Evidence mismatch for {case['id']}")
            if model != "offline":
                t = r["tokens"]
                price = (
                    Decimal("0.25") * t["input"] + Decimal("1.5") * t["output"]
                ) / 1000000
                if (
                    price != Decimal(str(r["cost_usd"]))
                    or not 0 < r["intent_ms"] <= r["latency_ms"]
                ):
                    raise ValueError("Invalid Gemini measurements")
        if job["comparison"][version] != summary(group, validation):
            raise ValueError("Release verdict or metrics mismatch")
    job["runs"].sort(
        key=lambda r: (r["version"], [c["id"] for c in cases].index(r["scenario"]))
    )


def with_baseline(job, baseline):
    verify(baseline, "gemini-3.1-flash-lite")
    if (
        job["cases"] != baseline["cases"]
        or job["validation"] != baseline["validation"]
        or job["status"] != "complete"
        or job["total"] != job["done"]
        or job["done"] != len(job["cases"])
        or [a["version"] for a in job["configs"]] != ["V2"]
        or any(r["version"] != "V2" for r in job["runs"])
        or job["id"] == baseline["id"]
    ):
        raise ValueError("Expected a completed V2 rerun on identical fixtures")
    sources = {"V1": baseline, "V2": job}
    return {
        **job,
        "sources": {
            v: {k: j[k] for k in ("id", "created")} for v, j in sources.items()
        },
        "configs": [
            a for v, j in sources.items() for a in j["configs"] if a["version"] == v
        ],
        "comparison": {v: j["comparison"][v] for v, j in sources.items()},
        "runs": [r for v, j in sources.items() for r in j["runs"] if r["version"] == v],
        "total": 2 * job["total"],
        "done": 2 * job["done"],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("live_id", type=int)
    parser.add_argument(
        "--baseline", type=int, help="Published Gemini run supplying V1"
    )
    args = parser.parse_args()
    out = Path(__file__).resolve().parents[1] / "frontend" / "showcase" / "benchmarks"
    index = []
    with httpx.Client(base_url="http://127.0.0.1:8000/api/", trust_env=False) as api:
        seed = api.get("health").raise_for_status().json()["seed_id"]
        for run_id, model in [
            (args.live_id, "gemini-3.1-flash-lite"),
            (seed, "offline"),
        ]:
            job = api.get(f"runs/{run_id}/report.json").raise_for_status().json()
            if args.baseline and run_id == args.live_id:
                original = out / str(args.baseline) / "report.json"
                job = with_baseline(job, json.loads(original.read_text()))
            verify(job, model)
            root = out / str(run_id)
            root.mkdir(parents=True, exist_ok=True)
            (root / "report.json").write_text(json.dumps(job, ensure_ascii=False))
            (root / "report.md").write_text(markdown(job))
            index.append(
                {
                    k: job[k]
                    for k in (
                        "id",
                        "seed",
                        "configs",
                        "created",
                        "status",
                        "total",
                        "done",
                        "comparison",
                    )
                }
            )
    if args.baseline:
        prior = json.loads((out / "index.json").read_text())
        index[1:1] = [j for j in prior if j["id"] == args.baseline]
    (out / "index.json").write_text(json.dumps(index))


if __name__ == "__main__":
    main()
