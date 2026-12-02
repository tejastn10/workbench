import Link from "next/link";
import type { CSSProperties } from "react";
import type { SkillGroup } from "@/lib/content";
import { Plate } from "./plate";

// Fig 2. A printer's type case: one compartment per category, one pixel block per skill. The
// blocks drop in when the plate arrives; hovering a compartment inks its blocks in a wave.
export function TypeCase({ groups }: { groups: SkillGroup[] }) {
	const total = groups.reduce((n, g) => n + g.skills.length, 0);

	return (
		<Plate fig="Fig 2" title="Type case" readout={`${total} parts · ${groups.length} drawers`}>
			<ul className="grid grid-flow-dense grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
				{groups.map((g, gi) => (
					<li key={g.category} className={g.skills.length > 7 ? "col-span-2" : undefined}>
						<Link
							href={`#${g.category}`}
							className="drawer flex h-full flex-col gap-3 rounded-[0.75rem] border border-border bg-background p-3 transition-colors duration-300"
						>
							<span className="flex items-baseline justify-between gap-2">
								<span className="truncate text-[0.78rem] font-medium">{g.label}</span>
								<span className="label">{String(g.skills.length).padStart(2, "0")}</span>
							</span>
							<span className="flex flex-wrap gap-1" aria-hidden="true">
								{g.skills.map((s, i) => (
									<span
										key={s.name}
										title={s.name}
										className="type-block"
										style={{ "--i": i, "--g": gi } as CSSProperties}
									/>
								))}
							</span>
						</Link>
					</li>
				))}
			</ul>
		</Plate>
	);
}
