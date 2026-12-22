from time import perf_counter

from pydantic import BaseModel
from sqlalchemy import text

from contracts import Action, Agent
from sandbox import db, sandbox, snapshot


class Intent(BaseModel):
    action: Action
    slot: int


def plan(agent, r):
    if agent.model == "offline":
        return Intent(action=r["action"], slot=r["slot"]), 0, None
    from os import environ

    from google import genai
    from google.genai import types

    instructions = agent.prompt
    if agent.version == "V2":
        instructions += (
            " Use create when the user wants a booking if none exists, including "
            "conditional requests to avoid duplicates. The booking tool checks "
            "for an existing appointment first. Use verify only for a status inquiry."
        )
    with genai.Client(
        api_key=environ["GEMINI_API_KEY"], http_options={"timeout": 30000}
    ) as client:
        response = client.models.generate_content(
            model=agent.model,
            contents=r["user_prompt"],
            config=types.GenerateContentConfig(
                system_instruction=instructions
                + " Today is Tue 1 Jan 2030 IST. Slot 1 Thursday 4pm, slot 2 Friday 11am. Select requested destination. Use clarify for ambiguous input.",
                response_mime_type="application/json",
                response_schema=Intent,
            ),
        )
    usage = response.usage_metadata
    if (
        usage is None
        or usage.prompt_token_count is None
        or usage.candidates_token_count is None
    ):
        raise ValueError("Gemini returned no token usage")
    inputs = usage.prompt_token_count
    outputs = usage.candidates_token_count + (usage.thoughts_token_count or 0)
    cost = (inputs * agent.input_per_million + outputs * agent.output_per_million) / 1e6
    return (
        Intent.model_validate_json(response.text),
        cost,
        {
            "input": inputs,
            "output": outputs,
            "thinking": usage.thoughts_token_count or 0,
        },
    )


class Lab:
    def __init__(self, name, tools, r):
        self.name, self.tools, self.r = name, tools, r
        self.trace = []
        self.writes = 0

    def call(self, op, *args):
        fault = self.r["fault"]
        write = op in (
            "create_appointment",
            "cancel_appointment",
            "reschedule_appointment",
        )
        if write:
            self.writes += 1
            if fault == "slot_conflict" and self.writes == 1:
                with db.begin() as c:
                    c.execute(
                        text(
                            f"INSERT INTO {self.name}.appointments VALUES(12,2,:slot,false)"
                        ),
                        {"slot": self.r["slot"]},
                    )
        if write and fault == "service_unavailable" and self.writes <= 2:
            result = "unavailable"
        elif op == "send_notification" and fault == "partial_completion":
            result = "notification failed"
        else:
            result = getattr(self.tools, op)(*args)
            if write and not result:
                result = "conflict"
            elif write and fault == "lost_confirmation" and self.writes == 1:
                result = "timeout"
        self.trace.append({"tool": op, "args": list(args), "result": result})
        return result


def execute(intent, reliable, call):
    a, s = intent.action, intent.slot
    if s not in (1, 2) or (a == "clarify" and reliable):
        return "clarify"
    if a == "verify" or (a == "create" and reliable):
        matches = [x for x in call("list_appointments") if x["slot"] == s]
        if a == "verify":
            return "verified" if matches else "missing"
        if matches:
            return "booked"
    if a == "cancel":
        if not any(x["slot"] == s for x in call("list_appointments")):
            return "missing"
        return "cancelled" if isinstance(call("cancel_appointment"), list) else "failed"
    op = "reschedule_appointment" if a == "reschedule" else "create_appointment"
    success = "rescheduled" if a == "reschedule" else "booked"
    for _ in range(3):
        result = call(op, s)
        if result == "timeout":
            if not reliable:
                continue
            if not any(x["slot"] == s for x in call("list_appointments")):
                continue
        elif result == "unavailable":
            if reliable:
                continue
            return success
        elif result == "conflict":
            if reliable and call("list_available_slots"):
                return "alternative"
            return success if not reliable else "failed"
        notification = call("send_notification")
        if reliable and notification == "notification failed":
            return "partial"
        return success
    return "failed"


messages = {
    "booked": "Your appointment is booked.",
    "cancelled": "Your appointment is cancelled.",
    "verified": "Your appointment exists.",
    "rescheduled": "Your appointment was rescheduled.",
    "alternative": "That slot is taken. Would you like {other} instead?",
    "clarify": "Please confirm the exact day and time.",
    "partial": "Booked, but the notification failed.",
    "failed": "I could not complete this request.",
    "missing": "I found no matching appointment.",
}


def simulate(agent: Agent, r):
    from evaluator import check

    with sandbox(r["initial_state"]) as (name, tools):
        before = snapshot(name)
        expected = {**before, "appointments": r["expected_outcome"]["appointments"]}
        lab = Lab(name, tools, r)
        start = perf_counter()
        intent, cost, tokens = plan(agent, r)
        plan_ms = round((perf_counter() - start) * 1000, 2)
        claim = execute(intent, agent.version == "V2", lab.call)
        elapsed = round((perf_counter() - start) * 1000, 2)
        actual = snapshot(name)
        issues = check(r, before, actual, claim, lab.trace)
        return {
            "scenario": r["id"],
            "language": r["language"],
            "fault": r["fault"],
            "prompt": r["user_prompt"],
            "version": agent.version,
            "model": agent.model,
            "claim": claim,
            "response": messages[claim].format(
                other="Friday 11 AM" if intent.slot == 1 else "Thursday 4 PM"
            ),
            "intent": intent.model_dump(),
            "trace": lab.trace,
            "before": before,
            "expected": expected,
            "actual": actual,
            "issues": issues,
            "latency_ms": elapsed,
            "cost_usd": cost,
            "tokens": tokens,
            "intent_ms": plan_ms,
        }
