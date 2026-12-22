import { useState } from "react";
import { Button } from "./button";
import { showcase, type Agent, type Scenario, label } from "./utils";
type Save = (path: string, data: unknown, method?: string) => void;
export function Agents({ agents, save }: { agents: Agent[]; save: Save }) {
	if (showcase)
		return (
			<div className="grid lg:grid-cols-2 gap-5">
				{agents.map((a) => (
					<section key={a.version} className="p-6">
						<h2>
							Agent {a.version} · {a.model}
						</h2>
						<p>
							{a.version === "V1"
								? "Direct submission with naive retries"
								: "Checks existing bookings, verifies timeouts and limits retries."}
						</p>
						<pre>{a.prompt}</pre>
						<p>
							USD per million tokens · ${a.input_per_million} input / $
							{a.output_per_million} output
						</p>
					</section>
				))}
			</div>
		);
	return (
		<>
			<p>
				Offline plays the scenario’s scripted intent. For Gemini, enter a model
				ID and token prices. Changes apply to future lab runs.
			</p>
			<div className="grid lg:grid-cols-2 gap-5">
				{agents.map((a) => (
					<section key={a.version} className="p-6">
						<h2>Agent {a.version}</h2>
						<p>
							{a.version === "V1"
								? "Direct submission"
								: "Bounded retries and booking verification"}
						</p>
						<form
							onSubmit={(e) => {
								e.preventDefault();
								save(
									"agents",
									{
										...a,
										...Object.fromEntries(new FormData(e.currentTarget)),
									},
									"PUT",
								);
							}}
						>
							<label>
								Model
								<input required name="model" defaultValue={a.model} />
							</label>
							<label>
								Intent prompt
								<textarea
									rows={4}
									required
									name="prompt"
									defaultValue={a.prompt}
								/>
							</label>
							{(["input_per_million", "output_per_million"] as const).map(
								(k) => (
									<label key={k}>
										{label(k)} tokens (USD)
										<input
											required
											name={k}
											type="number"
											min="0"
											step="any"
											defaultValue={a[k]}
										/>
									</label>
								),
							)}
							<Button type="submit">Save Agent {a.version}</Button>
						</form>
					</section>
				))}
			</div>
		</>
	);
}
export function Scenarios({ cases, save }: { cases: Scenario[]; save: Save }) {
	const [selected, set] = useState(""),
		[filter, search] = useState(""),
		[action, act] = useState("create");
	const found = cases.filter((x) =>
		`${x.id} ${x.user_prompt} ${x.fault}`
			.toLowerCase()
			.includes(filter.toLowerCase()),
	);
	const current = found.find((x) => x.id === selected) || found[0];
	return (
		<>
			{!showcase && (
				<details className="card p-5">
					<summary>Create scenario</summary>
					<p>
						Choose a synthetic fixture. Match the prompt to the action and slot.
						The contract and bad references are generated together.
					</p>
					<form
						onSubmit={(e) => {
							e.preventDefault();
							const data = Object.fromEntries(new FormData(e.currentTarget));
							save("scenarios", { ...data, slot: Number(data.slot) });
							set(String(data.id));
							search("");
						}}
					>
						<label>
							Unique ID
							<input name="id" required pattern="[a-zA-Z0-9_\-]+" />
						</label>
						<label>
							User prompt
							<input name="user_prompt" required minLength={3} />
						</label>
						<div className="flex gap-3 flex-wrap">
							<label>
								Language
								<select name="language">
									{["en", "hi", "hinglish"].map((x) => (
										<option key={x}>{x}</option>
									))}
								</select>
							</label>
							<label>
								Action
								<select name="action" onChange={(e) => act(e.target.value)}>
									{["create", "reschedule", "cancel", "verify", "clarify"].map(
										(x) => (
											<option key={x}>{x}</option>
										),
									)}
								</select>
							</label>
							<label>
								Fault
								<select name="fault" key={action}>
									{(action === "create"
										? Array.from(new Set(cases.map((c) => c.fault))).filter(
												(f) => f !== "invalid_input",
											)
										: [action === "clarify" ? "invalid_input" : "normal"]
									).map((x) => (
										<option key={x}>{x}</option>
									))}
								</select>
							</label>
							<label>
								Target slot (IST)
								<select name="slot">
									<option value="1">Thursday 4 PM</option>
									<option value="2">Friday 11 AM</option>
								</select>
							</label>
						</div>
						<Button type="submit">Create scenario</Button>
					</form>
				</details>
			)}
			<div className="grid lg:grid-cols-2 gap-5">
				<section className="p-4">
					<input
						aria-label="Search scenarios"
						placeholder="Search by ID, prompt or fault"
						value={filter}
						onChange={(e) => search(e.target.value)}
					/>
					<div className="overflow-auto" style={{ maxHeight: "60vh" }}>
						{found.map((c) => (
							<button
								type="button"
								key={c.id}
								className={`item ${current === c ? "selected" : ""}`}
								onClick={() => set(c.id)}
							>
								<b>{c.id}</b> · {label(c.fault)}
								<p>{c.user_prompt}</p>
							</button>
						))}
						{!found.length && <p>No matching scenarios</p>}
					</div>
				</section>
				{current && (
					<section className="p-5 min-w-0">
						<h2>Business contract · {current.id}</h2>
						<p>{current.fault_timing}</p>
						<pre>{JSON.stringify(current, null, 2)}</pre>
					</section>
				)}
			</div>
		</>
	);
}
