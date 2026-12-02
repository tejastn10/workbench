import type { ReactNode } from "react";

type Props = {
	fig: string;
	title: string;
	/** Short live readout on the right of the title bar */
	readout?: ReactNode;
	children: ReactNode;
	className?: string;
};

// A figure, drawn flat on a dotted drafting sheet: a title bar with the figure number and a
// blinking pixel, the drawing below. It rises in with the other [data-reveal] blocks, and the
// drawings inside start their motion once it has ([data-in]).
export function Plate({ fig, title, readout, children, className = "" }: Props) {
	return (
		<figure data-reveal className={`fig ${className}`}>
			<figcaption className="fig-bar label">
				<span className="fig-live">
					{fig} · {title}
				</span>
				{readout ? <span className="hidden truncate sm:inline">{readout}</span> : null}
			</figcaption>
			<div className="fig-body">{children}</div>
		</figure>
	);
}
