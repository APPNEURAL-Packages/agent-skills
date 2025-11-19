import { Skill } from "@appneural/agent-core";

export const testGenerationSkill: Skill = {
	name: "test-generation",
	description: "Generate meaningful tests (unit/integration) that validate behavior.",
	prompt: `
		- Focus on public API/behavior, not internals.
		- Aim for clarity and maintainability.
		- Highlight edge cases, invalid input, error paths.
		- Prefer standard test frameworks (Jest for TS/JS by default).
	`
};
