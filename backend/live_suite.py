"""Run the fixed Gemini benchmark without changing interactive agent settings."""

import argparse
import os
import time

from dataset import dataset
from jobs import agents, enqueue, evaluate, read, write


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--resume", type=int)
    mode.add_argument("--v2-only", action="store_true")
    parser.add_argument("--workers", type=int, choices=(1, 2, 3), default=1)
    args = parser.parse_args()
    if not os.getenv("GEMINI_API_KEY"):
        parser.error("Set GEMINI_API_KEY in .env")
    if args.resume:
        ticket = read(
            """UPDATE jobs SET status='running',error=NULL WHERE id=:id
            AND status='failed' AND configs->0->>'model'='gemini-3.1-flash-lite' RETURNING id""",
            id=args.resume,
        )
        if not ticket:
            parser.error("Expected a failed Gemini suite")
        run_id = args.resume
    else:
        configs = [
            dict(
                a,
                model="gemini-3.1-flash-lite",
                input_per_million=0.25,
                output_per_million=1.5,
            )
            for a in agents()
            if not args.v2_only or a["version"] == "V2"
        ]
        run_id = enqueue(configs, dataset(), inline=True)["id"]
    job = read("SELECT * FROM jobs WHERE id=:id", id=run_id)[0]
    print("Suite", run_id, flush=True)
    consecutive = 0
    while True:
        try:
            evaluate(job, workers=args.workers)
            print("Complete", run_id)
            return 0
        except Exception as exc:  # noqa: BLE001 - do not print provider payloads
            done = read("SELECT done FROM jobs WHERE id=:id", id=run_id)[0]["done"]
            consecutive = consecutive + 1 if done == job["done"] else 1
            job["done"] = done
            code = getattr(exc, "code", None)
            error = f"{type(exc).__name__} {code if isinstance(code, int) else ''}"
            print(done, "completed.", error, flush=True)
            if (
                consecutive >= 3
                or code not in (429, 500, 502, 503, 504)
                and type(exc).__name__ not in ("ReadTimeout", "ConnectError")
            ):
                write(
                    "UPDATE jobs SET status='failed',error=:error WHERE id=:id",
                    id=run_id,
                    error=error,
                )
                return 1
            time.sleep(60 if code == 429 else 3 * consecutive)


if __name__ == "__main__":
    raise SystemExit(main())
