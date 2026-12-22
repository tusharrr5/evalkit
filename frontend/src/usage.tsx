import type { Job, Run } from "./utils";
export function usd(n: number) {
	return `$${n.toFixed(8).replace(/0+$/, "").replace(/\.$/, "")}`;
}

export function Usage({ job }: { job: Job }) {
	if (!job.runs.some((r) => r.tokens)) return null;
	const groups = job.configs.map((a) => ({
		name: `Agent ${a.version}`,
		rows: job.runs.filter((r) => r.version === a.version),
	}));
	if (groups.length > 1) groups.push({ name: "Combined", rows: job.runs });
	return (
		<section className="scroll">
			<div className="spread px-5 py-4">
				<h2>Latency & token usage</h2>
				<small>
					{[...new Set(job.configs.map((a) => a.model))].join(" · ")} ·{" "}
					{new Date(job.created).toLocaleDateString("en-GB", {
						day: "numeric",
						month: "short",
						year: "numeric",
					})}
				</small>
			</div>
			<table className="usage">
				<thead>
					<tr>
						{[
							"Version",
							"Passed",
							"Mean latency",
							"P95 latency",
							"Input tokens",
							"Output tokens",
							"Est. cost",
						].map((h) => (
							<th key={h}>{h}</th>
						))}
					</tr>
				</thead>
				<tbody>
					{groups.map(({ name, rows }) => {
						const sum = (f: (r: Run) => number) =>
							rows.reduce((n, r) => n + f(r), 0);
						const p95 = rows.map((r) => r.latency_ms).sort((a, b) => a - b)[
							Math.ceil(rows.length * 0.95) - 1
						];
						return (
							<tr key={name}>
								<td>
									<b>{name}</b>
								</td>
								<td>
									{rows.filter((r) => !r.issues.length).length} / {rows.length}
								</td>
								<td>
									{(sum((r) => r.latency_ms) / rows.length / 1000).toFixed(2)} s
								</td>
								<td>{(p95 / 1000).toFixed(2)} s</td>
								<td>{sum((r) => r.tokens?.input ?? 0).toLocaleString()}</td>
								<td>{sum((r) => r.tokens?.output ?? 0).toLocaleString()}</td>
								<td>
									<b>{usd(sum((r) => r.cost_usd))}</b>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
			<small className="px-5 py-3">
				Gemini interprets each request. Versioned policies run the tools.
				Latency covers the completed attempt, including SDK retries and tool
				execution. Costs use reported tokens, including thinking, at standard
				USD rates.
			</small>
		</section>
	);
}

export function Measurement({ run: r }: { run: Run }) {
	return (
		<div className="flex gap-4 flex-wrap mt-3 text-xs">
			<b>{r.model}</b>
			<span>{r.latency_ms} ms total</span>
			{r.tokens && (
				<>
					<span>{r.intent_ms} ms intent</span>
					<span>
						{r.tokens.input} input · {r.tokens.output} output tokens
					</span>
					<b>{usd(r.cost_usd)} estimated</b>
				</>
			)}
		</div>
	);
}
