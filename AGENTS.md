# EvalKit

Your AI said it worked. EvalKit proves whether it actually did.

EvalKit simulates failures and verifies business outcomes deterministically. PostgreSQL evidence decides the verdict. An LLM judge cannot establish success.

- Limit the MVP to AI appointment and reservation agents. Exclude live telephony, production CRMs, real payments and drag-and-drop builders.
- Write the minimum clear, modular Python and TypeScript needed. Test business rules with pytest and user-visible evidence with Playwright.
- Give each simulation isolated PostgreSQL state seeded with synthetic data. Cover English, Hindi and Hinglish. Reset state between runs, including version comparisons.
- Never let an AI agent, tool call or LLM judge write to `evaluation_results`, mutate `business_contracts` or bypass deterministic checks. Enforce this with database permissions. Only the trusted evaluator writes results.

Apply every relevant skill under `.agents/skills/` when work spans multiple areas.

| Change | Skill |
| --- | --- |
| Scenarios, fixtures or datasets | `reliability-scenario-author` |
| Evaluators, tool wrappers, fault injectors or release gates | `deterministic-eval-guard` |
| React/TypeScript screens | `state-inspector-ui` |
