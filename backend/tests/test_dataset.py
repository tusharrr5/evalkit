from contracts import Agent
from dataset import dataset
from evaluator import validate
from runner import simulate
from sandbox import setup


def test_dataset():
    setup()
    cases = dataset()
    assert len(cases) == len({x["id"] for x in cases}) == 30
    assert all(x["known_bad"] for x in cases)
    assert validate(cases)["reliable"]
    for case in cases:
        result = simulate(Agent(version="V2", prompt="Assist"), case)
        assert not result["issues"], result
