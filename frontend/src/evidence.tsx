import { Measurement, Usage, usd } from "./usage";
import { lazy, Suspense, useState } from "react";
const Chart = lazy(() => import("./chart"));
import {
	ArrowRight,
	CheckCircle2,
	CircleX,
	ChevronRight,
	Database,
	Copy,
	ShieldCheck,
	TriangleAlert,
	Activity,
} from "lucide-react";
import { Button } from "./button";
import { type Job, type Run, label } from "./utils";

type Props = { job: Job; inspect: (r: Run) => void; go: (p: string) => void };
export function Badge({ text }: { text: string }) {
	const good = ["Pass", "Approved", "complete"].includes(text);
	return (
		<span className={good ? "badge good" : "badge bad"}>
			{good ? <CheckCircle2 /> : <CircleX />}
			{text}
		</span>
	);
}
export function RunTable({
	runs,
	inspect,
}: {
	runs: Run[];
	inspect: Props["inspect"];
}) {
	return (
		<div className="scroll">
			<table>
				<thead>
					<tr>
						{[
							"Scenario",
							"Agent",
							"Fault condition",
							"Result",
							"Latency",
							"In / out",
							"Est. USD",
							"",
						].map((x) => (
							<th key={x}>{x}</th>
						))}
					</tr>
				</thead>
				<tbody>
					{runs.map((r) => (
						<tr key={r.id}>
							<td>
								<button
									type="button"
									className="link"
									onClick={() => inspect(r)}
								>
									{r.scenario}
								</button>
							</td>
							<td>Agent {r.version}</td>
							<td>{label(r.fault)}</td>
							<td>
								<Badge text={r.issues.length ? "Fail" : "Pass"} />
							</td>
							<td>{r.latency_ms} ms</td>
							<td>
								{r.tokens ? `${r.tokens.input} / ${r.tokens.output}` : "—"}
							</td>
							<td>{usd(r.cost_usd)}</td>
							<td>
								<Button
									size="icon-sm"
									variant="ghost"
									aria-label={`Inspect ${r.id}`}
									onClick={() => inspect(r)}
								>
									<ChevronRight />
								</Button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
export function Overview({ job, go, inspect }: Props) {
	const runs = job.runs,
		versions = Object.keys(job.comparison || {});
	const passed = runs.filter((x) => !x.issues.length).length;
	const count = (issue: string) =>
		runs.filter((x) => x.issues.includes(issue)).length;
	const cards = [
		{
			name: "Evaluations",
			value: runs.length,
			info: `${new Set(runs.map((r) => r.scenario)).size} unique scenarios`,
			icon: Activity,
			color: "purple",
		},
		{
			name: "Pass rate",
			value: `${Number(((100 * passed) / runs.length).toFixed(1))}%`,
			info: `${passed} passed`,
			icon: CheckCircle2,
			color: "green",
		},
		{
			name: "False completions",
			value: count("false completion"),
			info: "Success without a booking",
			icon: TriangleAlert,
			color: "red",
		},
		{
			name: "Duplicate bookings",
			value: count("duplicate booking"),
			info: "Repeated reservations",
			icon: Copy,
			color: "orange",
		},
	];
	const groups = versions.map((v) => runs.filter((r) => r.version === v));
	return (
		<>
			<div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
				{cards.map((c) => (
					<section key={c.name} className="metric">
						<div className="flex items-center gap-2">
							<span className={`icon ${c.color}`}>
								<c.icon />
							</span>
							{c.name}
						</div>
						<strong>{c.value}</strong>
						<small>{c.info}</small>
					</section>
				))}
			</div>
			<Usage job={job} />
			<div className="middle">
				<section className="p-5 min-w-0">
					<div className="spread">
						<h2>Passed scenarios</h2>
						<div className="flex gap-4">
							{versions.map((v) => (
								<div className="legend" key={v}>
									<i
										style={{ background: v === "V1" ? "#7656e8" : "#09997b" }}
									/>
									Agent {v}
								</div>
							))}
						</div>
					</div>
					<p>Cumulative passes by scenario order</p>
					<div className="h-56 mt-4">
						<Suspense fallback={<p>Loading chart…</p>}>
							<Chart versions={versions} groups={groups} />
						</Suspense>{" "}
					</div>
				</section>
				<section className="p-5 flex flex-col">
					<h2 className="flex gap-2 items-center">
						<ShieldCheck />
						Release Gate
					</h2>
					{Object.entries(job.comparison || {}).map(([v, g], i) => {
						const n = groups[i].filter((x) => x.issues.length).length;
						return (
							<div className="my-auto py-4" key={v}>
								<div className="spread">
									<b>Agent {v}</b>
									<Badge text={g.verdict} />
								</div>
								<div className="bar">
									<div
										style={{
											width: `${g.metrics["Business completion"]}%`,
											background: v === "V1" ? "#795ce4" : "#09997b",
										}}
									/>
								</div>
								<div className="spread">
									<small>
										{groups[i].length - n} of {groups[i].length} passed
									</small>
									<small>{g.metrics["Business completion"]}%</small>
								</div>
							</div>
						);
					})}
					<Button variant="outline" onClick={() => go("Comparison")}>
						View comparison <ArrowRight />
					</Button>
				</section>
			</div>
			<section>
				<div className="spread p-5">
					<h2>Recent evaluations</h2>
					<Button variant="link" onClick={() => go("Evaluation Runs")}>
						View all <ArrowRight />
					</Button>
				</div>
				<RunTable runs={runs.slice(-6).reverse()} inspect={inspect} />
			</section>
		</>
	);
}
export function Matrix({ job, inspect }: Props) {
	const versions = Object.keys(job.comparison || {});
	const [language, select] = useState("");
	const subset = job.runs.filter((r) => !language || r.language === language);
	return (
		<>
			<div className="grid md:grid-cols-2 gap-4">
				{Object.entries(job.comparison || {}).map(([v, g]) => (
					<section className="p-5" key={v}>
						<div className="spread">
							<h2>Agent {v} · Release Gate</h2>
							<Badge text={g.verdict} />
						</div>
						<p>{g.reasons[0]}</p>
						{g.reasons.length > 1 && (
							<details>
								<summary>All blocking reasons</summary>
								{g.reasons.map((x) => (
									<p key={x}>{x}</p>
								))}
							</details>
						)}
					</section>
				))}
			</div>
			<section className="scroll">
				<div className="spread p-5">
					<h2>Fault breakdown</h2>
					<select
						aria-label="Filter faults by language"
						value={language}
						onChange={(e) => select(e.target.value)}
					>
						<option value="">All languages</option>
						{Array.from(new Set(job.runs.map((r) => r.language))).map(
							(language) => (
								<option key={language} value={language}>
									{
										(
											{
												en: "English",
												hi: "Hindi",
												hinglish: "Hinglish",
											} as Record<string, string>
										)[language]
									}
								</option>
							),
						)}
					</select>
				</div>
				<table>
					<thead>
						<tr>
							<th>Fault condition</th>
							{versions.map((v) => (
								<th key={v}>Agent {v}</th>
							))}
						</tr>
					</thead>
					<tbody>
						{Array.from(new Set(subset.map((r) => r.fault))).map((f) => (
							<tr key={f}>
								<td>{label(f)}</td>
								{versions.map((v) => {
									const group = subset.filter(
											(r) => r.fault === f && r.version === v,
										),
										bad = group.filter((r) => r.issues.length);
									return (
										<td key={v}>
											<button
												type="button"
												className="flex items-center gap-2"
												onClick={() => inspect(bad[0] || group[0])}
											>
												<Badge text={bad.length ? "Fail" : "Pass"} />
												{bad.length
													? `${bad.length}/${group.length} · ${bad[0].issues[0]}`
													: `${group.length} passed`}
												<ChevronRight />
											</button>
										</td>
									);
								})}
							</tr>
						))}
					</tbody>
				</table>
			</section>
		</>
	);
}
export function Inspector({
	r,
	requiredClaim,
}: {
	r: Run;
	requiredClaim?: string;
}) {
	const states = ["before", "expected", "actual"] as const;
	return (
		<>
			<section className="p-5">
				<div className="spread">
					<h2>
						Agent {r.version} · {label(r.fault)}
					</h2>
					<Badge text={r.issues.length ? "Fail" : "Pass"} />
				</div>
				<p>{r.prompt}</p>
				<Measurement run={r} />
				<div className="mt-3">
					<b>Agent</b> “{r.response}”
				</div>
				<div className={r.issues.length ? "bad notice" : "good notice"}>
					<div className="mb-1">
						Contract requires <b>{requiredClaim}</b> · Agent claimed{" "}
						<b>{r.claim}</b>
					</div>
					Reality Check ·{" "}
					{r.issues.join(" · ") || "Verified against PostgreSQL"}
				</div>
			</section>
			{["appointments", "customers", "slots"].map((table) => {
				const ids = Array.from(
					new Set(states.flatMap((k) => r[k][table].map((x) => x.id))),
				);
				return (
					<section className="scroll" key={table}>
						<h2 className="p-5 flex items-center gap-2">
							<Database />
							{label(table)}
						</h2>
						<table className="diff">
							<thead>
								<tr>
									{states.map((k) => (
										<th key={k}>{label(k)}</th>
									))}
								</tr>
							</thead>
							<tbody>
								{ids.map((id) => {
									const rows = states.map((k) =>
										r[k][table].find((x) => x.id === id),
									);
									const unchanged = rows.every(
										(x) => JSON.stringify(x) === JSON.stringify(rows[0]),
									);
									return (
										<tr key={id}>
											{rows.map((x, i) => {
												const duplicate =
													i === 2 &&
													x?.customer &&
													r.actual.appointments.filter(
														(y) =>
															y.customer === x.customer && y.slot === x.slot,
													).length > 1;
												const mismatch =
													i === 2 &&
													JSON.stringify(x) !== JSON.stringify(rows[1]);
												const slot = r.actual.slots.find(
													(y) => y.id === x?.slot,
												);
												return (
													<td
														key={states[i]}
														className={
															mismatch || duplicate
																? "bad"
																: unchanged
																	? ""
																	: i === 1
																		? "good"
																		: ""
														}
													>
														<b>
															#{id} ·{" "}
															{x
																? x.name ||
																	(x.customer
																		? "Appointment"
																		: `${x.day} ${x.time}`)
																: "Missing"}
														</b>
														{x?.customer && (
															<div>
																{
																	r.actual.customers.find(
																		(c) => c.id === x.customer,
																	)?.name
																}{" "}
																· Slot {x.slot}
																<br />
																{slot?.day} {slot?.time} ·{" "}
																{x.notified ? "Notified" : "No notification"}
															</div>
														)}
														<div className="text-xs mt-1">
															{duplicate
																? "Duplicate booking"
																: unchanged
																	? "Unchanged"
																	: mismatch
																		? r.issues.includes("false completion")
																			? "False completion"
																			: "Mismatch"
																		: i === 1
																			? "Required"
																			: i === 2
																				? "Verified"
																				: "Initial"}
														</div>
													</td>
												);
											})}
										</tr>
									);
								})}
							</tbody>
						</table>
					</section>
				);
			})}
		</>
	);
}
