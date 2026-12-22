import pytest
from sqlalchemy.exc import ProgrammingError

from sandbox import db, sandbox, setup, snapshot


def test_isolation():
    setup()
    state = {
        "customers": [{"id": 1, "name": "Mira"}],
        "slots": [
            {"id": i, "day": "2030-01-01", "time": t}
            for i, t in [(1, "10:00"), (2, "12:00")]
        ],
        "appointments": [],
    }
    with sandbox(state) as (a, x), sandbox(state) as (b, y):
        before = snapshot(a)
        x.create_appointment(1)
        assert snapshot(a) != before == snapshot(b)
        assert len(x.list_available_slots()) == 1 and not y.list_appointments()
        with pytest.raises(ProgrammingError):
            x.query(f"SELECT * FROM {b}.appointments")
        x.reschedule_appointment(2)
        x.send_notification()
        assert x.list_appointments() == [
            {"id": 1, "slot": 2, "customer": 1, "notified": True}
        ]
        x.cancel_appointment()
        assert snapshot(a) == before
    with db.connect() as c:
        assert c.exec_driver_sql(f"SELECT to_regnamespace('{a}')").scalar() is None
