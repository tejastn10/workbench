"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

// Paper / ink switch: a circle whose pixel glyph turns over when the theme flips
export function ThemeToggle() {
	const { resolvedTheme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	useEffect(() => setMounted(true), []);

	const isDark = mounted && resolvedTheme === "dark";

	return (
		<button
			type="button"
			aria-label={
				!mounted
					? "Toggle theme"
					: isDark
						? "Switch to paper (light) theme"
						: "Switch to ink (dark) theme"
			}
			onClick={() => setTheme(isDark ? "light" : "dark")}
			className="circle group/theme size-10! overflow-hidden"
		>
			<svg
				key={isDark ? "moon" : "sun"}
				viewBox="0 0 16 16"
				width="15"
				height="15"
				aria-hidden="true"
				className="animate-[theme-flip_0.45s_var(--ease-out-expo)] transition-transform duration-500 group-hover/theme:rotate-45"
			>
				{isDark ? (
					<path fill="currentColor" d="M6 2h4v2H8v2H6v4h2v2h4v-2h2v2h-2v2H6v-2H4v-2H2V6h2V4h2z" />
				) : (
					<path
						fill="currentColor"
						d="M7 0h2v2H7zM7 14h2v2H7zM0 7h2v2H0zM14 7h2v2h-2zM2 2h2v2H2zM12 2h2v2h-2zM2 12h2v2H2zM12 12h2v2h-2zM6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z"
					/>
				)}
			</svg>
		</button>
	);
}
