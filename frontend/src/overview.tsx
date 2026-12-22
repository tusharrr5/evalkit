import { lazy, Suspense, useState } from "react";
import {
	ArrowUpRight,
	ArrowRight,
	ShieldCheck,
	TriangleAlert,
	Copy,
	Layers,
	Clock3,
	CheckCircle2,
	CircleX,
} from "lucide-react";
import { Button } from "./button";
import { Terrain } from "./terrain";
import { Usage } from "./usage";
import { type Job, type Run, label } from "./utils";
const Chart = lazy(() => import("./chart"));

type Props = {
	job: Job;
	go: (name: string) => void;
	inspect: (r: Run) => void;
};
function Spark({ values }: { values: { id: number; value: number }[] }) {
	const m = Math.max(...values.map((b) => b.value), 1);
	return (
		<svg
			className="spark"
			aria-hidden="true"
			viewBox="0 0 76 32"
			preserveAspectRatio="none"
		>
			{values.map(({ value: v, id }, i) => (
				<rect
					key={id}
					x={i * 5}
					y={32 - Math.max(3, (31 * v) / m)}
					width={3.25}
					height={Math.max(3, (31 * v) / m)}
					rx={1.4}
					fill="currentColor"
					opacity={0.32 + (0.65 * v) / m}
				/>
			))}
		</svg>
	);
}

export function Overview({ job, go, inspect }: Props) {
	const gates = job.comparison || {};
	const versions = Object.keys(gates);
	const [focus, setFocus] = useState(versions[versions.length - 1]);
	const runs = job.runs;
	const groups = versions.map((v) => runs.filter((r) => r.version === v));
	const current = groups[versions.indexOf(focus)];
	const failures = current.filter((r) => r.issues.length);
	const rates = versions.map(
		(_, i) =>
			(groups[i].filter((r) => !r.issues.length).length / groups[i].length) *
			100,
	);
	const rate = rates[versions.indexOf(focus)];
	const diff = rate - rates[versions.indexOf(focus) === 0 ? 1 : 0];
	const issue = (r: Run, id: string) => Number(r.issues.includes(id));
	const metrics = [
		{
			title: "Evaluations",
			icon: Layers,
			color: "coral",
			measure: (r: Run) => (!r.issues.length ? 1 : 0),
			number: runs.length,
			detail: `${new Set(runs.map((r) => r.scenario)).size} scenarios`,
		},
		{
			title: "False completions",
			icon: TriangleAlert,
			color: "rose",
			measure: (r: Run) => issue(r, "false completion"),
		},
		{
			title: "Duplicate bookings",
			icon: Copy,
			color: "amber",
			measure: (r: Run) => issue(r, "duplicate booking"),
		},
		{
			title: "Avg. latency",
			icon: Clock3,
			color: "blue",
			measure: (r: Run) => r.latency_ms,
			number: (
				runs.reduce((n, r) => n + r.latency_ms, 0) /
				runs.length /
				1000
			).toFixed(2),
			detail: "seconds per run",
		},
	];
	const problems = Array.from(new Set(runs.flatMap((r) => r.issues)))
		.map((name) => ({
			name,
			rows: runs.filter((r) => r.issues.includes(name)),
		}))
		.sort((a, b) => b.rows.length - a.rows.length);
	return (
		<>
			<div className="heroGrid">
				<section className="hero">
					<Terrain />
					<div className="heroContents">
						<div className="switch">
							{versions.map((v) => (
								<button
									key={v}
									type="button"
									aria-pressed={v === focus}
									onClick={() => setFocus(v)}
								>
									Agent {v}
								</button>
							))}
						</div>
						<div className="passLabel">Pass rate</div>
						<div className="flex items-center gap-4">
							<strong>
								{Number(rate.toFixed(1))}
								<span>%</span>
							</strong>
							{versions.length === 2 && (
								<span
									className={diff < 0 ? "delta lower" : "delta"}
									title="Difference in percentage points"
								>
									{diff >= 0 ? "↗ +" : "↘ "}
									{Number(diff.toFixed(1))} pp vs{" "}
									{versions.find((v) => v !== focus)}
								</span>
							)}
						</div>
						<div className="heroNote">
							{current.length - failures.length} of {current.length} scenarios
							passed
						</div>
						<button
							type="button"
							className="heroAction"
							onClick={() =>
								failures.length ? inspect(failures[0]) : go("Evaluation Runs")
							}
						>
							{failures.length === 1
								? "Inspect blocker"
								: failures.length
									? "Inspect first failure"
									: "Explore evaluations"}
							<ArrowUpRight />
						</button>
					</div>
				</section>
				<section className="gate">
					<div className="spread">
						<h2 className="flex items-center gap-2">
							<ShieldCheck />
							Release Gate
						</h2>
						<button
							type="button"
							className="link inline-flex gap-1 items-center"
							onClick={() => go("Release Reports")}
						>
							Reports <ArrowRight />
						</button>
					</div>
					{versions.map((v, i) => {
						const gate = gates[v],
							ok = gate.verdict === "Approved",
							rows = groups[i];
						return (
							<div className="gateItem" key={v}>
								<div className="spread">
									<b>Agent {v}</b>
									<span className={ok ? "good badge" : "bad badge"}>
										{ok ? <CheckCircle2 /> : <CircleX />}
										{gate.verdict}
									</span>
								</div>
								<div className="segments">
									{rows.map((r, j) => (
										<button
											key={r.id}
											tabIndex={j === 0 ? 0 : -1}
											onKeyDown={(e) => {
												if (e.key !== "ArrowRight" && e.key !== "ArrowLeft")
													return;
												e.preventDefault();
												const step = e.key === "ArrowLeft" ? -1 : 1;
												const next =
													e.currentTarget.parentElement?.children[
														(j + step + rows.length) % rows.length
													];
												if (next instanceof HTMLButtonElement) next.focus();
											}}
											type="button"
											title={`${r.scenario} · ${r.issues[0] || "Pass"}`}
											aria-label={`Inspect ${v} ${r.scenario} · ${r.issues[0] || "Pass"}`}
											className={r.issues.length ? "miss" : "hit"}
											onClick={() => inspect(r)}
										/>
									))}
								</div>
								<div className="spread">
									<small>
										{rows.filter((r) => !r.issues.length).length} passed ·{" "}
										{rows.filter((r) => r.issues.length).length} failed
									</small>
									<small>{Number(rates[i].toFixed(1))}%</small>
								</div>
							</div>
						);
					})}
				</section>
			</div>
			<div className="metrics">
				{metrics.map(
					({ title, icon: Icon, color, measure, number, detail }) => {
						const count = runs.reduce((n, r) => n + measure(r), 0);
						const buckets = Array.from(
							{ length: Math.min(15, runs.length) },
							(_, i) => ({ id: runs[i].id, value: 0 }),
						);
						runs.forEach((r, i) => {
							buckets[Math.floor((i * buckets.length) / runs.length)].value +=
								measure(r);
						});
						return (
							<section className={`metric ${color}`} key={title}>
								<div className="flex items-center gap-2">
									<Icon />
									{title}
								</div>
								<div className="spread">
									<strong>
										{number ?? count}
										{title === "Avg. latency" && <em> s</em>}
									</strong>
									<Spark values={buckets} />
								</div>
								<small>
									{detail ||
										`${Number(((100 * count) / runs.length).toFixed(1))}% of evaluations`}
								</small>
							</section>
						);
					},
				)}
			</div>
			<div className="middle">
				<section className="p-5 min-w-0">
					<div className="spread">
						<h2>Passed scenarios</h2>
						<div className="flex gap-4">
							{versions.map((v) => (
								<div className="legend" key={v}>
									<i
										style={{ background: v === "V1" ? "#9a99a4" : "#fa5a24" }}
									/>
									Agent {v}
								</div>
							))}
						</div>
					</div>
					<p>Cumulative passes by scenario order</p>
					<div className="h-52 mt-4">
						<Suspense fallback={<p>Loading chart…</p>}>
							<Chart versions={versions} groups={groups} />
						</Suspense>
					</div>
				</section>
				<section className="issues">
					<div className="spread">
						<h2>Top failure reasons</h2>
						<Button
							size="icon-sm"
							aria-label="View failure comparison"
							variant="ghost"
							onClick={() => go("Comparison")}
						>
							<ArrowUpRight />
						</Button>
					</div>
					<p>Inspect a case for each failed check</p>
					{problems.length === 0 && (
						<div className="notice good">All checks passed</div>
					)}
					{problems.slice(0, 5).map(({ name, rows }) => (
						<button type="button" key={name} onClick={() => inspect(rows[0])}>
							<span>{label(name)}</span>
							<b>{rows.length}</b>
							<ArrowUpRight />
						</button>
					))}
				</section>
			</div>
			<Usage job={job} />
		</>
	);
}
