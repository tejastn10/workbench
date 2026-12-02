import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "@/components/arrow";
import { Headline } from "@/components/headline";

type Props = {
	label: string;
	title: string;
	intro?: ReactNode;
	fig?: string;
	figure?: ReactNode;
};

// Page opening: a back link and kicker, a huge headline that rises in on load, the intro, then
// the page's figure plate
export function PageHeader({ label, title, intro, fig, figure }: Props) {
	return (
		<header className="relative pt-[clamp(1.5rem,4vw,3rem)]">
			<div className="kicker label">
				<Link
					href="/"
					className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
				>
					<Arrow direction="left" />
					Workbench
				</Link>
				<span>{fig ? `${fig} / ${label}` : label}</span>
			</div>
			<Headline
				as="h1"
				text={title}
				immediate
				className="mt-[clamp(1.1rem,3.2vw,2.75rem)] max-w-[16ch] text-[clamp(3rem,9vw,8rem)]"
			/>
			{intro ? (
				<p className="mt-[clamp(1.1rem,2.6vw,1.75rem)] max-w-[56ch] text-[clamp(1rem,1.8vw,1.15rem)] text-muted-foreground">
					{intro}
				</p>
			) : null}
			{figure ? (
				<div className="mt-[clamp(2rem,5vw,3.5rem)] mb-4">{figure}</div>
			) : (
				<div className="h-10" />
			)}
		</header>
	);
}
