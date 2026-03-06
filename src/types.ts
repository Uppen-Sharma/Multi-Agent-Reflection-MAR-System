export interface AgentMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface Reflection {
  iteration: number;
  output: string;
  feedback: string;
  reflection: string;
  score: number;
}

export interface MARResult {
  finalOutput: string;
  iterations: number;
  reflections: Reflection[];
}
