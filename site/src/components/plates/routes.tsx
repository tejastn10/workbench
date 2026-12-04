import type { CSSProperties } from "react";
import { ROUTES } from "@/data/site";
import { Plate } from "./plate";

const CELLS = 14;

// Fig 7. A departure board for the four ways in: where each route lands, the command that takes
// it, and a pixel bar that fills before the status flips to ready.
export function Routes() {
	return (
		<Plate fig="Fig 7" title="Four routes" readout="pick one · same bench">
			<ol className="grid gap-2">
				{ROUTES.map((r, row) => (
					<li
						key={r.to}
						className="route grid items-center gap-x-4 gap-y-2 rounded-[0.85rem] border border-border bg-background px-4 py-3 sm:grid-cols-[2rem_8rem_minmax(0,1fr)_auto]"
						style={{ "--r": row } as CSSProperties}
					>
						<span className="label hidden sm:block">{String(row + 1).padStart(2, "0")}</span>
						<span className="font-display text-[1.05rem] leading-none font-extrabold tracking-[-0.04em]">
							{r.to}
						</span>
						<code className="route-cmd truncate !bg-transparent !p-0 text-[0.72rem] text-muted-foreground">
							{r.via}
						</code>
						<span className="flex items-center gap-3" aria-hidden="true">
							<span className="flex gap-[3px]">
								{Array.from({ length: CELLS }, (_, c) => c).map((c) => (
									<span key={c} className="route-cell" style={{ "--c": c } as CSSProperties} />
								))}
							</span>
							<span className="route-status label w-[3.6rem] text-right">
								<span className="route-wait">queued</span>
								<span className="route-ready">ready</span>
							</span>
						</span>
					</li>
				))}
			</ol>
		</Plate>
	);
}
