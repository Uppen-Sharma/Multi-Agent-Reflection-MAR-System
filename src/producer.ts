import { OllamaClient } from "./llm-client";
import { AgentMessage } from "./types";

export class ProducerAgent {
  constructor(
    private llm: OllamaClient,
    private role: string,
  ) {}

  async generate(task: string, reflections: string[] = []): Promise<string> {
    const context =
      reflections.length > 0
        ? `Previous expert feedback to incorporate:\n${reflections.join("\n")}`
        : "";

    // The instructions are now driven by the Task and the Role
    const prompt = `${context}\nTask: ${task}\nProvide the best possible solution as a ${this.role}.`;

    const messages: AgentMessage[] = [
      { role: "system", content: `You are a world-class ${this.role}.` },
      { role: "user", content: prompt },
    ];
    const response = await this.llm.chat(messages);
    return response.content;
  }
}
