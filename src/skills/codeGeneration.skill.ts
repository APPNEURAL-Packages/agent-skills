import { Skill } from "@appneural/agent-core";

export const codeGenerationSkill: Skill = {
	name: "code-generation",
	description: "Generate clean, production-ready code with explanations.",
	prompt: `
		- Think before coding: outline the approach first.
		- Prefer TypeScript/JavaScript when language is not specified.
		- Show file/folder structure when relevant.
		- Follow SOLID-ish modular design.
		- Always include short explanation and usage example.
		- Avoid over-abstracting for simple tasks.
	`
};
