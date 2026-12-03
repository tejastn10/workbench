import type { CSSProperties } from "react";
import type { Template } from "@/lib/content";
import { Plate } from "./plate";

const STAMP: Record<string, string> = {
	"ADR.md": "Accepted",
	"POSTMORTEM.md": "Blameless",
	"PRD.md": "In review",
};

// Fig 4. The templates as three sheets on the desk, fanned, each with its header table and
// ruled body. A rubber stamp lands on each one as the plate arrives; hover spreads the fan.
export function Sheets({ templates }: { templates: Template[] }) {
	const mid = (templates.length - 1) / 2;

	return (
		<Plate
			fig="Fig 4"
			title="Stamped sheets"
			readout={`${templates.length} templates · house format`}
		>
			<div className="sheets flex justify-center py-[clamp(0.5rem,3vw,2rem)]">
				{templates.map((t, i) => (
					<div
						key={t.file}
						className="sheet relative flex aspect-[3/4] w-[clamp(7.5rem,24vw,12.5rem)] flex-col rounded-[0.6rem] border border-border bg-background p-[clamp(0.6rem,1.6vw,1rem)] shadow-[0_12px_30px_-18px_rgb(0_0_0/0.35)]"
						style={{ "--o": i - mid, zIndex: i === Math.round(mid) ? 2 : 1 } as CSSProperties}
					>
						<span className="label truncate text-[0.55rem]">{t.file}</span>
						<span className="mt-1.5 font-display text-[clamp(0.85rem,2vw,1.3rem)] leading-[1.05] font-extrabold tracking-[-0.04em]">
							{t.file.replace(".md", "")}
						</span>
						{/* The header table */}
						<span className="mt-2.5 grid grid-cols-[2fr_3fr] gap-px overflow-hidden rounded-[3px] border border-border bg-border">
							{[0, 1, 2, 3, 4, 5].map((cell) => (
								<span key={cell} className="h-[clamp(0.45rem,1.1vw,0.7rem)] bg-card" />
							))}
						</span>
						{/* Ruled body */}
						<span className="mt-3 grid flex-1 content-start gap-[clamp(0.3rem,0.8vw,0.5rem)]">
							{[92, 100, 74, 88, 60].map((w) => (
								<span key={w} className="h-px bg-border" style={{ width: `${w}%` }} />
							))}
						</span>
						<span className="stamp" style={{ "--s": i } as CSSProperties} aria-hidden="true">
							{STAMP[t.file] ?? "House style"}
						</span>
					</div>
				))}
			</div>
		</Plate>
	);
}
