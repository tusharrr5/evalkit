import json
from math import ceil


def markdown(job):
    lines = [
        f"# EvalKit release report · Run {job['id']}",
        str(job["created"]).replace("T", " ", 1),
    ]
    for version, source in job.get("sources", {}).items():
        lines.append(f"- {version} · Run {source['id']} · {source['created']}")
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
        rows = [r for r in job["runs"] if r["version"] == version]
        if rows and all(r.get("tokens") for r in rows):
            times = sorted(r["latency_ms"] for r in rows)
            lines.extend(
                [
                    f"- Passed — {sum(not r['issues'] for r in rows)} / {len(rows)}",
                    f"- P95 latency (ms) — {times[ceil(0.95 * len(times)) - 1]}",
                    f"- Input tokens — {sum(r['tokens']['input'] for r in rows)}",
                    f"- Output tokens — {sum(r['tokens']['output'] for r in rows)}",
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
    return "\n".join(lines)
