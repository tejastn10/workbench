import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/data/site";
import { getSkills } from "@/lib/content";

// The share card for every page (Twitter, LinkedIn, Slack…): the line on the left, the skill
// categories and their counts on the right. A route handler rather than opengraph-image.tsx so
// the static export writes a real og.png, which hosts serve as image/png.

export const dynamic = "force-static";

const ROWS = 8;

const PAPER = "#f2eee7";
const INK = "#22221f";
const CARD = "#e5e0d6";
const MUTE = "#5f5d58";

const FONTS = join(process.cwd(), "node_modules/geist/dist/fonts");

const label = {
	fontFamily: "Geist Mono",
	fontSize: 17,
	letterSpacing: "0.1em",
	color: MUTE,
} as const;

export async function GET() {
	const [bold, mono] = await Promise.all([
		readFile(join(FONTS, "geist-sans/Geist-Bold.ttf")),
		readFile(join(FONTS, "geist-mono/GeistMono-Regular.ttf")),
	]);
	const groups = getSkills();
	const total = groups.reduce((n, group) => n + group.skills.length, 0);

	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				gap: 48,
				padding: 56,
				backgroundColor: PAPER,
				color: INK,
				fontFamily: "Geist",
			}}
		>
			<div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
				<div style={{ display: "flex", alignItems: "center", gap: 16 }}>
					<svg width="52" height="52" viewBox="0 0 200 200" aria-hidden="true">
						<rect width="200" height="200" rx="20" fill={INK} />
						<path
							d="M55.12 164L19.28 50.08H51.12L76.4 137.76H61.68L86.64 50.08H113.04L138 137.76H123.44L148.72 50.08H180.24L144.4 164H117.84L92.88 76.48H106.64L81.68 164H55.12Z"
							fill={PAPER}
						/>
					</svg>
					<span style={{ fontSize: 36, letterSpacing: "-0.07em" }}>{SITE.name.toLowerCase()}</span>
				</div>

				<div
					style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}
				>
					<span style={label}>AGENT SKILLS · INSTRUCTIONS · MCP</span>
					<div
						style={{
							display: "flex",
							marginTop: 18,
							fontSize: 62,
							lineHeight: 1.04,
							letterSpacing: "-0.045em",
						}}
					>
						{SITE.sub}
					</div>
				</div>

				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						paddingTop: 18,
						borderTop: `2px solid ${INK}`,
						...label,
					}}
				>
					<span>{SITE.author.toUpperCase()}</span>
					<span>{SITE.url.replace("https://www.", "").toUpperCase()}</span>
				</div>
			</div>

			<div
				style={{
					display: "flex",
					flexDirection: "column",
					width: 430,
					padding: "28px 30px",
					borderRadius: 28,
					backgroundColor: CARD,
				}}
			>
				<div style={{ display: "flex", justifyContent: "space-between", ...label }}>
					<span>THE BENCH</span>
					<span>{total} SKILLS</span>
				</div>

				<div
					style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}
				>
					{groups.slice(0, ROWS).map((group) => (
						<div
							key={group.category}
							style={{
								display: "flex",
								alignItems: "center",
								gap: 14,
								padding: "9px 0",
								borderBottom: `1px solid rgba(34,34,31,0.14)`,
							}}
						>
							<span style={{ flex: 1, fontSize: 22, letterSpacing: "-0.03em" }}>{group.label}</span>
							<div style={{ display: "flex", gap: 3 }}>
								{group.skills.map((skill) => (
									<div key={skill.name} style={{ width: 8, height: 8, backgroundColor: INK }} />
								))}
							</div>
							<span style={{ ...label, width: 28, textAlign: "right", color: INK }}>
								{String(group.skills.length).padStart(2, "0")}
							</span>
						</div>
					))}
					{groups.length > ROWS && (
						<span style={{ ...label, fontSize: 15, marginTop: 14 }}>
							+{" "}
							{groups
								.slice(ROWS)
								.map((group) => group.label.toUpperCase())
								.join(" · ")}
						</span>
					)}
				</div>
			</div>
		</div>,
		{
			width: 1200,
			height: 630,
			fonts: [
				{ name: "Geist", data: bold, weight: 700, style: "normal" },
				{ name: "Geist Mono", data: mono, weight: 400, style: "normal" },
			],
		}
	);
}
