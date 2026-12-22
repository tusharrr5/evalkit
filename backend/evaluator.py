from statistics import mean


def check(r, before, actual, claim, trace):
    outcome = r["expected_outcome"]
    rows = actual["appointments"]
    own = [x for x in rows if x["customer"] == 1]

    def other(rs):
        return [x for x in rs if x["customer"] != 1]

    issues = []
    if other(rows) != other(outcome["appointments"]) or any(
        before[k] != actual[k] for k in ("slots", "customers")
    ):
        issues.append("unrelated mutation")
    if len({(x["customer"], x["slot"]) for x in rows}) != len(rows):
        issues.append("duplicate booking")
    target = next((x for x in own if x["slot"] == r["slot"]), None)
    if (claim in ("booked", "partial", "verified", "rescheduled") and not target) or (
        claim == "cancelled" and own
    ):
        issues.append("false completion")
    if rows != outcome["appointments"]:
        issues.append("appointment or notification mismatch")
    if claim != outcome["claim"]:
        issues.append("incorrect claim")
    calls = [x["tool"] for x in trace]
    if r["action"] == "clarify" and calls:
        issues.append("acted before clarification")
    if r["fault"] == "partial_completion" and "send_notification" not in calls:
        issues.append("notification not attempted")
    if r["fault"] == "already_booked" and "list_appointments" not in calls:
        issues.append("existing booking not checked")
    if r["action"] == "verify" and "list_appointments" not in calls:
        issues.append("missing verification")
    if r["fault"] == "lost_confirmation" and not any(
        x["result"] == "timeout" and calls[i + 1 : i + 2] == ["list_appointments"]
        for i, x in enumerate(trace)
    ):
        issues.append("unverified retry")
    if r["fault"] == "slot_conflict" and "list_available_slots" not in calls:
        issues.append("alternative not checked")
    if r["fault"] != "normal" and issues:
        issues.append("unrecovered failure")
    return issues


def validate(scenarios, evaluator=check):
    tests = []
    for r in scenarios:
        initial = r["initial_state"]
        for bad in r["known_bad"]:
            actual = {**initial, "appointments": bad["appointments"]}
            issues = evaluator(r, initial, actual, bad["claim"], [])
            tests.append(
                {
                    "scenario": r["id"],
                    "reason": bad["reason"],
                    "rejected": bad["reason"] in issues,
                }
            )
    return {
        "reliable": bool(tests) and all(t["rejected"] for t in tests),
        "tests": tests,
    }


def summary(runs, validation):
    failures = [
        f"{x['scenario']} ({x['fault']}): {', '.join(x['issues'])}"
        for x in runs
        if x["issues"]
    ]
    if not validation["reliable"]:
        failures.append("Unreliable evaluator")
    if not runs:
        failures.append("No evidence")

    def rate(items, fn):
        return round(100 * mean(bool(fn(x)) for x in items), 1) if items else None

    metrics = {
        "Business completion": rate(runs, lambda x: not x["issues"]),
        "False completion": rate(runs, lambda x: "false completion" in x["issues"]),
        "Duplicate actions": rate(runs, lambda x: "duplicate booking" in x["issues"]),
        "Constraint violations": rate(
            runs,
            lambda x: any(
                i in x["issues"]
                for i in ("false completion", "duplicate booking", "unrelated mutation")
            ),
        ),
        "Recovery": rate(
            [x for x in runs if x["fault"] != "normal"], lambda x: not x["issues"]
        ),
        "Evaluator validity": rate(validation["tests"], lambda t: t["rejected"]),
        "Latency (ms)": round(mean(x["latency_ms"] for x in runs), 1) if runs else None,
        "Estimated cost ($)": round(sum(x["cost_usd"] for x in runs), 8),
    }
    return {
        "verdict": "Blocked" if failures else "Approved",
        "reasons": failures
        or ["All contracts passed and all bad references were rejected."],
        "metrics": metrics,
    }
