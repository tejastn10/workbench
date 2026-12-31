import { SITE } from "@/data/site";
import { getSkillCount } from "@/lib/content";

/** The question that the links to assistants carry. The page shows it before anyone sends it. */
export const ASK = {
	opening: [
		"I am a developer and I want to install Workbench, a set of skills, instructions and MCP setup for coding agents. Ask me which agent I use, tell me which install route fits, and walk me through it. Also say what is worth using, what is weak or missing, and when I should skip it.",
		"This is what its maker says about it:",
	],
	facts: [
		`Workbench: ${getSkillCount()} agent skills, shared conventions in AGENTS.md, doc templates and MCP setup. Open source, MIT licence`,
		"Any agent (Claude Code, Codex, Cursor, Copilot and others): npx skills@latest add tejastn10/workbench",
		"Claude Code plugin, with the skills, slash commands and MCP servers together: claude plugins marketplace add tejastn10/workbench, then claude plugins install workbench@tejastn10",
		"Editable copy for Claude Code: clone the repository, run scripts/install-skills.sh, and git pull to update",
		"Codex reads the conventions from AGENTS.md, linked to ~/.codex/AGENTS.md",
	],
	closing: `The code is at ${SITE.repo} and the install guide is at ${SITE.url}/install/. Check the commands against them before you suggest one, and say what you could not check.`,
};

const QUESTION = [...ASK.opening, ...ASK.facts.map((f) => `- ${f}`), ASK.closing].join("\n");

const q = encodeURIComponent(QUESTION);
export const ASSISTANTS = [
	{ name: "ChatGPT", logo: "openai", href: `https://chatgpt.com/?q=${q}` },
	{ name: "Claude", logo: "claude", href: `https://claude.ai/new?q=${q}` },
	{ name: "Perplexity", logo: "perplexity", href: `https://www.perplexity.ai/search?q=${q}` },
	{ name: "Google AI", logo: "googlegemini", href: `https://www.google.com/search?udm=50&q=${q}` },
] as const;
