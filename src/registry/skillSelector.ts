import { Skill } from "@appneural/agent-core";

export interface SkillSelectionOptions {
	maxSkills?: number; // default 4
}

const keywordMap: Record<string, string[]> = {
	planning: ["plan", "roadmap", "steps"],
	research: ["research", "compare", "analyze"],
	summarization: ["summary", "summarize", "overview"],
	"code-generation": ["code", "implement", "api", "sdk", "service"],
	"bug-fix": ["bug", "error", "stack trace", "fix"],
	"test-generation": ["test", "coverage", "unit test", "jest"],
	"doc-writer": ["docs", "documentation", "readme", "guide"],
};

export function selectSkillsForGoal(
	goal: string,
	skills: Skill[],
	options?: SkillSelectionOptions
): Skill[] {
	const maxSkills = options?.maxSkills ?? 4;
	const goalLower = goal.toLowerCase();

	// Score each skill
	const scored: Array<{ skill: Skill; score: number }> = skills.map((skill) => {
		const keywords = keywordMap[skill.name] || [];
		let score = 0;
		for (const kw of keywords) {
			if (goalLower.includes(kw)) score++;
		}
		return { skill, score };
	});

	// Sort by score desc, name asc
	scored.sort((a, b) => {
		if (b.score !== a.score) return b.score - a.score;
		return a.skill.name.localeCompare(b.skill.name);
	});

	// Filter out zero-score skills
	const matched = scored.filter((s) => s.score > 0).map((s) => s.skill);

	if (matched.length === 0) {
		// Default fallback
		const planning = skills.find((s) => s.name === "planning");
		const summarize = skills.find((s) => s.name === "summarization");
		return [planning, summarize].filter(Boolean) as Skill[];
	}

	return matched.slice(0, maxSkills);
}
