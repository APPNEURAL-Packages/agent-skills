import { Skill } from "@appneural/agent-core";

export const summarizeSkill: Skill = {
	name: "summarization",
	description: "Produces concise, structured summaries from long content.",
	prompt: `
		Summaries must be:
			- concise,
			- structured with headings and bullets,
			- highlight key decisions, risks, and next steps.
		Provide variants where helpful:
			- 1-line summary
			- detailed summary
			- bullet list of action items.
	`
};
