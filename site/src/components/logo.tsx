// The workbench "W" mark from ../logo.svg, drawn inline so it follows the theme: the tile takes
// the text colour and the W takes the page colour, so it inverts with dark mode and in .inv bands.
export function Logo({ size = 30, className = "" }: { size?: number; className?: string }) {
	return (
		<svg
			viewBox="0 0 200 200"
			width={size}
			height={size}
			className={`inline-block shrink-0 ${className}`}
			role="img"
			aria-label="Workbench logo"
		>
			<g>
				<rect width="200" height="200" rx="20" fill="currentColor" />
				<path
					d="M55.12 164L19.28 50.08H51.12L76.4 137.76H61.68L86.64 50.08H113.04L138 137.76H123.44L148.72 50.08H180.24L144.4 164H117.84L92.88 76.48H106.64L81.68 164H55.12Z"
					fill="hsl(var(--background))"
				/>
				<path
					d="M92.2 142.8 66.8 168.2M43.2 45.8 17.8 71.2"
					stroke="currentColor"
					strokeWidth="5"
				/>
				<rect x="131" y="47" width="69" height="47" fill="currentColor" />
				<circle cx="155" cy="69" r="22" fill="hsl(var(--background))" />
				<path
					d="M181 37.5 162 60.5l2.5 18 16.5 8"
					stroke="currentColor"
					strokeWidth="5"
					fill="none"
				/>
			</g>
		</svg>
	);
}
