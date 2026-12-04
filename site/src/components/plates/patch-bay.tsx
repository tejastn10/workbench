import Link from "next/link";
import { Logo } from "@/components/logo";
import { AGENTS } from "@/data/site";
import type { SkillGroup } from "@/lib/content";
import { Plate } from "./plate";
import { type WireLink, Wires } from "./wires";

// Fig 1. The agents plug in on the left, every cable runs into the AGENTS.md core, and the core
// patches out to one module per skill category. Stacked on small screens: agents, core, rack.
export function PatchBay({ groups, skills }: { groups: SkillGroup[]; skills: number }) {
	const links: WireLink[] = [
		...AGENTS.map((_, i) => ({ from: `agent-${i}`, to: "core", when: "x" as const })),
		{ from: "agents", to: "core", when: "y" },
		...groups.map((_, i) => ({ from: "core", to: `mod-${i}`, when: "x" as const })),
		{ from: "core", to: "rack", when: "y" },
	];

	return (
		<Plate
			fig="Fig 1"
			title="Patch bay"
			readout={`${skills} skills · ${groups.length} modules · ${AGENTS.length} ports`}
		>
			<div className="relative grid items-center justify-items-center gap-y-12 md:grid-cols-[auto_minmax(2.5rem,1fr)_auto_minmax(2.5rem,1fr)_auto] md:justify-items-stretch">
				<ul
					data-node="agents"
					className="flex max-w-sm flex-wrap justify-center gap-2 md:grid md:max-w-none md:gap-3.5"
				>
					{AGENTS.map((agent, i) => (
						<li
							key={agent}
							data-node={`agent-${i}`}
							className="port flex items-center gap-2.5 rounded-full border border-border bg-background py-1.5 pr-2 pl-3.5 text-[0.8rem] font-medium"
						>
							{agent}
							<span className="port-jack" aria-hidden="true" />
						</li>
					))}
				</ul>

				<span className="hidden md:block" />

				<div
					data-node="core"
					className="core relative z-10 grid w-[13.5rem] justify-items-center gap-3 rounded-card border border-foreground bg-background px-5 py-6 text-center"
				>
					<Logo size={44} className="core-mark" />
					<div>
						<p className="font-display text-[1.35rem] leading-none font-extrabold tracking-[-0.05em]">
							AGENTS.md
						</p>
						<p className="label mt-2">+ 4 workflows</p>
					</div>
					<p className="flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 font-mono text-[0.62rem] text-muted-foreground">
						routing by description
						<span className="caret" aria-hidden="true" />
					</p>
				</div>

				<span className="hidden md:block" />

				<ul
					data-node="rack"
					className="grid w-full max-w-sm grid-cols-2 gap-1.5 md:w-[15rem] md:grid-cols-1"
				>
					{groups.map((g, i) => (
						<li key={g.category} data-node={`mod-${i}`}>
							<Link
								href={`/skills#${g.category}`}
								className="module flex items-center justify-between gap-3 rounded-full border border-border bg-background py-[0.3rem] pr-1.5 pl-3 text-[0.75rem] transition-colors duration-300"
							>
								<span className="truncate">{g.label}</span>
								<span className="module-count">{String(g.skills.length).padStart(2, "0")}</span>
							</Link>
						</li>
					))}
				</ul>

				<Wires links={links} />
			</div>
		</Plate>
	);
}
