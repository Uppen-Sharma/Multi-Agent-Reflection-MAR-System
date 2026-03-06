import * as fs from "fs";
import { SYSTEM_CONFIG } from "./config";
import { OllamaClient } from "./llm-client";
import { CriticAgent, MARCoordinator } from "./agents";
import { EvaluatorAgent } from "./evaluator";
import { ProducerAgent } from "./producer";
import { runMARReflection } from "./mar-reflection";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .substring(0, 50);
}

async function main() {
  const llm = new OllamaClient(SYSTEM_CONFIG.model);
  const critics = SYSTEM_CONFIG.critics.map(
    (c) => new CriticAgent(llm, c.name),
  );
  const coordinator = new MARCoordinator(llm, critics);
  const evaluator = new EvaluatorAgent(llm, SYSTEM_CONFIG.evaluatorRole);
  const producer = new ProducerAgent(llm, SYSTEM_CONFIG.producerRole);

  const result = await runMARReflection(
    producer,
    evaluator,
    coordinator,
    SYSTEM_CONFIG.task,
    SYSTEM_CONFIG.settings.maxIterations,
    SYSTEM_CONFIG.settings.minIterations,
  );

  const fileName = `${slugify(SYSTEM_CONFIG.task)}.md`;

  let markdownReport = `
# MAR Full Process Report: ${SYSTEM_CONFIG.task}

## Configuration
- **Model:** ${SYSTEM_CONFIG.model}
- **Producer Role:** ${SYSTEM_CONFIG.producerRole}
- **Evaluator Role:** ${SYSTEM_CONFIG.evaluatorRole}
- **Critics:** ${SYSTEM_CONFIG.critics.map((c) => c.name).join(", ")}
- **Total Iterations:** ${result.iterations}

## Final Refined Output
${result.finalOutput}

---

## Full Iteration History
`.trim();

  // Map through every step to include drafts and feedback
  result.reflections.forEach((r) => {
    markdownReport += `\n\n### 🔄 Iteration ${r.iteration}
    
#### Producer Draft
${r.output}

#### Evaluator Feedback
> ${r.feedback}

#### Expert Critique & Reflection
${r.reflection}

---`;
  });

  try {
    fs.writeFileSync(fileName, markdownReport, "utf8");
    console.log(
      `\n\x1b[1m\x1b[32m Full history successfully saved to: ${fileName}\x1b[0m`,
    );
  } catch (error) {
    console.error(`\x1b[31m Failed to save file:\x1b[0m`, error);
  }
}

main().catch(console.error);
