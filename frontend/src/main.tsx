import { Lab } from "./lab";
import { Finder } from "./navigation";
import { Moon, Sun, ChevronDown, GitCompare } from "lucide-react";
import { Measurement, Usage } from "./usage";
import { Tester } from "./tester";
import { useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
	LayoutDashboard,
	Bot,
	Layers,
	FlaskConical,
	History,
	Database,
	GitCompareArrows,
	FileText,
	Play,
	PanelLeft,
	ChevronRight,
	ArrowUpRight,
	Download,
	BookOpen,
} from "lucide-react";
import "@fontsource-variable/geist";
import "./style.css";
import {
	api,
	type Job,
	showcase,
	reportRoot,
	type Scenario,
	type Agent,
	type Run,
	label,
} from "./utils";
import { Button } from "./button";
import { Agents, Scenarios } from "./forms";
import { Overview } from "./overview";
import { Inspector, Matrix, RunTable } from "./evidence";
const baseline = (jobs: Job[]) =>
	jobs.find(
		(j) =>
			j.status === "complete" &&
			j.total === 60 &&
			j.configs.length === 2 &&
			j.configs.every((a) => a.model.startsWith("gemini-")),
	)?.id ??
	jobs.find((j) => j.seed && j.status === "complete")?.id ??
	jobs[0]?.id;
const pages = [
	"Overview",
	"Agents",
	"Scenarios",
	"Reliability Lab",
	"Evaluation Runs",
	"State Inspector",
	"Comparison",
	"Release Reports",
];
const icons = [
	LayoutDashboard,
	Bot,
	Layers,
	FlaskConical,
	History,
	Database,
	GitCompareArrows,
	FileText,
];
const descriptions = [
	"Appointment agent reliability across all tested scenarios.",
	"Configure the model and prompt for each version.",
	"Multilingual requests and deterministic business contracts.",
	"Test how agents handle controlled failures.",
	"Review conversations, claims and tool calls.",
	"Compare PostgreSQL records against the business contract.",
	"Compare agent performance on identical fixtures.",
	"Inspect release decisions and download the evidence.",
];
const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");
function locationState() {
	const [name, params] = window.location.hash.slice(1).split("?");
	const qs = new URLSearchParams(params);
	return {
		page: Math.max(
			0,
			pages.findIndex((p) => slug(p) === name),
		),
		id: Number(qs.get("job")) || 0,
		run: Number(qs.get("case")) || 0,
	};
}
function App() {
	const [start] = useState(locationState);
	const [dark, setDark] = useState(
		() => localStorage.getItem("theme") === "dark",
	);
	useEffect(() => {
		document.documentElement.dataset.theme = dark ? "dark" : "light";
		localStorage.setItem("theme", dark ? "dark" : "light");
	}, [dark]);
	useEffect(() => {
		function restore() {
			const state = locationState();
			show(state.page);
			select(state.id);
			choose(state.run);
			toggle(false);
			fail("");
			say("");
		}
		function close(e: KeyboardEvent) {
			if (e.key === "Escape" && window.matchMedia("(max-width:900px)").matches)
				toggle(false);
		}
		window.addEventListener("popstate", restore);
		window.addEventListener("keydown", close);
		return () => {
			window.removeEventListener("popstate", restore);
			window.removeEventListener("keydown", close);
		};
	}, []);

	const [page, show] = useState(start.page),
		[collapsed, toggle] = useState(false),
		[jobs, setJobs] = useState<Job[]>([]),
		[job, load] = useState<Job>(),
		[id, select] = useState(start.id),
		[cases, list] = useState<Scenario[]>([]),
		[agents, configure] = useState<Agent[]>([]),
		[error, fail] = useState(""),
		[notice, say] = useState(""),
		[run, choose] = useState(start.run),
		[busy, wait] = useState(false);
	function go(name: string, nextJob = id || job?.id || 0, nextCase = run) {
		const target = pages.indexOf(name);

		const qs = new URLSearchParams();
		if (nextJob) qs.set("job", String(nextJob));
		if (nextCase) qs.set("case", String(nextCase));
		const hash = `#${slug(name)}${qs.size ? `?${qs}` : ""}`;
		if (window.location.hash !== hash) window.history.pushState({}, "", hash);
		if (nextJob !== job?.id) {
			select(nextJob);
			load(undefined);
		}
		show(target);
		choose(nextCase);
		if (window.matchMedia("(max-width:900px)").matches) toggle(false);
		say("");
		fail("");
		window.scrollTo(0, 0);
	}
	function openRun(next: number) {
		go(pages[page], next, 0);
	}
	function inspect(r: Run) {
		go("State Inspector", job?.id, r.id);
	}
	function switchCase(next: number) {
		go(pages[page], job?.id, next);
	}
	const refresh = useCallback(() => {
		return Promise.all([
			api<Scenario[]>("scenarios").then(list),
			api<Agent[]>("agents").then(configure),
		]);
	}, []);
	useEffect(() => {
		if (!showcase) refresh().catch((e) => fail(e.message));
	}, [refresh]);
	useEffect(() => {
		let active = true,
			timer: number;
		async function poll() {
			try {
				const data = await api<Job[]>("runs");
				if (!active) return;
				setJobs(data);
				const found = data.find((entry) => entry.id === id);
				const current = await api<Job>(`runs/${found?.id || baseline(data)}`);
				if (id && !found && active) {
					select(0);
					choose(0);
					window.history.replaceState({}, "", location.pathname);
					say("Run unavailable. Showing the default comparison.");
				}
				if (!active) return;
				fail("");
				load(current);
				if (showcase) {
					configure(current.configs);
					list(current.cases);
				}
				if (["running", "queued"].includes(current.status))
					timer = window.setTimeout(poll, 500);
			} catch (e) {
				if (active) {
					fail(String(e));
					timer = window.setTimeout(poll, 5000);
				}
			}
		}
		poll();
		return () => {
			active = false;
			clearTimeout(timer);
		};
	}, [id]);
	async function save(path: string, data: unknown, method?: string) {
		fail("");
		say("");
		wait(true);
		try {
			const response = await api<{ id: number }>(path, data, method);
			if (path === "runs") {
				go("Reliability Lab", response.id, 0);
			} else {
				await refresh();
				say("Saved successfully");
			}
		} catch (e) {
			fail(String(e));
		} finally {
			wait(false);
		}
	}
	const r =
		job?.runs.find((x) => x.id === run) ||
		job?.runs.find((x) => x.issues.includes("false completion")) ||
		job?.runs[0];
	const requiredClaim = job?.cases.find((c) => c.id === r?.scenario)
		?.expected_outcome.claim;
	const counterpart = job?.runs.find(
		(x) => x.scenario === r?.scenario && x.version !== r?.version,
	);
	const props = job && { job, inspect, go };
	const ready = job?.status === "complete";
	const demo = showcase ? (
		<Button onClick={() => go(page === 6 ? "Release Reports" : "Comparison")}>
			<GitCompare />
			{page === 6 ? "View reports" : "Compare agents"}
		</Button>
	) : (
		<Button disabled={busy} onClick={() => save("runs", { demo: true })}>
			<Play fill="currentColor" />
			Run V1 vs V2 demo
		</Button>
	);
	return (
		<div className={collapsed ? "shell compact" : "shell"}>
			{collapsed && (
				<button
					className="scrim"
					type="button"
					aria-label="Close navigation"
					onClick={() => toggle(false)}
				/>
			)}
			<aside>
				<div className="brand">
					<svg aria-hidden="true" viewBox="0 0 40 40">
						<path
							fill="#ff5d22"
							d="M3 11 21 2l16 8-18 9zM3 21l7-3.5 9 4.5 11-5.5 7 3.5-18 9zM3 31l7-3.5 9 4.5 11-5.5 7 3.5-18 9z"
						/>
					</svg>
					EvalKit
				</div>
				<nav>
					{pages.map((name, i) => {
						const Icon = icons[i];
						return (
							<div key={name}>
								{[0, 3, 7].includes(i) && (
									<small>
										{i === 0 ? "Workspace" : i === 3 ? "Testing" : "Reporting"}
									</small>
								)}
								<button
									type="button"
									aria-current={page === i ? "page" : undefined}
									onClick={() => go(name)}
								>
									<Icon />
									{name}
								</button>
							</div>
						);
					})}
				</nav>
				<div className="bottom">
					<a
						href={showcase ? "https://github.com/tusharrr5/evalkit" : "/docs"}
						target="_blank"
						rel="noreferrer"
					>
						<BookOpen />
						{showcase ? "GitHub repo" : "API docs"}
						<ArrowUpRight className="ml-auto" />
					</a>
					<div className="workspace">
						<span className="avatar">
							<Bot />
						</span>
						<div>
							Appointment agents
							<small>{showcase ? "Public benchmark" : "Local workspace"}</small>
						</div>
					</div>
				</div>
			</aside>
			<main>
				<header>
					<Button
						aria-label="Toggle sidebar"
						variant="ghost"
						size="icon-sm"
						onClick={() => toggle(!collapsed)}
					>
						<PanelLeft />
					</Button>
					<span className="crumb">Workspace</span>
					<ChevronRight />
					<b>{pages[page]}</b>
					<div className="ml-auto flex gap-3 items-center">
						<Finder
							pages={pages}
							go={go}
							runs={job?.runs ?? []}
							inspect={inspect}
						/>
						<Button
							size="icon-sm"
							variant="ghost"
							aria-label={dark ? "Light mode" : "Dark mode"}
							onClick={() => setDark(!dark)}
						>
							{dark ? <Sun /> : <Moon />}
						</Button>
						<div className="connection">
							<i className={jobs.length ? "dot" : ""} />
							{showcase
								? "Public benchmark"
								: jobs.length
									? "PostgreSQL connected"
									: "Connecting"}
						</div>
					</div>
				</header>
				<article>
					<div className="spread pageTitle">
						<div>
							<h1>{pages[page]}</h1>
							<p>
								{page === 0 && job
									? `${job.configs
											.map((a) => a.model)
											.filter((m, i, all) => all.indexOf(m) === i)
											.map((m) =>
												m === "offline"
													? "Offline demo"
													: m
															.replace("gemini-", "Gemini ")
															.replace("-flash-lite", " Flash-Lite"),
											)
											.join(
												" / ",
											)}   ·   ${new Date(job.created).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}   ·   ${job.total} evaluations`
									: showcase && page === 1
										? "Prompts and agent policies used in this run."
										: showcase && page === 3
											? "Explore recorded failures and recovery by scenario."
											: descriptions[page]}
								{job?.sources && (
									<span className="block">
										V1 baseline #{job.sources.V1.id} · V2 rerun #
										{job.sources.V2.id}
									</span>
								)}
							</p>
						</div>
						<div className="flex flex-wrap items-center gap-3">
							{jobs.length > 0 && ![1, 2].includes(page) && (
								<label className="picker">
									<History />
									<select
										aria-label="Run history"
										value={id || baseline(jobs)}
										onChange={(e) => {
											openRun(Number(e.target.value));
										}}
									>
										{jobs.map((j) => (
											<option key={j.id} value={j.id}>
												{j.configs.some((a) => a.model !== "offline")
													? "Gemini"
													: j.seed
														? "Demo"
														: "Run"}{" "}
												#{j.id} · {j.configs.map((a) => a.version).join(" vs ")}
											</option>
										))}
									</select>
									<ChevronDown />
								</label>
							)}
							{[0, 6].includes(page) && demo}
						</div>
					</div>
					{error && (
						<div role="alert" className="bad notice">
							{error}
						</div>
					)}
					{notice && (
						<div role="status" className="good notice">
							{notice}
						</div>
					)}
					{page === 1 && <Agents agents={agents} save={save} />}
					{page === 2 && <Scenarios cases={cases} save={save} />}
					{page === 3 && !showcase && (
						<section className="p-5">
							<h2>Launch evaluation</h2>
							<form
								className="flex flex-wrap items-end gap-4"
								onSubmit={(e) => {
									e.preventDefault();
									const d = Object.fromEntries(new FormData(e.currentTarget));
									save("runs", { ...d, scenario: d.scenario || null });
								}}
							>
								<label>
									Agent
									<select name="version">
										<option value="both">Both versions</option>
										{agents.map((a) => (
											<option value={a.version} key={a.version}>
												{a.version} · {a.model}
											</option>
										))}
									</select>
								</label>
								<label>
									Scenario
									<select name="scenario">
										<option value="">
											Full suite · {cases.length} scenarios
										</option>
										{cases.map((c) => (
											<option value={c.id} key={c.id}>
												{c.id} · {label(c.fault)}
											</option>
										))}
									</select>
								</label>
								<Button disabled={busy} type="submit">
									<Play />
									Run evaluation
								</Button>
							</form>
						</section>
					)}
					{![1, 2].includes(page) && !ready && (
						<section role="status" className="p-5">
							{job
								? job.error ||
									`Run #${job.id} · ${job.status} · ${job.done} / ${job.total}`
								: "Loading evidence…"}
							{job && !job.error && (
								<progress className="w-full" value={job.done} max={job.total} />
							)}
						</section>
					)}
					{ready && job && props && (
						<>
							{page === 0 && (
								<>
									<Overview key={job.id} {...props} />
									<section className="scroll">
										<h2 className="p-5">Recent runs</h2>
										<table>
											<thead>
												<tr>
													<th>Run</th>
													<th>Started</th>
													<th>Versions</th>
													<th>Evaluations</th>
													<th>Release Gate</th>
												</tr>
											</thead>
											<tbody>
												{jobs.slice(0, 6).map((j) => (
													<tr key={j.id}>
														<td>
															<button
																type="button"
																className="link"
																onClick={() => {
																	go("Evaluation Runs", j.id, 0);
																}}
															>
																#{j.id}
															</button>
														</td>
														<td>{new Date(j.created).toLocaleString()}</td>
														<td>
															{j.configs
																.map((a) => `${a.version} · ${a.model}`)
																.join(" / ")}
														</td>
														<td>
															{j.done} / {j.total}
														</td>
														<td>
															{j.comparison
																? Object.entries(j.comparison)
																		.map(([v, g]) => `${v} ${g.verdict}`)
																		.join(" · ")
																: j.status}
														</td>
													</tr>
												))}
											</tbody>
										</table>
									</section>
								</>
							)}
							{(page === 3 || page === 6) && (
								<>
									{page === 6 && job.configs.length === 1 && (
										<p>
											This run tested one version. Run the demo to compare both.
										</p>
									)}
									{page === 3 ? (
										<Lab key={`lab-${job.id}`} job={job} inspect={inspect} />
									) : (
										<Usage job={job} />
									)}
									<Matrix key={`matrix-${job.id}`} {...props} />
									<RunTableCard key={job.id} job={job} inspect={inspect} />
								</>
							)}
							{(page === 4 || page === 5) && r && (
								<>
									<div className="spread">
										<select
											aria-label="Evaluation"
											className="self-start"
											value={r.id}
											onChange={(e) => switchCase(Number(e.target.value))}
										>
											{job.runs.map((x) => (
												<option key={x.id} value={x.id}>
													{x.version} · {x.scenario} · {label(x.fault)} ·{" "}
													{x.issues.length ? "Fail" : "Pass"}
												</option>
											))}
										</select>
										<div className="flex gap-2 flex-wrap">
											{counterpart && (
												<Button
													variant="outline"
													onClick={() => switchCase(counterpart.id)}
												>
													<GitCompareArrows />
													View {counterpart.version} on this case
												</Button>
											)}
											{page === 5 && (
												<Button
													variant="outline"
													onClick={() => go("Evaluation Runs")}
												>
													Tool trace <ArrowUpRight />
												</Button>
											)}
										</div>
									</div>
									{page === 5 ? (
										<Inspector r={r} requiredClaim={requiredClaim} />
									) : (
										<>
											<section className="p-5">
												<h2>Conversation</h2>
												<p>User · {r.prompt}</p>
												<p>Agent · {r.response}</p>
												<Measurement run={r} />
												<div
													className={`notice ${r.issues.length ? "bad" : "good"}`}
												>
													Contract requires {requiredClaim} · Claimed {r.claim}{" "}
													· {r.issues.join(" · ") || "Verified"}
												</div>
												<Button variant="outline" onClick={() => inspect(r)}>
													Inspect database <ArrowUpRight />
												</Button>
											</section>
											<section className="p-5">
												<h2>Tool trace</h2>
												{r.trace.map((t, i) => (
													<pre key={String(i) + t.tool}>
														{i + 1}. {t.tool}({t.args.join(", ")}) →{" "}
														{JSON.stringify(t.result)}
													</pre>
												))}
												{!r.trace.length && <p>No tool calls</p>}
											</section>
											<RunTableCard key={job.id} job={job} inspect={inspect} />
										</>
									)}
								</>
							)}
							{page === 7 && (
								<>
									<div className="flex gap-3">
										{["json", "md"].map((f) => (
											<Button key={f} asChild>
												<a
													download={`evalkit-${job.id}.${f}`}
													href={`${reportRoot}/${job.id}/report.${f}`}
												>
													<Download />
													{f === "md" ? "Markdown" : "JSON"}
												</a>
											</Button>
										))}
									</div>
									<Tester key={job.id} job={job} />
									<Usage job={job} />
									<Matrix key={`matrix-${job.id}`} {...props} />
									<div className="grid md:grid-cols-2 gap-4">
										{Object.entries(job.comparison || {}).map(([v, g]) => (
											<section key={v} className="p-5">
												<h2>Agent {v}</h2>
												{Object.entries(g.metrics).map(([key, val]) => (
													<div key={key} className="spread py-2">
														<span>{key}</span>
														<b>
															{val === null
																? "N/A"
																: val + (key.includes("(") ? "" : "%")}
														</b>
													</div>
												))}
											</section>
										))}
									</div>
								</>
							)}
						</>
					)}
				</article>
			</main>
		</div>
	);
}
function RunTableCard({
	job,
	inspect,
}: {
	job: Job;
	inspect: (r: Run) => void;
}) {
	const [filter, setFilter] = useState("");
	const filtered = job.runs.filter((r) =>
		[r.scenario, r.version, r.fault, r.prompt, ...r.issues]
			.join(" ")
			.toLowerCase()
			.includes(filter.toLowerCase()),
	);
	return (
		<section>
			<div className="p-5 spread">
				<h2>Evaluations · Run #{job.id}</h2>
				<input
					aria-label="Filter evaluations"
					style={{ width: 300 }}
					placeholder="Filter by scenario, version or failure"
					value={filter}
					onChange={(e) => setFilter(e.target.value)}
				/>
			</div>
			{!filtered.length && <p className="p-5">No matching evaluations.</p>}
			<RunTable runs={filtered} inspect={inspect} />
		</section>
	);
}
const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
