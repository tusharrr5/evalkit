import { Search, ArrowUpRight, X, FileText } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { label, type Run } from "./utils";

export function Finder({
	pages,
	go,
	runs,
	inspect,
}: {
	pages: string[];
	go: (page: string) => void;
	runs: Run[];
	inspect: (r: Run) => void;
}) {
	const [query, setQuery] = useState("");
	const dialog = useRef<HTMLDialogElement>(null);
	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				if (dialog.current?.open) dialog.current.close();
				else dialog.current?.showModal();
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	const matches = (s: string) =>
		s.toLowerCase().includes(query.trim().toLowerCase());
	const results = pages.filter(matches);
	const cases = runs.filter((r) =>
		matches(
			[r.scenario, r.prompt, r.version, label(r.fault), ...r.issues].join(" "),
		),
	);
	function open(item: string | Run) {
		dialog.current?.close();
		if (typeof item === "string") go(item);
		else inspect(item);
	}
	return (
		<>
			<button
				type="button"
				className="find"
				aria-label="Search workspace"
				onClick={() => dialog.current?.showModal()}
			>
				<Search />
				<span>Search</span>
				<kbd>{navigator.platform.includes("Mac") ? "⌘" : "Ctrl"} K</kbd>
			</button>
			<dialog
				ref={dialog}
				aria-label="Search workspace"
				onClose={() => setQuery("")}
			>
				<form
					className="query"
					onSubmit={(e) => {
						e.preventDefault();
						const first = results[0] || cases[0];
						if (first) open(first);
					}}
				>
					<Search />
					<input
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						aria-label="Search pages and cases"
						placeholder="Search pages, scenarios, or failures"
					/>
					<button
						type="button"
						aria-label="Close search"
						onClick={() => dialog.current?.close()}
					>
						<X />
					</button>
				</form>
				<div className="results">
					{results.map((name) => (
						<button key={name} type="button" onClick={() => open(name)}>
							<FileText />
							{name}
							<ArrowUpRight />
						</button>
					))}
					{query &&
						cases.map((r) => (
							<button key={r.id} type="button" onClick={() => open(r)}>
								<b>{r.version}</b>
								<span>
									{r.scenario} · {label(r.fault)}
									<small>{r.prompt}</small>
								</span>
								<ArrowUpRight />
							</button>
						))}
					{!results.length && !cases.length && (
						<p>No matching pages or evaluations.</p>
					)}
				</div>
			</dialog>
		</>
	);
}
