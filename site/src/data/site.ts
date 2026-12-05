export const SITE = {
	name: "Workbench",
	tagline:
		"Personal agent skills, instructions, and MCP setup for coding agents — Claude Code, VS Code agents, Codex.",
	sub: "Where the tools are kept, and kept sharp.",
	url: "https://www.workbench.tejastn10.com",
	repo: "https://github.com/tejastn10/workbench",
	author: "Tejas Nikhar",
	authorUrl: "https://github.com/tejastn10",
};

export const NAV = [
	{ href: "/skills", label: "Skills" },
	{ href: "/workflows", label: "Compose" },
	{ href: "/templates", label: "Templates" },
	{ href: "/mcp", label: "MCP" },
	{ href: "/conventions", label: "Conventions" },
	{ href: "/install", label: "Install" },
];

// The home-page figure (the patch bay), read part by part. Part → what it is in the workbench.
export const ANATOMY = [
	{
		part: "Ports",
		is: "Your agent",
		body: "Claude Code, Codex, Cursor or VS Code — any of them plugs into the same bay and gets the same bench.",
	},
	{
		part: "Core",
		is: "AGENTS.md + workflows",
		body: "Every agent patches in here first. The conventions and the four workflows decide which module the next step goes to.",
	},
	{
		part: "Cables",
		is: "Skill descriptions",
		body: "The signal runs along them: each skill's description is what routes a task to the right module.",
	},
	{
		part: "Modules",
		is: "Skill categories",
		body: "One per category — planning, design, quality, data, deployment and the rest. Each shows how many skills it holds.",
	},
];

// The agents drawn plugged into the patch bay
export const AGENTS = ["Claude Code", "Codex", "Cursor", "VS Code", "Copilot"];

// What each workflow skill sequences, step by step (the sequencer on /workflows)
export const WORKFLOW_STEPS = [
	{
		name: "new-feature",
		steps: ["grill", "PRD", "design", "phases", "build", "review", "ship"],
	},
	{
		name: "ship-change",
		steps: ["orient", "domain skill", "tdd", "deslopify", "commits", "self-review", "ship"],
	},
	{
		name: "handle-incident",
		steps: ["page", "respond", "mitigate", "root cause", "hotfix", "postmortem"],
	},
	{
		name: "adopt-repo",
		steps: ["orient", "CONTEXT.md", "install", "deviations", "out-of-scope"],
	},
];

// The four ways in (the routes board on /install)
export const ROUTES = [
	{ to: "Any agent", via: "npx skills@latest add tejastn10/workbench" },
	{ to: "Claude Code", via: "claude plugins install workbench@tejastn10" },
	{ to: "Editable", via: "git clone … && scripts/install-skills.sh" },
	{ to: "Codex", via: "ln -sf ~/workbench/AGENTS.md ~/.codex/AGENTS.md" },
];

export const INSTALL_SHORT = `# any agent — Claude Code, Codex, Cursor, Copilot, …
npx skills@latest add tejastn10/workbench`;

export const INSTALL_AGNOSTIC = `# the Agent Skills open format — installs into whichever agent(s) you pick
npx skills@latest add tejastn10/workbench

# Codex also: point it at the conventions
ln -sf ~/workbench/AGENTS.md ~/.codex/AGENTS.md`;

export const INSTALL_PLUGIN = `# Claude Code — skills + slash commands + MCP servers, managed & updatable
claude plugins marketplace add tejastn10/workbench
claude plugins install workbench@tejastn10
claude plugins update workbench          # later`;

export const INSTALL_FULL = `# clone
git clone git@github.com:tejastn10/workbench.git ~/workbench

# link every skill directory -> ~/.claude/skills/<name>  (editable; git pull to update)
~/workbench/scripts/install-skills.sh
~/workbench/scripts/install-skills.sh --list          # what's available
~/workbench/scripts/install-skills.sh --project DIR   # copy into a repo's .claude + .github

# point global instructions at the conventions
ln -sf ~/workbench/AGENTS.md ~/.codex/AGENTS.md
# and reference ~/workbench/AGENTS.md from ~/.claude/CLAUDE.md`;

export const MCP_JSON = `{
  "mcpServers": {
    "context7": { "command": "npx", "args": ["-y", "@upstash/context7-mcp"] },
    "deepwiki": { "type": "http", "url": "https://mcp.deepwiki.com/mcp" },
    "notion": { "type": "http", "url": "https://mcp.notion.com/mcp" }
  }
}`;

export const MCP_ADD = `claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp
claude mcp add --transport http deepwiki https://mcp.deepwiki.com/mcp
claude mcp add --transport http notion https://mcp.notion.com/mcp`;

export const CONVENTIONS = [
	{
		title: "Commits",
		body: "Conventional Commits (feat / fix / chore / refactor / docs / …), enforced with commitlint. Commit as the configured git user only — no AI co-author trailers, no pushing unless asked.",
	},
	{
		title: "Branches",
		body: "feature/<name>, bugfix/<name>, improvement/<name>. Short, kebab-cased. Enforced by a husky pre-push hook.",
	},
	{
		title: "PR review priorities",
		body: "Reuse before building · correctness · right altitude · convention fit · tests · style last. Stack-specific ordering lives in each pr-review skill (Go leads with correctness, DevOps with safety).",
	},
	{
		title: "Phased delivery",
		body: "Multi-session work is sliced into vertical tracer-bullet phases — a non-goals list, a checkable definition of done, and a git-tag / merged-PR boundary at every phase.",
	},
	{
		title: "Deslopify before commit",
		body: "Any session that touched code runs the subtractive deslopify pass before the commit — it only removes (restating comments, impossible-case guards, one-impl abstractions), never adds.",
	},
	{
		title: "Rejected ideas are kept",
		body: "Decisions to not do something live in .out-of-scope/ as short files, so nothing already ruled out gets re-proposed.",
	},
	{
		title: "Domain glossary per project",
		body: "Each repo keeps a CONTEXT.md with a ubiquitous-language glossary — use the shared term, don't invent synonyms.",
	},
	{
		title: "AGENTS.md is cross-tool",
		body: "Claude Code, Codex, and VS Code all read AGENTS.md — the convention lives there once, not duplicated into per-tool config.",
	},
];

export const EXTERNAL = {
	intro:
		"A few of Matt Pocock's skills are adapted into this repo — trimmed, self-contained, attributed. The rest install from upstream.",
	repo: "https://github.com/mattpocock/skills",
	install: "claude plugins install mattpocock-skills",
	installAlt: "npx skills@latest add mattpocock/skills",
	adapted: [
		{ ours: "planning/grill", theirs: "grill-me + grilling" },
		{ ours: "planning/orient", theirs: "wayfinder (spirit)" },
		{ ours: "planning/spike", theirs: "prototype" },
		{ ours: "planning/handoff", theirs: "handoff" },
		{ ours: "planning/to-questionnaire", theirs: "to-questionnaire" },
		{ ours: "quality/wait-what", theirs: "wait-what" },
		{ ours: "quality/tdd", theirs: "tdd" },
		{ ours: "quality/resolve-merge-conflicts", theirs: "resolving-merge-conflicts" },
		{ ours: "meta/write-skill", theirs: "writing-for-agents (spirit)" },
	],
	take: ["grill-with-docs", "domain-modeling", "to-tickets / to-spec / triage", "teach"],
	skip: [
		{ theirs: "code-review", ours: "pr-review/* — built from a real ~120-comment corpus" },
		{ theirs: "diagnosing-bugs", ours: "incident/investigate-bug" },
		{
			theirs: "improve-codebase-architecture / codebase-design",
			ours: "quality/* — overlaps our refactor-focused skills",
		},
	],
};

export const INSTALL_TARGETS = [
	{
		tool: "Claude Code",
		body: "Install the plugin (skills + commands + MCP), or symlink skill dirs with install-skills.sh. git pull / claude plugins update to refresh.",
	},
	{
		tool: "VS Code agent mode",
		body: "Reads the same <name>/SKILL.md format from the user profile or .github/. AGENTS.md is read natively. MCP via .vscode/mcp.json.",
	},
	{
		tool: "Codex",
		body: "Reads AGENTS.md natively (root + nested). No skills directory — reference a skill's path from AGENTS.md, or paste it in. MCP via ~/.codex/config.toml.",
	},
];
