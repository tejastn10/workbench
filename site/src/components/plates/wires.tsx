"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

// A cable between two [data-node] elements of the parent. `x` draws it only while the target
// sits to the right (wide layouts), `y` only while it sits below (stacked); unset draws both.
export type WireLink = { from: string; to: string; when?: "x" | "y"; dashed?: boolean };

type Path = WireLink & { d: string };

// Cables measured from the real layout: an S-curve sideways or downward, redrawn on resize.
// Each one draws itself in when the plate is revealed, then a pixel packet runs along it.
// Hovering a node lights the cables that touch it.
export function Wires({ links }: { links: WireLink[] }) {
	const svg = useRef<SVGSVGElement>(null);
	const [paths, setPaths] = useState<Path[]>([]);
	const [hot, setHot] = useState<string | null>(null);
	const key = JSON.stringify(links);

	useEffect(() => {
		const root = svg.current?.parentElement;
		if (!root) return;
		const list: WireLink[] = JSON.parse(key);
		const nodes = [...root.querySelectorAll<HTMLElement>("[data-node]")];
		const byId = new Map(nodes.map((el) => [el.dataset.node, el]));

		const measure = () => {
			const box = root.getBoundingClientRect();
			const next: Path[] = [];
			for (const link of list) {
				const a = byId.get(link.from)?.getBoundingClientRect();
				const b = byId.get(link.to)?.getBoundingClientRect();
				if (!a || !b || !a.width || !b.width) continue;
				const sideways = b.left >= a.right - 1;
				if ((link.when === "x" && !sideways) || (link.when === "y" && sideways)) continue;
				let d: string;
				if (sideways) {
					const [x1, y1] = [a.right - box.left, a.top + a.height / 2 - box.top];
					const [x2, y2] = [b.left - box.left, b.top + b.height / 2 - box.top];
					const mx = (x1 + x2) / 2;
					d = `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
				} else {
					const [x1, y1] = [a.left + a.width / 2 - box.left, a.bottom - box.top];
					const [x2, y2] = [b.left + b.width / 2 - box.left, b.top - box.top];
					const my = (y1 + y2) / 2;
					d = `M${x1} ${y1}C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
				}
				next.push({ ...link, d });
			}
			setPaths(next);
		};

		const ro = new ResizeObserver(measure);
		ro.observe(root);
		for (const el of nodes) ro.observe(el);

		const enter = (event: Event) =>
			setHot((event.currentTarget as HTMLElement).dataset.node ?? null);
		const leave = () => setHot(null);
		for (const el of nodes) {
			el.addEventListener("pointerenter", enter);
			el.addEventListener("pointerleave", leave);
			el.addEventListener("focusin", enter);
			el.addEventListener("focusout", leave);
		}
		return () => {
			ro.disconnect();
			for (const el of nodes) {
				el.removeEventListener("pointerenter", enter);
				el.removeEventListener("pointerleave", leave);
				el.removeEventListener("focusin", enter);
				el.removeEventListener("focusout", leave);
			}
		};
	}, [key]);

	return (
		<svg
			ref={svg}
			aria-hidden="true"
			className="pointer-events-none absolute inset-0 size-full overflow-visible"
		>
			{paths.map((p, i) => {
				const lit = hot !== null && (p.from === hot || p.to === hot);
				const style = { "--d": `${i * 110}ms` } as CSSProperties;
				return (
					<g key={`${p.from}>${p.to}`} data-hot={lit ? "" : undefined}>
						<path
							d={p.d}
							pathLength={100}
							className={p.dashed ? "wire wire-dashed" : "wire"}
							style={style}
						/>
						{p.dashed ? null : (
							<path d={p.d} pathLength={100} className="wire-packet" style={style} />
						)}
					</g>
				);
			})}
		</svg>
	);
}
