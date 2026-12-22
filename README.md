# EvalKit

**Your AI said it worked. EvalKit proves whether it actually did.**

EvalKit tests appointment agents against PostgreSQL evidence. The local demo covers 30 synthetic requests in English, Hindi and Hinglish across seven fault conditions. It needs no model key.

[Open the public dashboard](https://evalkit.tusharbhojwani.tech) · [Download the measured report](https://evalkit.tusharbhojwani.tech/benchmarks/25/report.json)

## Gemini 3.1 Flash-Lite results

On 22 December 2026, V2 reran all 30 cases after the conditional booking fix. Comparison #25 pairs these results with V1 from run #10 on identical fixtures. All 81 incorrect references were rejected.

| Policy | Passed | Mean latency | P95 | Input / output tokens | Est. USD | Gate |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| V1 | 14 / 30 | 3.83 s | 13.98 s | 1,831 / 435 | $0.00111025 | Blocked |
| V2 | 30 / 30 | 2.34 s | 7.68 s | 3,151 / 450 | $0.00146275 | Approved |

V1 produced six false confirmations and six duplicate bookings. V2 avoided both. The [original V2 run](https://evalkit.tusharbhojwani.tech/#state-inspector?job=10&case=716) passed 29 of 30. In the [new conditional booking case](https://evalkit.tusharbhojwani.tech/#state-inspector?job=25&case=1113), V2 checked the existing appointment and returned `booked` without a duplicate.

Gemini rate-limited the rerun after 17 completed cases. The runner resumed from checkpoints. Metrics cover completed attempts and exclude the separate rate-limit wait.

Select any mark in the release gate to open a record diff. Use **⌘ K** or **Ctrl K** to find requests, tool failures and pages. The selected case and run travel with a copied inspector URL.

## Run the demo

With Docker Compose v2 installed, run `docker compose up --build` in the repository root. Open [EvalKit](http://localhost:5173) or the [REST API docs](http://localhost:8000/docs). On first launch FastAPI applies the schema upgrade and commits a real offline comparison before reporting ready. Nginx serves the production build and proxies the API on the same origin. [Health](http://localhost:5173/api/health) shows the migration version, seed run and evidence count. Reloading opens the saved baseline. Use `docker compose down` to stop the services. Job history stays in the database volume.

1. Select **Run V1 vs V2 demo**. Each agent receives an independent copy of each fixture.
2. In **Comparison**, open V1's service outage to see a claimed booking with a missing row. Open lost confirmation to see the duplicate. Compare V2's verification call in **Evaluation Runs**.
3. Use **Reliability Lab** for individual cases or the full saved suite. Switch runs with the history selector. **Release Reports** includes metrics, Test the Tester and downloadable Markdown and JSON evidence.

4. In **Release Reports**, click **Break Evaluator**. Test the Tester runs an accept-all evaluator against the selected run’s incorrect references. Watch the simulated gate block release, then select **Restore evaluator**. The exercise never changes the saved report.

## Gemini smoke check

With the Compose stack running, put `GEMINI_API_KEY` in a local root `.env` file. Keep this file private. The following command sends three English appointment requests to Gemini and may incur charges. It uses a fresh backend container so changes to the key take effect immediately.

```sh
docker compose run --rm --no-deps -T backend python gemini_smoke.py --live > gemini-smoke.json
```

The CLI tests V2 under normal service, lost confirmation and service unavailability. JSON includes intent latency, total agent latency in milliseconds, input and output token counts, estimated USD cost and traces. Thinking tokens are included in output. Estimates use [Google’s standard Gemini 3.1 Flash-Lite pricing](https://ai.google.dev/gemini-api/docs/pricing) of $0.25 per million text input tokens and $1.50 per million output tokens. Discounts and free tier usage can change actual billing.

To retry only a failed case, append `--fault normal`, `--fault lost_confirmation` or `--fault service_unavailable` before the output redirect. Use a separate filename to preserve the initial measurements. Failed calls report unknown usage and cost as null.

The CLI exits nonzero on missing live credentials, request errors or contract violations. Omit `--live` to permit offline execution without a key. The browser demo remains offline even with credentials.

## Architecture

```mermaid
flowchart LR
  UI[React + Vite] --> API[FastAPI]
  API --> Queue[(PostgreSQL jobs)]
  Queue --> Worker[Suite worker]
  Worker --> Agent[Offline policy or Gemini intent + policy]
  Agent --> Lab[Fault injector + six tools]
  Lab --> Sandbox[(Per-run schema)]
  Sandbox --> Check[Independent SQLAlchemy reads]
  Worker --> Check
  Check --> Results[(Evidence and release gate)]
  Results --> API
```

Each simulation clones the fixture tables, inserts the frozen rows, and creates a separate login restricted to that schema. The tools commit independently. Only the evaluator stores results. Cleanup drops the schema and role after snapshots. A competing booking is a scripted change. Existing unrelated records must remain untouched.

The offline runner uses the authored action and slot, so the demo measures orchestration and recovery, not language understanding. V1 submits directly. V2 retries at most twice and verifies uncertain writes. Gemini can extract intent from the prompt instead. Set `GEMINI_API_KEY` in the backend environment, restart, then enter a Gemini model ID, prompt and token prices in **Agents**. Launch via **Reliability Lab**. This sends synthetic prompts to Google and may incur charges. The demo button always uses offline policies and the original dataset.

All contract failures are critical. A single failure or accepted bad reference blocks release. Completion counts cases satisfying the full contract, including correct clarification and partial-failure handling. Recovery considers non-normal cases. Latency measures agent execution including tools. Cost uses configured USD per million tokens. Offline cost is zero.

## Local development and checks

Use Python 3.12, Node 24 and a dedicated PostgreSQL 17 database. The trusted backend needs schema and role creation privileges. Use one API worker. This unauthenticated local demo must stay on loopback. Use synthetic data only.

```sh
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
export DATABASE_URL=postgresql+psycopg://postgres:evalkit@localhost/evalkit
ruff check .
DATABASE_URL=postgresql+psycopg://postgres:evalkit@localhost/evalkit_test python -m pytest -q
uvicorn main:app
```

Create both databases first and adapt credentials. Tests perform real commits. In a second terminal run the following from the repository root.

```sh
cd frontend
npm ci
npm run lint
npm run build
npx playwright install chromium --only-shell
npm run dev
```

Run `npm test` in another frontend terminal with both services up. The smoke test creates evaluation history. GitHub Actions runs these checks against a fresh database.

## Live comparison and publication

The [public benchmark](https://evalkit.tusharbhojwani.tech) is a read-only view of recorded PostgreSQL evaluations. Choose Gemini for the measured comparison or Demo for the scripted baseline. Visitors can filter by language, switch versions on one case, inspect the tool trace, simulate a broken evaluator and download both report formats. Creating scenarios, saving prompts and executing new jobs require the local stack.

To measure both versions with Gemini 3.1 Flash-Lite, set the local key as described above, start Docker Compose and run the following from the repository root. Each version processes the same 30 synthetic cases. Requests can incur charges.

```sh
docker compose run --rm --no-deps -T backend python live_suite.py
```

Note the printed suite ID. The runner checkpoints each result and retries temporary provider failures. If the suite fails, add `--resume ID` to retry missing cases. The dashboard opens the latest complete Gemini comparison on refresh. Incomplete runs cannot earn approval. A successful execution may still yield a blocked business verdict.

Mean and nearest-rank p95 cover completed attempts, including model setup, SDK retries and tool calls. Separate failed provider attempts have no reported token counts and are excluded. Cost estimates use the stored rates and include thinking tokens in output. The same Gemini model extracts structured intent for both versions. The Python policies choose tools and generate replies. These measurements describe the complete policies on a small synthetic suite.

To refresh the public evidence, use the backend virtual environment and run `python backend/export_benchmark.py ID` with the local API running. This checks the fixtures, reports, token arithmetic and verdicts. Review the exported synthetic data and agent prompts before publishing. Run `npm run showcase` in `frontend/` and publish only `frontend/dist/`. The regular Docker build uses the local API.


For a V2-only refresh, add `--v2-only` to the live suite command. Use `python backend/export_benchmark.py ID --baseline 10` to compare it with the archived V1 results. The local run contains only V2. The published comparison identifies both source runs and keeps the original comparison available in Run history.
