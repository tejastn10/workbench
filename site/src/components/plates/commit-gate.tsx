import type { CSSProperties } from "react";
import { Plate } from "./plate";

type Line =
	| { kind: "cmd"; text: string }
	| { kind: "pass" | "fail"; rule: string; text: string }
	| { kind: "note"; text: string };

const LINES: Line[] = [
	{ kind: "cmd", text: 'git commit -m "Added rate limiter."' },
	{ kind: "fail", rule: "type-empty", text: "type may not be empty" },
	{ kind: "fail", rule: "subject-case", text: "imperative, lower-case, no period" },
	{ kind: "note", text: "✗ rejected by commitlint — 2 problems" },
	{ kind: "cmd", text: 'git commit -m "feat: add redis rate limiter"' },
	{ kind: "pass", rule: "commitlint", text: "conventional · one logical change" },
	{ kind: "pass", rule: "trailers", text: "committed as you, no co-author" },
	{ kind: "cmd", text: "git push -u origin feature/rate-limiter" },
	{ kind: "pass", rule: "pre-push", text: "branch is feature/<kebab-name>" },
];

// Fig 6. The conventions as a gate: a terminal plays one bad commit (rejected), a good one, and
// the push the husky hook lets through. Commands type out; results print a beat later.
export function CommitGate() {
	let t = 0;
	const timed = LINES.map((line) => {
		const start = t;
		const chars = line.kind === "cmd" ? line.text.length : 0;
		t += line.kind === "cmd" ? 0.35 + chars * 0.028 : 0.32;
		return { line, start, chars };
	});

	return (
		<Plate fig="Fig 6" title="Commit gate" readout="commitlint · husky">
			<div className="gate mx-auto max-w-3xl overflow-hidden rounded-[0.85rem] border border-border bg-background">
				<div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
					{[0, 1, 2].map((dot) => (
						<i key={dot} className="size-2 rounded-full bg-border" />
					))}
					<span className="label ml-2 normal-case tracking-[0.02em]">~/projects/api</span>
				</div>
				<ol className="grid gap-1 overflow-x-auto p-[clamp(0.9rem,2.4vw,1.4rem)] font-mono text-[clamp(0.66rem,1.5vw,0.8rem)] leading-relaxed">
					{timed.map(({ line, start, chars }, i) => (
						<li
							key={`${i}-${line.kind}`}
							className={`gate-line whitespace-nowrap ${line.kind === "cmd" && i > 0 ? "mt-2.5" : ""}`}
							data-kind={line.kind}
							style={{ "--t": `${start}s`, "--n": chars } as CSSProperties}
						>
							{line.kind === "cmd" ? (
								<>
									<span className="text-muted-foreground">$ </span>
									<span className="gate-type">{line.text}</span>
								</>
							) : line.kind === "note" ? (
								<span className="pl-4 font-semibold">{line.text}</span>
							) : (
								<span className="grid grid-cols-[1.2rem_8.5rem_auto] pl-4">
									<span className={line.kind === "fail" ? "gate-x" : "gate-ok"}>
										{line.kind === "fail" ? "✗" : "✓"}
									</span>
									<span>{line.rule}</span>
									<span className="text-muted-foreground">{line.text}</span>
								</span>
							)}
						</li>
					))}
					<li
						className="gate-line"
						data-kind="cmd"
						style={{ "--t": `${t}s`, "--n": 0 } as CSSProperties}
					>
						<span className="text-muted-foreground">$ </span>
						<span className="caret" aria-hidden="true" />
					</li>
				</ol>
			</div>
		</Plate>
	);
}
