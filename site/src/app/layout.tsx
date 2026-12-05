import "./globals.css";

import { GeistPixelSquare } from "geist/font/pixel";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist_Mono, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { Reveal } from "@/components/reveal";
import { ThemeProvider } from "@/components/theme-provider";
import { SITE } from "@/data/site";

// Same type as tejastn10.com: Manrope for display, DM Sans for text, Geist Mono for labels and
// code, Geist Pixel Square for the one emphasis word per headline
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const geistMono = Geist_Mono({
	subsets: ["latin"],
	variable: "--font-geist-mono",
	display: "swap",
});

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#f2eee7" },
		{ media: "(prefers-color-scheme: dark)", color: "#151513" },
	],
};

export const metadata: Metadata = {
	metadataBase: new URL(SITE.url),
	title: {
		default: `${SITE.name} — agent skills, instructions & MCP setup`,
		template: `%s · ${SITE.name}`,
	},
	description: SITE.tagline,
	openGraph: {
		title: SITE.name,
		description: SITE.tagline,
		type: "website",
		siteName: SITE.name,
		locale: "en_US",
		images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE.name }],
	},
	twitter: {
		card: "summary_large_image",
		title: SITE.name,
		description: SITE.tagline,
		images: ["/og.png"],
	},
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html
			lang="en"
			id="top"
			suppressHydrationWarning
			className={`${manrope.variable} ${dmSans.variable} ${geistMono.variable} ${GeistPixelSquare.variable}`}
		>
			<head>
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: one static line, no input
					dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
				/>
			</head>
			<body className="antialiased">
				<ThemeProvider>
					<div className="relative flex min-h-screen flex-col">
						<Nav />
						<main className="page flex-1 pt-24">{children}</main>
						<Footer />
						<Reveal />
					</div>
				</ThemeProvider>
			</body>
		</html>
	);
}
