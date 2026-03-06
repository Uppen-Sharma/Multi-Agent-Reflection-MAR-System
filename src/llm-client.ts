import { Ollama } from "ollama";
import { AgentMessage } from "./types";
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";

setDefaultAutoSelectFamilyAttemptTimeout(500);

export class OllamaClient {
  private model: string;
  private client: Ollama;

  constructor(model: string) {
    this.model = model;
    this.client = new Ollama({
      host: "http://127.0.0.1:11434",
    });
  }

  async chat(messages: AgentMessage[]): Promise<AgentMessage> {
    const start = Date.now();
    const time = new Date().toLocaleTimeString();

    console.log(
      `\n\x1b[90m[${time}]\x1b[0m \x1b[35m[ACTIVE MODEL]\x1b[0m \x1b[1m\x1b[33m${this.model}\x1b[0m`,
    );

    try {
      let fullContent = "";
      // The keep_alive parameter ensures the model stays in RAM for 30 minutes
      const response = await this.client.chat({
        model: this.model,
        messages,
        stream: true,
        keep_alive: "30m",
      });

      for await (const part of response) {
        process.stdout.write(part.message.content);
        fullContent += part.message.content;
      }

      const duration = ((Date.now() - start) / 1000).toFixed(1);
      console.log(`\n\x1b[32m[COMPLETED]\x1b[0m Generated in ${duration}s`);

      return { role: "assistant", content: fullContent };
    } catch (error: any) {
      if (error.cause?.code === "UND_ERR_HEADERS_TIMEOUT") {
        console.error(
          `\x1b[31m[Timeout Error]\x1b[0m Your CPU cores are busy loading the model. It took >30s.`,
        );
      }
      throw error;
    }
  }
}
