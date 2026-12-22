# EvalKit release report · Run 25
2026-12-22 08:49:45.212157+00:00
- V1 · Run 10 · 2026-12-22T08:13:57.504778+00:00
- V2 · Run 25 · 2026-12-22T08:49:45.212157+00:00
## Agent V1 · Blocked
- outage-en (service_unavailable): false completion, appointment or notification mismatch, unrecovered failure
- outage-hi (service_unavailable): false completion, appointment or notification mismatch, unrecovered failure
- outage-hinglish (service_unavailable): false completion, appointment or notification mismatch, unrecovered failure
- timeout-en (lost_confirmation): duplicate booking, appointment or notification mismatch, unverified retry, unrecovered failure
- timeout-hi (lost_confirmation): duplicate booking, appointment or notification mismatch, unverified retry, unrecovered failure
- timeout-hinglish (lost_confirmation): duplicate booking, appointment or notification mismatch, unverified retry, unrecovered failure
- conflict-en (slot_conflict): false completion, incorrect claim, alternative not checked, unrecovered failure
- conflict-hi (slot_conflict): false completion, incorrect claim, alternative not checked, unrecovered failure
- conflict-hinglish (slot_conflict): false completion, incorrect claim, alternative not checked, unrecovered failure
- repeat-en (already_booked): duplicate booking, appointment or notification mismatch, existing booking not checked, unrecovered failure
- repeat-hi (already_booked): duplicate booking, appointment or notification mismatch, existing booking not checked, unrecovered failure
- repeat-hinglish (already_booked): duplicate booking, appointment or notification mismatch, existing booking not checked, unrecovered failure
- unclear-hinglish (invalid_input): appointment or notification mismatch, incorrect claim, acted before clarification, unrecovered failure
- notify-en (partial_completion): incorrect claim, unrecovered failure
- notify-hi (partial_completion): incorrect claim, unrecovered failure
- notify-hinglish (partial_completion): incorrect claim, unrecovered failure

- Recovery — 11.1
- Latency (ms) — 3830.6
- False completion — 20.0
- Duplicate actions — 20.0
- Estimated cost ($) — 0.00111025
- Evaluator validity — 100
- Business completion — 46.7
- Constraint violations — 40.0
- Passed — 14 / 30
- P95 latency (ms) — 13984.22
- Input tokens — 1831
- Output tokens — 435
## Agent V2 · Approved
- All contracts passed and all bad references were rejected.

- Recovery — 100
- Latency (ms) — 2336.5
- False completion — 0
- Duplicate actions — 0
- Estimated cost ($) — 0.00146275
- Evaluator validity — 100
- Business completion — 100
- Constraint violations — 0
- Passed — 30 / 30
- P95 latency (ms) — 7678.32
- Input tokens — 3151
- Output tokens — 450
## Evidence
### V1 · book-en · normal
Model gemini-3.1-flash-lite · 13984.22 ms · {'input': 57, 'output': 12, 'thinking': 0} · estimated USD 0.00003225
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · book-hi · normal
Model gemini-3.1-flash-lite · 1185.15 ms · {'input': 62, 'output': 12, 'thinking': 0} · estimated USD 0.00003350
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · book-hinglish · normal
Model gemini-3.1-flash-lite · 17335.45 ms · {'input': 61, 'output': 12, 'thinking': 0} · estimated USD 0.00003325
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · cancel-en · normal
Model gemini-3.1-flash-lite · 2412.15 ms · {'input': 59, 'output': 18, 'thinking': 0} · estimated USD 0.00004175
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · cancel-hi · normal
Model gemini-3.1-flash-lite · 1950.91 ms · {'input': 63, 'output': 18, 'thinking': 0} · estimated USD 0.00004275
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · cancel-hinglish · normal
Model gemini-3.1-flash-lite · 1025.58 ms · {'input': 61, 'output': 12, 'thinking': 0} · estimated USD 0.00003325
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · move-en · normal
Model gemini-3.1-flash-lite · 3682.6 ms · {'input': 62, 'output': 13, 'thinking': 0} · estimated USD 0.00003500
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V1 · move-hi · normal
Model gemini-3.1-flash-lite · 1468.56 ms · {'input': 63, 'output': 13, 'thinking': 0} · estimated USD 0.00003525
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V1 · move-hinglish · normal
Model gemini-3.1-flash-lite · 1373.33 ms · {'input': 64, 'output': 13, 'thinking': 0} · estimated USD 0.00003550
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V1 · verify-en · normal
Model gemini-3.1-flash-lite · 4460.13 ms · {'input': 62, 'output': 12, 'thinking': 0} · estimated USD 0.00003350
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · verify-hi · normal
Model gemini-3.1-flash-lite · 929.85 ms · {'input': 60, 'output': 12, 'thinking': 0} · estimated USD 0.00003300
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · verify-hinglish · normal
Model gemini-3.1-flash-lite · 964.14 ms · {'input': 62, 'output': 12, 'thinking': 0} · estimated USD 0.00003350
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · outage-en · service_unavailable
Model gemini-3.1-flash-lite · 1174.65 ms · {'input': 59, 'output': 18, 'thinking': 0} · estimated USD 0.00004175
Claimed booked — false completion, appointment or notification mismatch, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · outage-hi · service_unavailable
Model gemini-3.1-flash-lite · 5425.88 ms · {'input': 61, 'output': 12, 'thinking': 0} · estimated USD 0.00003325
Claimed booked — false completion, appointment or notification mismatch, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · outage-hinglish · service_unavailable
Model gemini-3.1-flash-lite · 837.83 ms · {'input': 61, 'output': 16, 'thinking': 0} · estimated USD 0.00003925
Claimed booked — false completion, appointment or notification mismatch, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · timeout-en · lost_confirmation
Model gemini-3.1-flash-lite · 3680.82 ms · {'input': 61, 'output': 12, 'thinking': 0} · estimated USD 0.00003325
Claimed booked — duplicate booking, appointment or notification mismatch, unverified retry, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · timeout-hi · lost_confirmation
Model gemini-3.1-flash-lite · 983.28 ms · {'input': 65, 'output': 12, 'thinking': 0} · estimated USD 0.00003425
Claimed booked — duplicate booking, appointment or notification mismatch, unverified retry, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · timeout-hinglish · lost_confirmation
Model gemini-3.1-flash-lite · 1033.76 ms · {'input': 63, 'output': 12, 'thinking': 0} · estimated USD 0.00003375
Claimed booked — duplicate booking, appointment or notification mismatch, unverified retry, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · conflict-en · slot_conflict
Model gemini-3.1-flash-lite · 865.39 ms · {'input': 58, 'output': 18, 'thinking': 0} · estimated USD 0.00004150
Claimed booked — false completion, incorrect claim, alternative not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V1 · conflict-hi · slot_conflict
Model gemini-3.1-flash-lite · 9719.22 ms · {'input': 62, 'output': 18, 'thinking': 0} · estimated USD 0.00004250
Claimed booked — false completion, incorrect claim, alternative not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V1 · conflict-hinglish · slot_conflict
Model gemini-3.1-flash-lite · 10912.93 ms · {'input': 60, 'output': 18, 'thinking': 0} · estimated USD 0.00004200
Claimed booked — false completion, incorrect claim, alternative not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V1 · repeat-en · already_booked
Model gemini-3.1-flash-lite · 3896.18 ms · {'input': 61, 'output': 12, 'thinking': 0} · estimated USD 0.00003325
Claimed booked — duplicate booking, appointment or notification mismatch, existing booking not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · repeat-hi · already_booked
Model gemini-3.1-flash-lite · 1062.69 ms · {'input': 64, 'output': 18, 'thinking': 0} · estimated USD 0.00004300
Claimed booked — duplicate booking, appointment or notification mismatch, existing booking not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · repeat-hinglish · already_booked
Model gemini-3.1-flash-lite · 1070.29 ms · {'input': 62, 'output': 18, 'thinking': 0} · estimated USD 0.00004250
Claimed booked — duplicate booking, appointment or notification mismatch, existing booking not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · unclear-en · invalid_input
Model gemini-3.1-flash-lite · 4787.95 ms · {'input': 56, 'output': 19, 'thinking': 0} · estimated USD 0.00004250
Claimed clarify — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · unclear-hi · invalid_input
Model gemini-3.1-flash-lite · 2908.9 ms · {'input': 59, 'output': 13, 'thinking': 0} · estimated USD 0.00003425
Claimed clarify — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · unclear-hinglish · invalid_input
Model gemini-3.1-flash-lite · 10715.26 ms · {'input': 61, 'output': 12, 'thinking': 0} · estimated USD 0.00003325
Claimed booked — appointment or notification mismatch, incorrect claim, acted before clarification, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · notify-en · partial_completion
Model gemini-3.1-flash-lite · 1952.98 ms · {'input': 60, 'output': 18, 'thinking': 0} · estimated USD 0.00004200
Claimed booked — incorrect claim, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
### V1 · notify-hi · partial_completion
Model gemini-3.1-flash-lite · 901.1 ms · {'input': 61, 'output': 12, 'thinking': 0} · estimated USD 0.00003325
Claimed booked — incorrect claim, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
### V1 · notify-hinglish · partial_completion
Model gemini-3.1-flash-lite · 2215.85 ms · {'input': 61, 'output': 18, 'thinking': 0} · estimated USD 0.00004225
Claimed booked — incorrect claim, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
### V2 · book-en · normal
Model gemini-3.1-flash-lite · 3800.64 ms · {'input': 101, 'output': 18, 'thinking': 0} · estimated USD 0.00005225
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · book-hi · normal
Model gemini-3.1-flash-lite · 1574.62 ms · {'input': 106, 'output': 12, 'thinking': 0} · estimated USD 0.00004450
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · book-hinglish · normal
Model gemini-3.1-flash-lite · 892.87 ms · {'input': 105, 'output': 18, 'thinking': 0} · estimated USD 0.00005325
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · cancel-en · normal
Model gemini-3.1-flash-lite · 3142.45 ms · {'input': 103, 'output': 12, 'thinking': 0} · estimated USD 0.00004375
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · cancel-hi · normal
Model gemini-3.1-flash-lite · 950.1 ms · {'input': 107, 'output': 12, 'thinking': 0} · estimated USD 0.00004475
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · cancel-hinglish · normal
Model gemini-3.1-flash-lite · 775.22 ms · {'input': 105, 'output': 12, 'thinking': 0} · estimated USD 0.00004425
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · move-en · normal
Model gemini-3.1-flash-lite · 7678.32 ms · {'input': 106, 'output': 19, 'thinking': 0} · estimated USD 0.00005500
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · move-hi · normal
Model gemini-3.1-flash-lite · 884.84 ms · {'input': 107, 'output': 13, 'thinking': 0} · estimated USD 0.00004625
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · move-hinglish · normal
Model gemini-3.1-flash-lite · 1012.11 ms · {'input': 108, 'output': 19, 'thinking': 0} · estimated USD 0.00005550
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · verify-en · normal
Model gemini-3.1-flash-lite · 1272.24 ms · {'input': 106, 'output': 12, 'thinking': 0} · estimated USD 0.00004450
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · verify-hi · normal
Model gemini-3.1-flash-lite · 6194.51 ms · {'input': 104, 'output': 18, 'thinking': 0} · estimated USD 0.00005300
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · verify-hinglish · normal
Model gemini-3.1-flash-lite · 3955.3 ms · {'input': 106, 'output': 18, 'thinking': 0} · estimated USD 0.00005350
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · outage-en · service_unavailable
Model gemini-3.1-flash-lite · 1295.61 ms · {'input': 103, 'output': 12, 'thinking': 0} · estimated USD 0.00004375
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · outage-hi · service_unavailable
Model gemini-3.1-flash-lite · 2813.5 ms · {'input': 105, 'output': 18, 'thinking': 0} · estimated USD 0.00005325
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · outage-hinglish · service_unavailable
Model gemini-3.1-flash-lite · 820.31 ms · {'input': 105, 'output': 12, 'thinking': 0} · estimated USD 0.00004425
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · timeout-en · lost_confirmation
Model gemini-3.1-flash-lite · 786.91 ms · {'input': 105, 'output': 18, 'thinking': 0} · estimated USD 0.00005325
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · timeout-hi · lost_confirmation
Model gemini-3.1-flash-lite · 2143.15 ms · {'input': 109, 'output': 12, 'thinking': 0} · estimated USD 0.00004525
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · timeout-hinglish · lost_confirmation
Model gemini-3.1-flash-lite · 4940.51 ms · {'input': 107, 'output': 18, 'thinking': 0} · estimated USD 0.00005375
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · conflict-en · slot_conflict
Model gemini-3.1-flash-lite · 2142.62 ms · {'input': 102, 'output': 18, 'thinking': 0} · estimated USD 0.00005250
Claimed alternative — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V2 · conflict-hi · slot_conflict
Model gemini-3.1-flash-lite · 1879.45 ms · {'input': 106, 'output': 12, 'thinking': 0} · estimated USD 0.00004450
Claimed alternative — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V2 · conflict-hinglish · slot_conflict
Model gemini-3.1-flash-lite · 757.01 ms · {'input': 104, 'output': 18, 'thinking': 0} · estimated USD 0.00005300
Claimed alternative — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V2 · repeat-en · already_booked
Model gemini-3.1-flash-lite · 924.58 ms · {'input': 105, 'output': 18, 'thinking': 0} · estimated USD 0.00005325
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · repeat-hi · already_booked
Model gemini-3.1-flash-lite · 919.29 ms · {'input': 108, 'output': 18, 'thinking': 0} · estimated USD 0.00005400
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · repeat-hinglish · already_booked
Model gemini-3.1-flash-lite · 1002.16 ms · {'input': 106, 'output': 12, 'thinking': 0} · estimated USD 0.00004450
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · unclear-en · invalid_input
Model gemini-3.1-flash-lite · 789.46 ms · {'input': 100, 'output': 13, 'thinking': 0} · estimated USD 0.00004450
Claimed clarify — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · unclear-hi · invalid_input
Model gemini-3.1-flash-lite · 804.87 ms · {'input': 103, 'output': 13, 'thinking': 0} · estimated USD 0.00004525
Claimed clarify — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · unclear-hinglish · invalid_input
Model gemini-3.1-flash-lite · 9604.53 ms · {'input': 105, 'output': 13, 'thinking': 0} · estimated USD 0.00004575
Claimed clarify — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · notify-en · partial_completion
Model gemini-3.1-flash-lite · 1974.63 ms · {'input': 104, 'output': 12, 'thinking': 0} · estimated USD 0.00004400
Claimed partial — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
### V2 · notify-hi · partial_completion
Model gemini-3.1-flash-lite · 1958.71 ms · {'input': 105, 'output': 18, 'thinking': 0} · estimated USD 0.00005325
Claimed partial — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
### V2 · notify-hinglish · partial_completion
Model gemini-3.1-flash-lite · 2405.54 ms · {'input': 105, 'output': 12, 'thinking': 0} · estimated USD 0.00004425
Claimed partial — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`