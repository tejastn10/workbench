import type { CSSProperties, ElementType } from "react";

type Props = {
	/** Wrap the one pixel-face phrase in asterisks: "One bench, *every agent.*" */
	text: string;
	as?: ElementType;
	className?: string;
	/** Rise on load (page tops) instead of when scrolled into view */
	immediate?: boolean;
};

// Each word rises out of its own mask, staggered. CSS only: [data-reveal] + the Reveal observer
// trigger it on scroll, .rise-now on load; without JavaScript the words just sit there.
export function Headline({ text, as: Tag = "h2", className = "", immediate = false }: Props) {
	const words: { word: string; em: boolean }[] = [];
	for (const part of text.split(/(\*[^*]+\*)/)) {
		if (!part) continue;
		const em = part.startsWith("*") && part.endsWith("*");
		for (const word of (em ? part.slice(1, -1) : part).split(/\s+/).filter(Boolean)) {
			words.push({ word, em });
		}
	}

	return (
		<Tag
			className={`display ${immediate ? "rise-now" : ""} ${className}`}
			data-reveal={immediate ? undefined : ""}
			aria-label={text.replaceAll("*", "")}
		>
			{words.map(({ word, em }, i) => (
				<span key={`${i}-${word}`} aria-hidden="true">
					<span className="rise">
						<span style={{ "--i": i } as CSSProperties}>{em ? <em>{word}</em> : word}</span>
					</span>
					{i < words.length - 1 ? " " : null}
				</span>
			))}
		</Tag>
	);
}
