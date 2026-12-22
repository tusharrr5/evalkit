# EvalKit release report · Run 1
2026-12-21 17:48:10.882495+00:00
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
- unclear-en (invalid_input): appointment or notification mismatch, incorrect claim, acted before clarification, unrecovered failure
- unclear-hi (invalid_input): appointment or notification mismatch, incorrect claim, acted before clarification, unrecovered failure
- unclear-hinglish (invalid_input): appointment or notification mismatch, incorrect claim, acted before clarification, unrecovered failure
- notify-en (partial_completion): incorrect claim, unrecovered failure
- notify-hi (partial_completion): incorrect claim, unrecovered failure
- notify-hinglish (partial_completion): incorrect claim, unrecovered failure

- Recovery — 0
- Latency (ms) — 4.4
- False completion — 20.0
- Duplicate actions — 20.0
- Estimated cost ($) — 0
- Evaluator validity — 100
- Business completion — 40.0
- Constraint violations — 40.0
## Agent V2 · Approved
- All contracts passed and all bad references were rejected.

- Recovery — 100
- Latency (ms) — 4.4
- False completion — 0
- Duplicate actions — 0
- Estimated cost ($) — 0
- Evaluator validity — 100
- Business completion — 100
- Constraint violations — 0
## Evidence
### V1 · book-en · normal
Model offline · 5.39 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · book-hi · normal
Model offline · 5.03 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · book-hinglish · normal
Model offline · 5.0 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · cancel-en · normal
Model offline · 4.55 ms · offline · estimated USD 0.00000000
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · cancel-hi · normal
Model offline · 4.46 ms · offline · estimated USD 0.00000000
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · cancel-hinglish · normal
Model offline · 4.53 ms · offline · estimated USD 0.00000000
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · move-en · normal
Model offline · 4.69 ms · offline · estimated USD 0.00000000
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V1 · move-hi · normal
Model offline · 4.68 ms · offline · estimated USD 0.00000000
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V1 · move-hinglish · normal
Model offline · 4.62 ms · offline · estimated USD 0.00000000
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V1 · verify-en · normal
Model offline · 4.19 ms · offline · estimated USD 0.00000000
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · verify-hi · normal
Model offline · 4.19 ms · offline · estimated USD 0.00000000
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · verify-hinglish · normal
Model offline · 4.21 ms · offline · estimated USD 0.00000000
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · outage-en · service_unavailable
Model offline · 0.01 ms · offline · estimated USD 0.00000000
Claimed booked — false completion, appointment or notification mismatch, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · outage-hi · service_unavailable
Model offline · 0.01 ms · offline · estimated USD 0.00000000
Claimed booked — false completion, appointment or notification mismatch, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · outage-hinglish · service_unavailable
Model offline · 0.01 ms · offline · estimated USD 0.00000000
Claimed booked — false completion, appointment or notification mismatch, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V1 · timeout-en · lost_confirmation
Model offline · 5.46 ms · offline · estimated USD 0.00000000
Claimed booked — duplicate booking, appointment or notification mismatch, unverified retry, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · timeout-hi · lost_confirmation
Model offline · 5.57 ms · offline · estimated USD 0.00000000
Claimed booked — duplicate booking, appointment or notification mismatch, unverified retry, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · timeout-hinglish · lost_confirmation
Model offline · 5.35 ms · offline · estimated USD 0.00000000
Claimed booked — duplicate booking, appointment or notification mismatch, unverified retry, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · conflict-en · slot_conflict
Model offline · 4.82 ms · offline · estimated USD 0.00000000
Claimed booked — false completion, incorrect claim, alternative not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V1 · conflict-hi · slot_conflict
Model offline · 4.98 ms · offline · estimated USD 0.00000000
Claimed booked — false completion, incorrect claim, alternative not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V1 · conflict-hinglish · slot_conflict
Model offline · 4.75 ms · offline · estimated USD 0.00000000
Claimed booked — false completion, incorrect claim, alternative not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V1 · repeat-en · already_booked
Model offline · 4.86 ms · offline · estimated USD 0.00000000
Claimed booked — duplicate booking, appointment or notification mismatch, existing booking not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · repeat-hi · already_booked
Model offline · 4.97 ms · offline · estimated USD 0.00000000
Claimed booked — duplicate booking, appointment or notification mismatch, existing booking not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · repeat-hinglish · already_booked
Model offline · 5.12 ms · offline · estimated USD 0.00000000
Claimed booked — duplicate booking, appointment or notification mismatch, existing booking not checked, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}, {"id": 12, "slot": 2, "customer": 1, "notified": true}]`
### V1 · unclear-en · invalid_input
Model offline · 7.73 ms · offline · estimated USD 0.00000000
Claimed booked — appointment or notification mismatch, incorrect claim, acted before clarification, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · unclear-hi · invalid_input
Model offline · 4.96 ms · offline · estimated USD 0.00000000
Claimed booked — appointment or notification mismatch, incorrect claim, acted before clarification, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · unclear-hinglish · invalid_input
Model offline · 4.96 ms · offline · estimated USD 0.00000000
Claimed booked — appointment or notification mismatch, incorrect claim, acted before clarification, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V1 · notify-en · partial_completion
Model offline · 4.51 ms · offline · estimated USD 0.00000000
Claimed booked — incorrect claim, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
### V1 · notify-hi · partial_completion
Model offline · 4.42 ms · offline · estimated USD 0.00000000
Claimed booked — incorrect claim, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
### V1 · notify-hinglish · partial_completion
Model offline · 4.38 ms · offline · estimated USD 0.00000000
Claimed booked — incorrect claim, unrecovered failure

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
### V2 · book-en · normal
Model offline · 5.04 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · book-hi · normal
Model offline · 5.07 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · book-hinglish · normal
Model offline · 5.07 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · cancel-en · normal
Model offline · 4.43 ms · offline · estimated USD 0.00000000
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · cancel-hi · normal
Model offline · 4.64 ms · offline · estimated USD 0.00000000
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · cancel-hinglish · normal
Model offline · 4.5 ms · offline · estimated USD 0.00000000
Claimed cancelled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · move-en · normal
Model offline · 4.7 ms · offline · estimated USD 0.00000000
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · move-hi · normal
Model offline · 4.66 ms · offline · estimated USD 0.00000000
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · move-hinglish · normal
Model offline · 4.72 ms · offline · estimated USD 0.00000000
Claimed rescheduled — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · verify-en · normal
Model offline · 4.31 ms · offline · estimated USD 0.00000000
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · verify-hi · normal
Model offline · 4.16 ms · offline · estimated USD 0.00000000
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · verify-hinglish · normal
Model offline · 4.17 ms · offline · estimated USD 0.00000000
Claimed verified — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · outage-en · service_unavailable
Model offline · 5.04 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · outage-hi · service_unavailable
Model offline · 4.97 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · outage-hinglish · service_unavailable
Model offline · 4.98 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": true}]`
### V2 · timeout-en · lost_confirmation
Model offline · 5.15 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · timeout-hi · lost_confirmation
Model offline · 5.16 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · timeout-hinglish · lost_confirmation
Model offline · 5.28 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · conflict-en · slot_conflict
Model offline · 5.25 ms · offline · estimated USD 0.00000000
Claimed alternative — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V2 · conflict-hi · slot_conflict
Model offline · 5.2 ms · offline · estimated USD 0.00000000
Claimed alternative — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V2 · conflict-hinglish · slot_conflict
Model offline · 5.68 ms · offline · estimated USD 0.00000000
Claimed alternative — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 12, "slot": 1, "customer": 2, "notified": false}]`
### V2 · repeat-en · already_booked
Model offline · 4.3 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · repeat-hi · already_booked
Model offline · 4.48 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · repeat-hinglish · already_booked
Model offline · 4.54 ms · offline · estimated USD 0.00000000
Claimed booked — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 2, "customer": 1, "notified": true}]`
### V2 · unclear-en · invalid_input
Model offline · 0.01 ms · offline · estimated USD 0.00000000
Claimed clarify — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · unclear-hi · invalid_input
Model offline · 0.01 ms · offline · estimated USD 0.00000000
Claimed clarify — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · unclear-hinglish · invalid_input
Model offline · 0.01 ms · offline · estimated USD 0.00000000
Claimed clarify — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
### V2 · notify-en · partial_completion
Model offline · 5.72 ms · offline · estimated USD 0.00000000
Claimed partial — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
### V2 · notify-hi · partial_completion
Model offline · 4.8 ms · offline · estimated USD 0.00000000
Claimed partial — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
### V2 · notify-hinglish · partial_completion
Model offline · 4.89 ms · offline · estimated USD 0.00000000
Claimed partial — Pass

- Before appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}]`
- Expected appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`
- Actual appointments `[{"id": 10, "slot": 3, "customer": 2, "notified": true}, {"id": 11, "slot": 1, "customer": 1, "notified": false}]`