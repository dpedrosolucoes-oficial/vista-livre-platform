import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { getServerEnv } from "@/lib/env";

export interface ConsensusInput {
  prompt: string;
}

export interface ConsensusOutput {
  text: string;
  model: string;
}

const PROVIDER_TIMEOUT_MS = 30_000;

/**
 * Orquestrador inicial: usa Google Gemini no servidor.
 * Não regista prompts nem chaves. Acrescentar outros fornecedores apenas
 * depois de definir políticas de privacidade, timeout, limites e fallback.
 */
export async function generateConsensus(
  input: ConsensusInput,
): Promise<ConsensusOutput> {
  const env = getServerEnv();

  if (!env.GOOGLE_GENERATIVE_AI_API_KEY) {
    throw new Error("AI_PROVIDER_NOT_CONFIGURED");
  }

  let result;

  try {
    result = await generateText({
      model: google("gemini-2.0-flash"),
      prompt: input.prompt,
      maxOutputTokens: 1200,
      temperature: 0.2,
      abortSignal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      throw new Error("AI_REQUEST_TIMEOUT");
    }
    throw error;
  }

  return {
    text: result.text,
    model: "google/gemini-2.0-flash",
  };
}
