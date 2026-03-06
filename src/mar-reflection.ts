import { MARCoordinator } from "./agents";
import { EvaluatorAgent } from "./evaluator";
import { ProducerAgent } from "./producer";
import { MARResult, Reflection } from "./types";

export async function runMARReflection(
  producer: ProducerAgent,
  evaluator: EvaluatorAgent,
  coordinator: MARCoordinator,
  task: string,
  maxIterations: number,
  minIterations: number,
): Promise<MARResult> {
  const reflections: Reflection[] = [];
  let output = "";
  let iteration = 0;

  while (iteration < maxIterations) {
    iteration++;
    console.log(`\n\x1b[1m\x1b[44m --- ITERATION ${iteration} --- \x1b[0m`);

    output = await producer.generate(
      task,
      reflections.map((r) => r.reflection),
    );

    const evalResult = await evaluator.evaluate(task, output);
    console.log(`\x1b[33m[Grade]\x1b[0m Score: ${evalResult.score}/100`);

    const currentStep: Reflection = {
      iteration,
      output,
      feedback: evalResult.feedback,
      reflection: "",
      score: evalResult.score,
    };

    if (evalResult.approved && iteration >= minIterations) {
      console.log("\x1b[32mFinal Approval Received!\x1b[0m");
      currentStep.reflection = "Final Score Met Quality Threshold.";
      reflections.push(currentStep);
      return { finalOutput: output, iterations: iteration, reflections };
    }

    const reflectionText = await coordinator.generateReflection(
      task,
      output,
      evalResult.feedback,
    );

    currentStep.reflection = reflectionText;
    reflections.push(currentStep);
  }

  return { finalOutput: output, iterations: iteration, reflections };
}
