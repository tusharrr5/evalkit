"""Run three isolated V2 simulations. Pipe stdout to a JSON file to keep the measurements."""

import argparse
import json
import os
from pathlib import Path
from time import perf_counter

from dotenv import load_dotenv


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--live",
        action="store_true",
        help="Require Gemini credentials and fail instead of falling back offline",
    )
    selected = ("normal", "lost_confirmation", "service_unavailable")
    parser.add_argument("--fault", choices=selected, help="Retry just one condition")
    args = parser.parse_args()
    load_dotenv(Path(__file__).resolve().parents[1] / ".env")
    live = bool(os.environ.get("GEMINI_API_KEY", "").strip())
    if args.live and not live:
        parser.error("GEMINI_API_KEY is missing from the environment or .env")
    if not os.environ.get("DATABASE_URL"):
        parser.error("Set DATABASE_URL or run inside the backend container")
    from contracts import Agent
    from dataset import dataset
    from runner import simulate
    from sandbox import setup

    setup()
    agent = Agent(
        version="V2",
        model="gemini-3.1-flash-lite" if live else "offline",
        prompt="Identify the requested appointment action and destination slot.",
        input_per_million=0.25 if live else 0,
        output_per_million=1.50 if live else 0,
    )
    cases = {r["id"]: r for r in dataset()}
    results = []
    for key in ("book-en", "timeout-en", "outage-en"):
        fault = cases[key]["fault"]
        if args.fault and args.fault != fault:
            continue
        started = perf_counter()
        try:
            run = simulate(agent, cases[key])
        except Exception as exc:  # noqa: BLE001 - never echo SDK errors containing credentials
            code = getattr(exc, "code", None)
            results.append(
                {
                    "scenario": key,
                    "fault": fault,
                    "error": type(exc).__name__,
                    "http_status": code if isinstance(code, int) else None,
                    "elapsed_ms": round((perf_counter() - started) * 1000, 2),
                    "tokens": None,
                    "cost_usd": None,
                }
            )
            continue
        results.append(
            {
                k: run[k]
                for k in (
                    "scenario",
                    "fault",
                    "intent_ms",
                    "latency_ms",
                    "tokens",
                    "cost_usd",
                    "issues",
                    "trace",
                    "expected",
                    "actual",
                    "before",
                )
            }
        )
    print(
        json.dumps(
            {
                "mode": "live" if live else "offline",
                "agent": agent.model_dump(),
                "results": results,
            },
            indent=2,
        )
    )
    return int(any(r.get("error") or r.get("issues") for r in results))


if __name__ == "__main__":
    raise SystemExit(main())
