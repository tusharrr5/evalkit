---
name: deterministic-eval-guard
description: Use whenever building or modifying EvalKit evaluators, tool wrappers, Reliability Lab fault injectors or release gates. Verify PostgreSQL outcomes and test evaluator correctness.
---

# Verify the outcome independently

1. Capture **Before** from PostgreSQL. Derive **Expected** from the frozen business contract and fixture before the agent acts. Account for scripted fault effects separately from agent writes.
2. Inject the fault at the specified operation. Record attempts, errors, retries and the agent's final claim. Keep the contract and verdict outside the tool's control.
3. Query **Actual** with fresh SQLAlchemy reads in the run's sandbox before cleanup. Assert the three-way diff by record ID and field. Compare inserted, deleted, modified and unchanged rows. Check customer, slot, count and notification state independently of tool responses.
4. Flag false completion when a success claim lacks the requested booking. Detect duplicate bookings across distinct IDs, unrelated record mutations and unrecovered failures. Judge recovery against the contract, including cases where honest failure is expected.

## Test the Tester

For every evaluator, use pytest to verify a correct reference passes and every applicable `known_bad` reference fails for its intended reason. An exception is no proof of detection. If any bad outcome passes, mark the evaluator unreliable and block approval.

## Release Gate

Any critical business-contract violation forces `Blocked` regardless of average pass rate. Report the scenario, fault, failed rule and evidence. Return `Approved` only after required checks pass.
