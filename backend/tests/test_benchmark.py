from unittest.mock import patch

from dataset import dataset
from jobs import agents, enqueue, evaluate, initialize, read
from runner import simulate


def test_resume_reuses_committed_evidence():
    initialize()
    cases = dataset()[:3]
    ticket = enqueue(agents(), cases, inline=True)
    job = read("SELECT * FROM jobs WHERE id=:id", **ticket)[0]
    first = dict(job, cases=cases[:1], configs=job["configs"][:1])
    evaluate(first)
    with patch("jobs.simulate", wraps=simulate) as measure:
        evaluate(job, workers=2)
        assert measure.call_count == 5
    saved = read("SELECT data FROM evaluation_results WHERE job=:id", **ticket)
    assert (
        len(saved)
        == len({(x["data"]["scenario"], x["data"]["version"]) for x in saved})
        == 6
    )
