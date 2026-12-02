import type { ReactNode } from "react";
import { Headline } from "@/components/headline";

type Props = {
	id?: string;
	label?: string;
	title?: string;
	count?: number;
	intro?: ReactNode;
	children: ReactNode;
};

// A section opens with a mono kicker row (label left, count right), one big headline and a line
// of intro, all left-aligned on the page column
export function Section({ id, label, title, count, intro, children }: Props) {
	return (
		<section id={id} className="scroll-mt-24 py-[clamp(3rem,7vw,6rem)]">
			{label || typeof count === "number" ? (
				<div data-reveal className="kicker label">
					<span>{label ?? title}</span>
					{typeof count === "number" ? (
						<span>
							{String(count).padStart(2, "0")} skill{count === 1 ? "" : "s"}
						</span>
					) : null}
				</div>
			) : null}
			{title ? (
				<Headline
					text={title}
					className="mt-[clamp(1rem,2.8vw,2.25rem)] text-[clamp(2.25rem,6vw,5rem)]"
				/>
			) : null}
			{intro ? (
				<p data-reveal className="mt-5 max-w-[58ch] text-muted-foreground">
					{intro}
				</p>
			) : null}
			<div data-reveal className={label || title || intro ? "mt-[clamp(1.75rem,4vw,2.75rem)]" : ""}>
				{children}
			</div>
		</section>
	);
}
