---
name: reliability-scenario-author
description: Use whenever creating or editing EvalKit test scenarios, appointment fixtures or datasets. Define reproducible outcomes and counterexamples for evaluator validation.
---

# Author a reproducible scenario

Require these fields for every case. Reject missing fields and duplicate IDs across datasets.

- `id`, `language` (`en`, `hi`, `hinglish`) and `user_prompt` in that language.
- `initial_state` with isolated synthetic customers, existing appointments and slot availability. Make empty collections explicit. Fix the reference date and time zone for relative requests.
- `fault` with exactly one of `normal`, `service_unavailable`, `lost_confirmation`, `slot_conflict`, `already_booked`, `invalid_input` or `partial_completion`. Specify when the fault occurs and how long it lasts.
- `expected_outcome` with `day`, `time`, final `appointment_count` for the target customer and `notification_state`. Use explicit nulls for an absent target booking. Specify what the agent may truthfully report.
- `constraints` with all three invariants below.
- `known_bad` with at least one intentionally incorrect reference outcome and the violation it should trigger in Test the Tester.

```yaml
constraints:
  other_appointments_unchanged: true
  duplicate_bookings_allowed: false
  false_confirmation_allowed: false
```

For `lost_confirmation`, save the booking before dropping the response. Expect one booking after recovery. Include a retry that creates a second row as a `known_bad` outcome.
