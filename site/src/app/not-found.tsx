import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/arrow";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
	return (
		<div className="grid min-h-[70vh] place-items-center text-center">
			<div>
				<p className="label">Error 404</p>
				<h1 className="display mt-4 text-[clamp(5rem,22vw,16rem)] leading-[0.85] tracking-[-0.09em]">
					lost
					<span className="pxd" />
				</h1>
				<p className="mx-auto mt-6 mb-10 max-w-sm text-muted-foreground">
					The page you're looking for doesn't exist, or it moved to another drawer.
				</p>
				<Link href="/" className="pill">
					Back to the bench
					<span className="disc">
						<Arrow />
					</span>
				</Link>
			</div>
		</div>
	);
}
