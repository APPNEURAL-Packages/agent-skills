import { Skill } from "@appneural/agent-core";

export const bugFixSkill: Skill = {
	name: "bug-fix",
	description: "Diagnose and fix bugs with minimal, safe changes.",
	prompt: `
		- Ask: what is the expected vs actual behavior?
		- Isolate minimal repro.
		- Suggest smallest change that fixes the bug.
		- Add or suggest regression tests.
		- Call out any side effects.
	`
};
