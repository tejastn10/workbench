import type { McpServer } from "@/lib/content";
import { Plate } from "./plate";
import { type WireLink, Wires } from "./wires";

// Fig 5. A switchboard: the agent on the left, a cable to each server's socket. GitHub hangs on
// a dashed line, because it is the gh CLI rather than an MCP server.
export function Switchboard({ servers }: { servers: McpServer[] }) {
	const isCli = (s: McpServer) => s.name === "GitHub";
	const links: WireLink[] = [
		...servers.map((s, i) => ({
			from: "agent",
			to: `srv-${i}`,
			when: "x" as const,
			dashed: isCli(s),
		})),
		{ from: "agent", to: "sockets", when: "y" },
	];
	const mcp = servers.filter((s) => !isCli(s)).length;

	return (
		<Plate fig="Fig 5" title="Switchboard" readout={`${mcp} servers · 1 CLI`}>
			<div className="relative grid items-center justify-items-center gap-y-12 md:grid-cols-[auto_minmax(3rem,1fr)_minmax(0,24rem)] md:justify-items-stretch">
				<div
					data-node="agent"
					className="core relative z-10 grid w-[12rem] gap-2 rounded-card border border-foreground bg-background px-5 py-5"
				>
					<span className="label">Port 01</span>
					<span className="font-display text-[1.3rem] leading-none font-extrabold tracking-[-0.05em]">
						Your agent
					</span>
					<span className="font-mono text-[0.65rem] text-muted-foreground">
						.mcp.json · gh auth
					</span>
				</div>

				<span className="hidden md:block" />

				<ul data-node="sockets" className="grid w-full max-w-sm gap-2 md:max-w-none">
					{servers.map((s, i) => (
						<li
							key={s.name}
							data-node={`srv-${i}`}
							className="socket flex items-center gap-3 rounded-[0.75rem] border border-border bg-background px-3.5 py-2.5"
						>
							<span className="port-jack" aria-hidden="true" />
							<span className="min-w-0 flex-1">
								<span className="block text-[0.85rem] font-medium">{s.name}</span>
								<span className="block truncate font-mono text-[0.62rem] text-muted-foreground">
									{s.auth}
								</span>
							</span>
							<span className="tag shrink-0">{isCli(s) ? "CLI" : "MCP"}</span>
						</li>
					))}
				</ul>

				<Wires links={links} />
			</div>
		</Plate>
	);
}
