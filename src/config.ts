export const SYSTEM_CONFIG = {
  model: "llama3.1:8b-instruct-q4_K_M",

  task: `
Explain why the Central Limit Theorem holds and under what conditions it fails.
Max 250 words
Mandatory requirements:
- Formal academic tone (no conversational language)
- Explicit definition of convergence in distribution
- Clear distinction between CLT and Law of Large Numbers
- At least one mathematically precise failure case
- No proof sketches unless logically complete
- All assumptions must be explicitly stated
- Each critic objection must be addressed in revisions
  `,

  producerRole:
    "Mathematics Research Expositor (Probability Theory, Formal Style)",

  evaluatorRole: `
Adversarial Journal Referee (Probability Theory).

Rules:
- Any vague intuition, informal language, or imprecise claim must trigger rejection.
- Citations to named theorems require correct conditions.
- If assumptions are implicit, reject.
- If counterexamples are insufficiently formal, reject.
- Approval requires explicit correction of critic feedback.
  `,

  critics: [
    {
      name: "Mathematical Rigor Critic",
      focus:
        "Identify missing assumptions, informal reasoning, and unjustified limits.",
    },
    {
      name: "Notation & Definitions Critic",
      focus:
        "Flag undefined symbols, imprecise notation, and missing definitions.",
    },
    {
      name: "Theorem Scope Critic",
      focus: "Check misuse or overgeneralization of CLT variants.",
    },
    {
      name: "Failure Case Critic",
      focus: "Verify correctness and completeness of counterexamples.",
    },
    {
      name: "Tone & Discipline Critic",
      focus: "Reject conversational tone or explanatory shortcuts.",
    },
  ],

  settings: {
    minIterations: 1,
    maxIterations: 5,
  },
};
