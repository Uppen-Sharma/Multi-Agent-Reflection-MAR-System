import { OllamaClient } from "./llm-client";

export class EvaluatorAgent {
  constructor(
    private llm: OllamaClient,
    private persona: string,
  ) {}

  async evaluate(task: string, output: string) {
    const prompt = `Task: ${task}\nOutput: ${output}\n
    As a ${this.persona}, provide a rigorous academic score (0-100).
    
    Grading Scale:
    - 95-100: Flawless, precise definitions, meets every mandatory requirement.
    - 80-94: Technically correct but lacks master-level rigor or notation.
    - <80: Significant gaps or informal language.

    Respond ONLY as JSON: {
      "score": number, 
      "approved": boolean, 
      "feedback": "Detailed reason for the score"
    }`;

    const response = await this.llm.chat([
      {
        role: "system",
        content:
          "You are a ruthless academic grader. Set approved to true ONLY if score is > 95.",
      },
      { role: "user", content: prompt },
    ]);

    try {
      const jsonMatch = response.content.match(/\{[\s\S]*\}/);
      const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : response.content);

      if (parsed.score <= 95) parsed.approved = false;

      return parsed;
    } catch {
      return {
        score: 0,
        approved: false,
        feedback: "Format error. Forcing revision to ensure ranking.",
      };
    }
  }
}
