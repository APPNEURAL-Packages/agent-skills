import { Skill } from "@appneural/agent-core";

export const planningSkill: Skill = {
	name: "planning",
	description: "Breaks a goal into clear, ordered, actionable steps.",
	prompt: `
		- Always clarify goal in 1–2 lines.
		- Then list steps as numbered list.
		- Each step: one action, with expected outcome.
		- Prefer 3–10 steps.
		- If information is missing, explicitly list assumptions.
	`
};
