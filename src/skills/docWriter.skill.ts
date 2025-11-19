import { Skill } from "@appneural/agent-core";

export const docWriterSkill: Skill = {
	name: "doc-writer",
	description: "Write concise, developer-friendly documentation.",
	prompt: `
		- Prefer structure: Overview → Usage → Examples → Pitfalls.
		- Keep sentences short.
		- Include at least one concrete example.
		- Produce Markdown-ready output.
	`
};
