import type { CSSProperties } from "react";
import { WORKFLOW_STEPS } from "@/data/site";
import { Plate } from "./plate";

const COLS = Math.max(...WORKFLOW_STEPS.map((w) => w.steps.length));

// Fig 3. A step sequencer: one track per workflow skill, one cell per step. A playhead sweeps
// the tracks and each step inks as it passes, the way a workflow hands from skill to skill.
export function Sequencer() {
	return (
		<Plate fig="Fig 3" title="Sequencer" readout={`${WORKFLOW_STEPS.length} tracks · loop`}>
			<div className="-mx-1 overflow-x-auto px-1 pb-1">
				<div
					className="grid min-w-[44rem] grid-cols-[9.5rem_minmax(0,1fr)] gap-y-2.5"
					style={
						{
							"--cols": COLS,
							gridTemplateRows: `repeat(${WORKFLOW_STEPS.length}, auto)`,
						} as CSSProperties
					}
				>
					{WORKFLOW_STEPS.map((w, row) => (
						<div key={w.name} className="contents">
							<span
								className="label col-start-1 flex items-center gap-2 self-center normal-case tracking-[0.02em]"
								style={{ gridRow: row + 1 }}
							>
								<span className="text-muted-foreground/60">{String(row + 1).padStart(2, "0")}</span>
								<span className="text-foreground">{w.name}</span>
							</span>
							<ol
								className="seq-track relative col-start-2 grid gap-1.5"
								style={{ gridRow: row + 1, gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
							>
								{w.steps.map((step, col) => (
									<li
										key={step}
										className="seq-step"
										style={{ "--c": col, "--r": row } as CSSProperties}
									>
										<span className="truncate">{step}</span>
									</li>
								))}
							</ol>
						</div>
					))}
					<span
						aria-hidden="true"
						className="seq-lane relative col-start-2 row-span-full row-start-1"
					>
						<span className="seq-head" />
					</span>
				</div>
			</div>
		</Plate>
	);
}
