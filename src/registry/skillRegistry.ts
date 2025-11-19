import { Skill } from "@appneural/agent-core";

export class SkillRegistry {
	private skills: Map<string, Skill>;

	constructor(initialSkills?: Skill[]) {
		this.skills = new Map();
		if (initialSkills) {
			this.registerMany(initialSkills);
		}
	}

	register(skill: Skill): void {
		this.skills.set(skill.name.toLowerCase(), skill);
	}

	registerMany(skills: Skill[]): void {
		for (const skill of skills) {
			this.register(skill);
		}
	}

	get(name: string): Skill | undefined {
		return this.skills.get(name.toLowerCase());
	}

	getAll(): Skill[] {
		return Array.from(this.skills.values());
	}
}
