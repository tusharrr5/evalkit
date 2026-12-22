import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...args: ClassValue[]) => twMerge(clsx(args));
export type Agent = {
	version: string;
	model: string;
	prompt: string;
	input_per_million: number;
	output_per_million: number;
};
export type Scenario = {
	id: string;
	language: string;
	user_prompt: string;
	action: string;
	fault: string;
	fault_timing: string;
	expected_outcome: { claim: string };
};
export type Row = {
	id: number;
	slot?: number;
	customer?: number;
	notified?: boolean;
	day?: string;
	time?: string;
	name?: string;
};
type State = Record<string, Row[]>;
export type Run = {
	id: number;
	scenario: string;
	language: string;
	version: string;
	fault: string;
	issues: string[];
	trace: { tool: string; args: number[]; result: unknown }[];
	prompt: string;
	response: string;
	claim: string;
	before: State;
	expected: State;
	actual: State;
	latency_ms: number;
	model: string;
	intent_ms: number;
	tokens: { input: number; output: number; thinking: number } | null;
	cost_usd: number;
};
export type Gate = {
	verdict: string;
	metrics: Record<string, number | null>;
	reasons: string[];
};
export type Job = {
	seed: boolean;
	cases: Scenario[];
	id: number;
	created: string;
	sources?: Record<"V1" | "V2", { id: number; created: string }>;
	configs: Agent[];
	status: string;
	error: string;
	comparison: Record<string, Gate> | null;
	total: number;
	done: number;
	runs: Run[];
	validation: {
		reliable: boolean;
		tests: { reason: string; rejected: boolean; scenario: string }[];
	};
};
export const showcase = import.meta.env.MODE === "showcase";
export const reportRoot = showcase ? "/benchmarks" : "/api/runs";
export async function api<T>(
	path: string,
	body?: unknown,
	method = "POST",
): Promise<T> {
	if (showcase && body) throw Error("Published reports are read-only.");
	const url = showcase
		? path === "runs"
			? "/benchmarks/index.json"
			: `/benchmarks/${path.split("/")[1]}/report.json`
		: `/api/${path}`;
	const res = await fetch(
		url,
		body
			? {
					method,
					body: JSON.stringify(body),
					headers: { "Content-Type": "application/json" },
				}
			: {},
	);
	const data = await res.json();
	if (!res.ok)
		throw Error(
			typeof data.detail === "string"
				? data.detail
				: JSON.stringify(data.detail),
		);
	return data;
}
export const label = (s: string) =>
	s.replaceAll("_", " ").replace(/^./, (x) => x.toUpperCase());
