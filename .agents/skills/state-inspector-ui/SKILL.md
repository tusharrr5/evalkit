---
name: state-inspector-ui
description: Use whenever building or updating React/TypeScript frontend screens in EvalKit, including State Inspector, Reliability Lab and Version Comparison.
---

# Show the evidence behind each verdict

- Lead with the requested action, agent claim and verified result. Skip generic AI scores and decorative dashboard cards.
- In State Inspector, show **Before**, **Expected** and **Actual** database records side by side. Align rows by ID and fields by name. Show missing rows explicitly. Preserve alignment with horizontal scrolling on narrow screens.
- Label false completions beside the missing booking, mark each duplicate row and keep untouched records visible as unchanged. Pair color with text and use accessible contrast.
- In Reliability Lab and Version Comparison, show Pass or Fail per fault for each tested version. Compare identical fixtures and link failures to the record diff. Display the exact Release Gate verdict (`Blocked` or `Approved`) and reasons from the evaluator. Never infer approval from a percentage.
- Use Tailwind CSS and shadcn/ui for compact semantic tables with clear headers and visible keyboard focus. Use Playwright to verify that a blocked run exposes its reason and supporting rows.
