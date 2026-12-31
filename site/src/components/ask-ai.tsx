import type { CSSProperties } from "react";
import { Arrow } from "@/components/arrow";
import { LOGOS } from "@/components/logos";
import { ASK, ASSISTANTS } from "@/data/ask";

/**
 * Links that open an assistant with a question filled in. The whole question can be read first.
 */
export function AskAi({ className }: { className?: string }) {
	return (
		<div className={className}>
			<p className="max-w-[80ch] text-sm text-pretty leading-relaxed text-muted-foreground">
				Each link opens an assistant with a question about which install route fits you, and what is
				worth using.
			</p>
			<ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
				{ASSISTANTS.map((a) => (
					<li key={a.name}>
						<a
							href={a.href}
							target="_blank"
							rel="noreferrer"
							className="group flex h-full flex-col justify-between gap-6 rounded-md border border-border bg-card p-3.5 text-sm font-medium transition-[border-color,transform] duration-300 ease-out-expo hover:border-foreground/60 active:scale-[0.98]"
						>
							<span className="flex items-start justify-between">
								<svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
									<path d={LOGOS[a.logo]} />
								</svg>
								<span className="text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
									<Arrow />
								</span>
							</span>
							<span>
								{a.name}
								<span className="sr-only"> (opens in a new tab)</span>
							</span>
						</a>
					</li>
				))}
			</ul>
			<details className="fold mt-2 overflow-hidden rounded-md border border-border bg-card text-sm transition-colors duration-300 hover:border-foreground/60">
				<summary className="min-h-12 px-3.5 font-medium -outline-offset-4">
					Read the question first
				</summary>
				<div>
					{/* biome-ignore lint/a11y/noNoninteractiveTabindex: it scrolls, so the keyboard has to reach it */}
					<section aria-label="The question" tabIndex={0} className="letter -outline-offset-4">
						<div className="space-y-3 border-t border-border px-3.5 pt-4 leading-relaxed">
							{ASK.opening.map((text) => (
								<p key={text}>{text}</p>
							))}
						</div>
						<ul
							style={{ "--i": 1 } as CSSProperties}
							className="space-y-2.5 px-3.5 py-4 leading-relaxed text-muted-foreground"
						>
							{ASK.facts.map((fact) => (
								<li
									key={fact}
									className="relative pl-6 before:absolute before:top-[0.55em] before:left-0 before:size-2 before:bg-foreground"
								>
									{fact}
								</li>
							))}
						</ul>
						<p style={{ "--i": 2 } as CSSProperties} className="px-3.5 pb-10 leading-relaxed">
							{ASK.closing}
						</p>
					</section>
				</div>
			</details>
		</div>
	);
}
