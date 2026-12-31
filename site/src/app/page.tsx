import Link from "next/link";
import { Arrow } from "@/components/arrow";
import { AskAi } from "@/components/ask-ai";
import { CodeBlock } from "@/components/code-block";
import { Headline } from "@/components/headline";
import { Jack } from "@/components/jack";
import { PatchBay } from "@/components/plates/patch-bay";
import { ANATOMY, INSTALL_SHORT, SITE } from "@/data/site";
import { getMcpServers, getSkillCount, getSkills, getTemplates } from "@/lib/content";

const EXPLORE = [
	{ href: "/skills", fig: "Fig 2", label: "Skills", blurb: "Every skill, grouped by category." },
	{
		href: "/workflows",
		fig: "Fig 3",
		label: "Composition",
		blurb: "Use several skills together — orchestration, workflows, how to trigger a bundle.",
	},
	{
		href: "/templates",
		fig: "Fig 4",
		label: "Templates",
		blurb: "PRD, ADR, and postmortem — one house format.",
	},
	{
		href: "/mcp",
		fig: "Fig 5",
		label: "MCP & tooling",
		blurb: "Context7, DeepWiki, and GitHub via gh.",
	},
	{
		href: "/conventions",
		fig: "Fig 6",
		label: "Conventions",
		blurb: "Commits, branches, review priorities, phased delivery.",
	},
	{
		href: "/install",
		fig: "Fig 7",
		label: "Install",
		blurb: "Clone, link into Claude Code / VS Code, point at AGENTS.md.",
	},
];

function Head({
	n,
	label,
	title,
	intro,
}: {
	n: string;
	label: string;
	title?: string;
	intro?: string;
}) {
	return (
		<div>
			<div data-reveal className="kicker label">
				<span>
					{n} / {label}
				</span>
			</div>
			{title ? (
				<Headline
					text={title}
					className="mt-[clamp(1rem,2.8vw,2.25rem)] text-[clamp(2.5rem,7vw,6rem)]"
				/>
			) : null}
			{intro ? (
				<p data-reveal className="mt-5 max-w-[56ch] text-muted-foreground">
					{intro}
				</p>
			) : null}
		</div>
	);
}

export default function Home() {
	const groups = getSkills();
	const skillCount = getSkillCount();
	const templates = getTemplates();
	const mcpCount = getMcpServers().length;
	const most = Math.max(...groups.map((g) => g.skills.length));

	return (
		<>
			{/* ── Hero: the line, then the patch bay ── */}
			<section className="relative pt-[clamp(1.5rem,5vw,4rem)]">
				<p className="label text-center">Workbench · personal · open · MIT</p>
				<Headline
					as="h1"
					text="One bench, *every agent.*"
					immediate
					className="mx-auto mt-[clamp(1.25rem,3.5vw,2.75rem)] max-w-[12ch] text-center text-[clamp(3.5rem,12vw,11rem)]"
				/>
				<p className="lead mx-auto mt-[clamp(1.5rem,3.5vw,2.5rem)] max-w-[30em] text-center text-muted-foreground">
					{SITE.tagline} {SITE.sub}
				</p>
				<div className="mt-9 flex flex-wrap justify-center gap-3">
					<Link href="/skills" className="pill">
						Browse skills
						<span className="disc">
							<Arrow />
						</span>
					</Link>
					<a href={SITE.repo} className="pill ghost">
						GitHub repo
						<span className="disc">
							<Arrow />
						</span>
					</a>
					<a href={`${SITE.repo}/blob/main/AGENTS.md`} className="pill ghost">
						AGENTS.md
						<span className="disc">
							<Arrow />
						</span>
					</a>
				</div>
				<div className="mt-[clamp(2.5rem,6vw,4.5rem)]">
					<PatchBay groups={groups} skills={skillCount} />
				</div>
				<div className="mx-auto mt-10 max-w-xl pb-8">
					<CodeBlock code={INSTALL_SHORT} />
					<h2 className="mt-10 font-display text-xl tracking-[-0.03em]">
						Ask an AI before you install
					</h2>
					<AskAi className="mt-2" />
				</div>
			</section>

			{/* ── Telemetry ─────────────────────────────────────────── */}
			<section className="py-[clamp(3rem,7vw,6rem)]">
				<Head n="01" label="Telemetry" title="Counted, *not guessed.*" />
				<dl
					data-reveal
					className="mt-[clamp(1.75rem,4vw,2.75rem)] grid grid-cols-2 gap-3 sm:grid-cols-4"
				>
					{[
						[skillCount, "skills"],
						[groups.length, "categories"],
						[templates.length, "doc templates"],
						[mcpCount, "MCP / tools"],
					].map(([n, label]) => (
						<div
							key={label as string}
							className="flex flex-col-reverse gap-2 rounded-card bg-card p-6"
						>
							<dt className="label">{label}</dt>
							<dd className="display text-[clamp(3rem,6vw,5rem)] tabular-nums">
								{String(n).padStart(2, "0")}
							</dd>
						</div>
					))}
				</dl>
			</section>

			{/* ── How it fits together ─────────────────────────────── */}
			<section className="py-[clamp(3rem,7vw,6rem)]">
				<Head
					n="02"
					label="How it fits together"
					title="Read it like *a patch bay.*"
					intro="The agent plugs in; the workbench decides which module it works in next, and what it does there."
				/>
				<dl
					data-reveal
					className="mt-[clamp(1.75rem,4vw,2.75rem)] grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
				>
					{ANATOMY.map((part, i) => (
						<div key={part.part} className="border-t border-foreground pt-4">
							<span className="label">0{i + 1}</span>
							<dt className="mt-4 font-display text-[1.4rem] tracking-[-0.04em]">{part.part}</dt>
							<dd className="mt-2 font-medium">{part.is}</dd>
							<dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{part.body}</dd>
						</div>
					))}
				</dl>
			</section>

			{/* ── Categories: a bar per category, as long as it is big ── */}
			<section className="py-[clamp(3rem,7vw,6rem)]">
				<Head n="03" label="Skills by category" title="The *modules.*" />
				<ul
					data-reveal
					className="mt-[clamp(1.75rem,4vw,2.75rem)] grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
				>
					{groups.map((g, i) => (
						<li key={g.category}>
							{/* A station module: code + status jack, and one pixel segment per skill */}
							<Link
								href={`/skills#${g.category}`}
								className="group block rounded-card border border-border bg-card p-5 transition-[transform,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-foreground"
							>
								<div className="flex items-center justify-between">
									<span className="label">MOD {String(i + 1).padStart(2, "0")}</span>
									<Jack />
								</div>
								<div className="mt-4 flex items-baseline justify-between">
									<span className="font-display text-2xl tracking-[-0.045em]">{g.label}</span>
									<span className="label">{String(g.skills.length).padStart(2, "0")}</span>
								</div>
								<div className="mt-4 flex gap-[3px]" aria-hidden="true">
									{Array.from({ length: most }, (_, k) => k).map((k) => (
										<span
											key={k}
											className={
												k < g.skills.length
													? "h-2 flex-1 bg-foreground/45 transition-colors duration-300 group-hover:bg-foreground"
													: "h-2 flex-1 bg-tone"
											}
											style={{ transitionDelay: `${k * 30}ms` }}
										/>
									))}
								</div>
							</Link>
						</li>
					))}
				</ul>
			</section>

			{/* ── Explore: every page, by figure ───────────────────── */}
			<section className="py-[clamp(3rem,7vw,6rem)]">
				<Head n="04" label="Explore" title="Seven *figures.*" />
				<ul data-reveal className="mt-[clamp(1.75rem,4vw,2.75rem)] border-t border-border">
					{EXPLORE.map((e) => (
						<li key={e.href}>
							<Link
								href={e.href}
								className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[clamp(1rem,3vw,2.5rem)] border-b border-border py-[clamp(1.1rem,2.6vw,1.75rem)] sm:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1fr)_auto]"
							>
								<span className="label hidden sm:block">{e.fig}</span>
								<span className="font-display text-[clamp(1.6rem,3.4vw,2.75rem)] leading-none tracking-[-0.06em] transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
									{e.label}
								</span>
								<span className="hidden text-sm text-muted-foreground sm:block">{e.blurb}</span>
								<span className="circle follow">
									<Arrow />
								</span>
							</Link>
						</li>
					))}
				</ul>
			</section>
		</>
	);
}
