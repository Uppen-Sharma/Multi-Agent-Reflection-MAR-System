import { OllamaClient } from "./llm-client";
import { AgentMessage } from "./types";

export class CriticAgent {
  constructor(
    private llm: OllamaClient,
    public persona: string,
  ) {}

  async critique(
    task: string,
    output: string,
    feedback: string,
  ): Promise<string> {
    const prompt = `CRITICAL ASSIGNMENT: You are the ${this.persona}. 
    A student provided the following solution to: "${task}".
    The Evaluator's initial feedback was: "${feedback}".

    YOUR TASK: Find every mistake, logical gap, or unclear step in the student's work:
    "${output}"

    Respond ONLY with a list of improvements. Do not ask questions. Do not be polite. Be a strict auditor.`;

    const response = await this.llm.chat([
      {
        role: "system",
        content: `You are the ${this.persona}. Your job is to find errors.`,
      },
      { role: "user", content: prompt },
    ]);
    return response.content;
  }
}

export class MARCoordinator {
  constructor(
    private llm: OllamaClient,
    private critics: CriticAgent[],
  ) {}

  async generateReflection(
    task: string,
    actorOutput: string,
    feedback: string,
  ): Promise<string> {
    const critiques: string[] = [];

    for (const critic of this.critics) {
      console.log(
        `\x1b[90m[Coordinator]\x1b[0m Requesting critique from ${critic.persona}...`,
      );
      const result = await critic.critique(task, actorOutput, feedback);
      critiques.push(result);
    }

    const prompt = `Task: ${task}\nExpert Critiques:\n${critiques.join("\n---\n")}\nSynthesize one actionable plan.`;
    const response = await this.llm.chat([{ role: "user", content: prompt }]);
    return response.content;
  }
}
