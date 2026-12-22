import { useState } from "react";
import { FlaskConical, RotateCcw } from "lucide-react";
import { Button } from "./button";
import { api, showcase, type Job } from "./utils";

type Simulation = Job["validation"] & { verdict: string };

export function Tester({ job }: { job: Job }) {
	const [result, setResult] = useState<Simulation>();
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState("");
	async function simulate() {
		setBusy(true);
		setError("");
		try {
			if (showcase) {
				const tests = job.validation.tests.map((t) => ({
					...t,
					rejected: false,
				}));
				const reliable = tests.length > 0 && tests.every((t) => t.rejected);
				setResult({
					tests,
					reliable,
					verdict: reliable ? "Approved" : "Blocked",
				});
			} else
				setResult(await api<Simulation>(`runs/${job.id}/break-evaluator`, {}));
		} catch (e) {
			setError(String(e));
		} finally {
			setBusy(false);
		}
	}
	const validation = result ?? job.validation;
	const missed = validation.tests.filter((t) => !t.rejected);
	return (
		<section className="p-5">
			<div className="spread">
				<h2>
					Test the Tester · {validation.reliable ? "Reliable" : "Unreliable"} ·{" "}
					{validation.tests.length} references
				</h2>
				{result ? (
					<Button variant="outline" onClick={() => setResult(undefined)}>
						<RotateCcw />
						Restore evaluator
					</Button>
				) : (
					<Button variant="outline" disabled={busy} onClick={simulate}>
						<FlaskConical />
						{busy ? "Checking references…" : "Break Evaluator"}
					</Button>
				)}
			</div>
			<p>
				Try an evaluator that accepts every outcome. The simulation leaves the
				saved report and release decisions unchanged.
			</p>
			<div role="status" aria-live="polite">
				{result && (
					<div className="notice bad">
						<b>Simulated Release Gate · {result.verdict}</b>
						<br />
						{missed.length} incorrect outcomes accepted. First missed violation:{" "}
						{missed[0]?.scenario} · {missed[0]?.reason}
					</div>
				)}
				{error && <div className="notice bad">{error}</div>}
			</div>
			<details className="mt-4">
				<summary>
					Reference outcomes · {validation.tests.length - missed.length}{" "}
					rejected
				</summary>
				<div className="scroll max-h-80">
					<table>
						<thead>
							<tr>
								<th>Scenario</th>
								<th>Expected violation</th>
								<th>Evaluator response</th>
							</tr>
						</thead>
						<tbody>
							{validation.tests.map((t) => (
								<tr key={t.scenario + t.reason}>
									<td>{t.scenario}</td>
									<td>{t.reason}</td>
									<td>
										<span className={t.rejected ? "badge good" : "badge bad"}>
											{t.rejected ? "Rejected" : "Accepted incorrectly"}
										</span>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</details>
		</section>
	);
}
