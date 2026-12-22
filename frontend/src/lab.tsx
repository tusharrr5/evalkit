import { FlaskConical, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Badge } from "./evidence";
import { type Run, type Job, label } from "./utils";

export function Lab({ job, inspect }: { job: Job; inspect: (r: Run) => void }) {
	const faults = Array.from(new Set(job.runs.map((r) => r.fault)));
	const [fault, setFault] = useState(
		faults.includes("lost_confirmation") ? "lost_confirmation" : faults[0],
	);
	const cases = job.cases.filter((c) => c.fault === fault);
	const results = job.runs.filter((r) => r.fault === fault);
	return (
		<section className="labPanel">
			<div className="labList">
				{faults.map((f) => (
					<button
						type="button"
						key={f}
						aria-pressed={fault === f}
						onClick={() => setFault(f)}
					>
						{label(f)}
						<ArrowRight />
					</button>
				))}
			</div>
			<div className="labDetail">
				<h2 className="flex items-center gap-2">
					<FlaskConical />
					{label(fault)}
				</h2>
				<p>{cases[0]?.fault_timing}</p>
				{cases.map((c) => (
					<div key={c.id} className="example">
						<b>{c.user_prompt}</b>
						<small>
							{c.id} · Expected claim: {c.expected_outcome.claim}
						</small>
						<div className="mt-3 flex flex-wrap gap-2">
							{results
								.filter((r) => r.scenario === c.id)
								.map((r) => (
									<button
										type="button"
										className="labResult"
										key={r.id}
										onClick={() => inspect(r)}
									>
										Agent {r.version}
										<Badge text={r.issues.length ? "Fail" : "Pass"} />
										<ArrowRight />
									</button>
								))}
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
