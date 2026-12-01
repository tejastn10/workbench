import Link from "next/link";
import { Arrow } from "@/components/arrow";
import { Headline } from "@/components/headline";
import { Logo } from "@/components/logo";
import { EXTERNAL, NAV, SITE } from "@/data/site";

const link =
	"underline decoration-1 underline-offset-[3px] decoration-foreground/30 transition-colors hover:decoration-foreground text-foreground";

// The closing band on every page: inverted ground, one big line, the next step, then credits
export function Footer() {
	return (
		<footer className="inv mt-[clamp(4rem,9vw,8rem)] bg-background text-foreground">
			<div className="page pt-[clamp(4rem,10vw,8rem)]">
				<div className="kicker label border-border">
					<span>Next step</span>
					<span>MIT · open source</span>
				</div>

				<Headline
					text="Bring your *agents.*"
					className="mt-[clamp(1rem,3vw,2.75rem)] text-[clamp(3.5rem,13vw,11rem)]"
				/>

				<div className="mt-[clamp(2rem,5vw,4rem)] grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
					<div data-reveal>
						<p className="max-w-[48ch] text-muted-foreground">
							{SITE.tagline} {SITE.sub}
						</p>
						<div className="mt-7 flex flex-wrap gap-3">
							<Link href="/install" className="pill">
								Install the bench
								<span className="disc">
									<Arrow />
								</span>
							</Link>
							<a href={SITE.repo} className="pill ghost">
								GitHub
								<span className="disc">
									<Arrow />
								</span>
							</a>
						</div>
					</div>
					<a href="#top" aria-label="Back to top" className="circle lg" data-reveal>
						<Arrow direction="up" />
					</a>
				</div>

				<div className="mt-[clamp(3.5rem,8vw,6rem)] grid gap-8 border-t border-border py-8 md:grid-cols-[auto_minmax(0,1fr)]">
					<Link href="/" className="group flex items-center gap-3 self-start">
						<Logo
							size={40}
							className="transition-transform duration-500 ease-out-expo group-hover:-rotate-6"
						/>
						<span className="font-display text-[2.4rem] leading-none tracking-[-0.1em]">
							{SITE.name.toLowerCase()}
						</span>
					</Link>
					<div className="grid gap-5 md:justify-items-end">
						<nav
							aria-label="Footer"
							className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"
						>
							{NAV.map((item) => (
								<Link
									key={item.href}
									href={item.href}
									className="transition-colors hover:text-foreground"
								>
									{item.label}
								</Link>
							))}
						</nav>
						<div className="max-w-[72ch] space-y-1.5 text-xs leading-relaxed text-muted-foreground md:text-right">
							<p>
								MIT ·{" "}
								<a href={SITE.repo} className={link}>
									github.com/tejastn10/workbench
								</a>{" "}
								· built by{" "}
								<a href={SITE.authorUrl} className={link}>
									{SITE.author}
								</a>
							</p>
							<p>
								Some skills adapted from{" "}
								<a href={EXTERNAL.repo} className={link}>
									mattpocock/skills
								</a>{" "}
								(MIT). Fig 1 drawn with{" "}
								<a href="https://github.com/wheresryan22/anatomy" className={link}>
									anatomy
								</a>{" "}
								by Ryan (MIT); motion guided by{" "}
								<a href="https://github.com/lottiefiles/motion-design-skill" className={link}>
									motion-design
								</a>{" "}
								by LottieFiles (MIT).
							</p>
							<p>
								<code>diagram</code> adapted from{" "}
								<a href="https://github.com/garrytan/gstack" className={link}>
									garrytan/gstack
								</a>{" "}
								by Garry Tan; <code>feynman-check</code> from{" "}
								<a href="https://github.com/haunguyendev/feynman-skill" className={link}>
									feynman-skill
								</a>{" "}
								and{" "}
								<a href="https://github.com/Freya0525/supertutor-skill" className={link}>
									supertutor-skill
								</a>{" "}
								(all MIT). <code>head-first</code> follows the Head First method of Kathy Sierra and
								Bert Bates.
							</p>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
