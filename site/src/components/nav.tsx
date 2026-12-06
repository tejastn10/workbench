"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/arrow";
import { GitHubIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { NAV, SITE } from "@/data/site";

// The Install pill is hidden on phones, so the menu carries it
const MENU = [{ href: "/", label: "Home" }, ...NAV, { href: "/install", label: "Install" }];

const isActive = (pathname: string, href: string) =>
	pathname === href || pathname.startsWith(`${href}/`);

// Brand left, a floating pill of links in the middle (the current page filled with ink), GitHub,
// theme and Install right. Tucks away while scrolling down, comes back on the way up.
export function Nav() {
	const pathname = usePathname();
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [hidden, setHidden] = useState(false);
	const last = useRef(0);

	useEffect(() => {
		const onScroll = () => {
			const y = window.scrollY;
			setScrolled(y > 8);
			if (y > 160 && y > last.current + 2) setHidden(true);
			else if (y < last.current - 2) setHidden(false);
			last.current = y;
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	// Close the menu on navigation
	useEffect(() => setOpen(false), [pathname]);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	return (
		<header
			className={`fixed inset-x-0 top-0 z-30 transition-transform duration-500 ease-out-expo ${
				hidden && !open ? "-translate-y-[110%]" : ""
			}`}
		>
			<div
				className={`absolute inset-0 -z-10 border-b transition-[background-color,border-color] duration-500 ${
					scrolled || open
						? "border-border/70 bg-background/80 backdrop-blur-xl"
						: "border-transparent bg-transparent"
				}`}
			/>
			<nav
				aria-label="Main"
				className="page grid grid-cols-[1fr_auto] items-center gap-3 py-3.5 lg:grid-cols-[1fr_auto_1fr]"
			>
				<Link href="/" className="group flex items-center gap-2.5 justify-self-start">
					<Logo className="transition-transform duration-500 ease-out-expo group-hover:-rotate-6" />
					<span className="font-display text-[1.45rem] leading-none tracking-[-0.07em]">
						{SITE.name.toLowerCase()}
					</span>
				</Link>

				<ul className="hidden items-center gap-0.5 rounded-full border border-border bg-card/70 p-1 backdrop-blur lg:flex">
					{NAV.map((item) => {
						const active = isActive(pathname, item.href);
						return (
							<li key={item.href}>
								<Link
									href={item.href}
									aria-current={active ? "page" : undefined}
									className={`block rounded-full px-3.5 py-2 text-[0.8125rem] transition-colors duration-300 ${
										active
											? "bg-foreground text-background"
											: "text-muted-foreground hover:text-foreground"
									}`}
								>
									{item.label}
								</Link>
							</li>
						);
					})}
				</ul>

				<div className="flex items-center gap-2 justify-self-end">
					<a href={SITE.repo} aria-label="GitHub repository" className="circle size-10!">
						<GitHubIcon size={15} />
					</a>
					<ThemeToggle />
					<Link href="/install" className="pill hidden md:inline-flex">
						Install
						<span className="disc">
							<Arrow />
						</span>
					</Link>
					<button
						type="button"
						onClick={() => setOpen((v) => !v)}
						aria-expanded={open}
						aria-controls="site-menu"
						aria-label={open ? "Close menu" : "Open menu"}
						className="grid size-10 place-items-center lg:hidden"
					>
						<span className="relative block h-3 w-6">
							<span
								className={`absolute top-0 left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ${
									open ? "translate-y-[5.25px] rotate-45" : ""
								}`}
							/>
							<span
								className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ${
									open ? "-translate-y-[5.25px] -rotate-45" : ""
								}`}
							/>
						</span>
					</button>
				</div>
			</nav>

			<div
				id="site-menu"
				className={`page grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo lg:hidden ${
					open
						? "grid-rows-[1fr] pb-5 opacity-100"
						: "pointer-events-none grid-rows-[0fr] opacity-0"
				}`}
			>
				<div className="overflow-hidden">
					<div className="rounded-card border border-border bg-background p-5 shadow-[0_22px_50px_rgb(0_0_0/0.14)]">
						<p className="label mb-2">Find your way</p>
						<ul>
							{MENU.map((item, i) => (
								<li
									key={item.href}
									className={`transition-[opacity,transform] duration-500 ease-out-expo ${
										open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
									}`}
									style={{ transitionDelay: open ? `${i * 40 + 60}ms` : "0ms" }}
								>
									<Link
										href={item.href}
										className="flex items-baseline justify-between border-b border-border py-3"
									>
										<span className="font-display text-2xl tracking-[-0.04em]">{item.label}</span>
										<span className="label">{String(i + 1).padStart(2, "0")}</span>
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</header>
	);
}
