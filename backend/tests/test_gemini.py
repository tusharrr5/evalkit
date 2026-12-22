from types import SimpleNamespace
from unittest.mock import patch

from contracts import Agent
from dataset import dataset
from runner import plan


def test_gemini_adapter(monkeypatch):
    monkeypatch.setenv("GEMINI_API_KEY", "mock")
    agent = Agent(
        version="V2",
        model="gemini-test",
        prompt="Extract intent",
        input_per_million=1,
        output_per_million=2,
    )
    with patch("google.genai.Client") as client:
        generate = client.return_value.__enter__.return_value.models.generate_content
        generate.return_value = SimpleNamespace(
            text='{"action":"create","slot":1}',
            usage_metadata=SimpleNamespace(
                prompt_token_count=10, candidates_token_count=5, thoughts_token_count=2
            ),
        )
        case = dataset()[0]
        intent, cost, tokens = plan(agent, case)
        assert intent.action == "create" and cost == 24 / 1e6
        assert generate.call_args.kwargs["contents"] == case["user_prompt"]
        assert (
            "conditional requests"
            in generate.call_args.kwargs["config"].system_instruction
        )
        assert tokens == {"input": 10, "output": 7, "thinking": 2}


def test_smoke_modes(monkeypatch, capsys):
    import json

    import pytest

    import gemini_smoke

    monkeypatch.setattr(gemini_smoke, "load_dotenv", lambda *_: None)
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    monkeypatch.setattr("sys.argv", ["gemini_smoke", "--live"])
    with pytest.raises(SystemExit) as exc:
        gemini_smoke.main()
    assert exc.value.code == 2
    monkeypatch.setattr("sys.argv", ["gemini_smoke"])
    assert gemini_smoke.main() == 0
    data = json.loads(capsys.readouterr().out)
    assert data["mode"] == "offline"
    assert [r["fault"] for r in data["results"]] == [
        "normal",
        "lost_confirmation",
        "service_unavailable",
    ]
    monkeypatch.setenv("GEMINI_API_KEY", "mock")
    with patch("google.genai.Client") as client:
        generate = client.return_value.__enter__.return_value.models.generate_content
        generate.side_effect = [
            SimpleNamespace(
                text=json.dumps({"action": "create", "slot": s}),
                usage_metadata=SimpleNamespace(
                    prompt_token_count=50,
                    candidates_token_count=10,
                    thoughts_token_count=1,
                ),
            )
            for s in (1, 2, 1)
        ]
        assert gemini_smoke.main() == 0
        live = json.loads(capsys.readouterr().out)
        assert live["mode"] == "live" and generate.call_count == 3
        assert all(
            r["cost_usd"] > 0 and r["tokens"]["input"] == 50 for r in live["results"]
        )


def test_targeted_smoke_error(monkeypatch, capsys):
    import json

    import gemini_smoke

    monkeypatch.setattr(gemini_smoke, "load_dotenv", lambda *_: None)
    monkeypatch.setenv("GEMINI_API_KEY", "mock")
    monkeypatch.setattr("sys.argv", ["gemini_smoke", "--live", "--fault", "normal"])
    error = RuntimeError("private provider details")
    error.code = 503
    with patch("runner.simulate", side_effect=error) as simulate:
        assert gemini_smoke.main() == 1
        simulate.assert_called_once()
    output = capsys.readouterr().out
    assert "private provider details" not in output
    (result,) = json.loads(output)["results"]
    assert result["fault"] == "normal" and result["http_status"] == 503
    assert result["elapsed_ms"] >= 0 and result["cost_usd"] is None


def test_conditional_create_is_idempotent():
    from runner import Intent, execute

    calls = []

    def lookup(name, *args):
        calls.append(name)
        assert name == "list_appointments"
        return [{"slot": 2}]

    assert execute(Intent(action="create", slot=2), True, lookup) == "booked"
    assert execute(Intent(action="verify", slot=2), True, lookup) == "verified"
    assert calls == ["list_appointments", "list_appointments"]
