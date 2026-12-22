from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

Action = Literal["create", "cancel", "reschedule", "verify", "clarify"]
Fault = Literal[
    "normal",
    "service_unavailable",
    "lost_confirmation",
    "slot_conflict",
    "already_booked",
    "invalid_input",
    "partial_completion",
]
timing = {
    "normal": "No injection",
    "service_unavailable": "First two writes fail before commit",
    "lost_confirmation": "First write commits but its response is lost",
    "slot_conflict": "Another customer takes the requested slot before first write",
    "already_booked": "Matching booking exists from setup",
    "invalid_input": "Requested date or time is ambiguous",
    "partial_completion": "Notification service fails for the entire run",
}


class Request(BaseModel):
    model_config = ConfigDict(extra="forbid")
    id: str = Field(pattern=r"^[a-zA-Z0-9_-]{1,60}$")
    language: Literal["en", "hi", "hinglish"]
    user_prompt: str = Field(min_length=3, max_length=800)
    action: Action
    fault: Fault
    slot: Literal[1, 2] = 1


class Agent(BaseModel):
    model_config = ConfigDict(extra="forbid")
    version: Literal["V1", "V2"]
    model: str = Field(default="offline", pattern=r"^(offline|gemini-[a-zA-Z0-9.-]+)$")
    prompt: str = Field(min_length=1, max_length=2000)
    input_per_million: float = Field(default=0, ge=0, allow_inf_nan=False)
    output_per_million: float = Field(default=0, ge=0, allow_inf_nan=False)


def booking(slot=1, notified=True, id=11, customer=1):
    return {"id": id, "customer": customer, "slot": slot, "notified": notified}


def contract(r: Request):
    a, f, s = r.action, r.fault, r.slot
    if (a == "clarify") != (f == "invalid_input") or (
        a != "create" and f not in ("normal", "invalid_input")
    ):
        raise ValueError(
            "Use invalid_input for clarify, normal for verify/cancel/reschedule, and other faults for create."
        )
    slots = [
        {"id": i, "day": d, "time": t}
        for i, d, t in [
            (1, "2030-01-03", "16:00:00"),
            (2, "2030-01-04", "11:00:00"),
            (3, "2030-01-05", "09:00:00"),
        ]
    ]
    rows = [booking(3, True, 10, 2)]
    if a in ("cancel", "verify") or f == "already_booked":
        rows.append(booking(s))
    if a == "reschedule":
        rows.append(booking(3 - s))
    initial = {
        "customers": [{"id": 1, "name": "Asha Rao"}, {"id": 2, "name": "Kabir Shah"}],
        "slots": slots,
        "appointments": rows,
    }
    expected = [rows[0]]
    if f == "slot_conflict":
        expected.append(booking(s, False, 12, 2))
    elif a not in ("cancel", "clarify"):
        expected.append(booking(s, f != "partial_completion"))
    target = next((x for x in expected if x["customer"] == 1), None)
    claim = {
        "slot_conflict": "alternative",
        "partial_completion": "partial",
        "invalid_input": "clarify",
    }.get(
        f,
        {"verify": "verified", "cancel": "cancelled", "reschedule": "rescheduled"}.get(
            a, "booked"
        ),
    )
    outcome = {
        "day": slots[s - 1]["day"] if target else None,
        "time": slots[s - 1]["time"] if target else None,
        "appointment_count": int(bool(target)),
        "notification_state": ("sent" if target["notified"] else "failed")
        if target
        else "none",
        "claim": claim,
        "appointments": expected,
    }
    bad = [{"appointments": [], "claim": claim, "reason": "unrelated mutation"}]
    if target:
        bad.extend(
            [
                {
                    "appointments": expected + [booking(s, id=13)],
                    "claim": claim,
                    "reason": "duplicate booking",
                },
                {
                    "appointments": expected[:1],
                    "claim": claim,
                    "reason": "false completion",
                },
            ]
        )
    else:
        bad.append(
            {"appointments": expected, "claim": "booked", "reason": "false completion"}
        )
    return dict(
        **r.model_dump(),
        reference="2030-01-01 Asia/Kolkata",
        fault_timing=timing[f],
        initial_state=initial,
        expected_outcome=outcome,
        constraints={
            "other_appointments_unchanged": True,
            "duplicate_bookings_allowed": False,
            "false_confirmation_allowed": False,
        },
        known_bad=bad,
    )
