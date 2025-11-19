import { Skill } from "@appneural/agent-core";

export const researchSkill: Skill = {
	name: "research",
	description: "Guides the agent to gather, compare, and synthesize information.",
	prompt: `
		When research is needed:
			- list what must be known,
			- decide where to look (web, docs, API, etc.) conceptually,
			- compare alternatives,
			- always surface trade-offs and constraints.
		Output as:
			- “Research Plan”
			- then “Findings”
			- then “Conclusion / Recommendation”.
	`
};
