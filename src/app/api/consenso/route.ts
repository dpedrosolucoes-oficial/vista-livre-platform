import { NextResponse } from "next/server";
import { z } from "zod";
import { generateConsensus } from "@/lib/ai-orchestrator";

export const runtime = "nodejs";

const requestSchema = z.object({
  prompt: z.string().trim().min(1).max(8000),
});

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: { code: "INVALID_JSON", message: "O corpo deve ser JSON válido." } },
      { status: 400 },
    );
  }

  const parsed = requestSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "INVALID_INPUT", message: "O campo prompt é obrigatório e deve ter até 8000 caracteres." } },
      { status: 400 },
    );
  }

  try {
    const result = await generateConsensus(parsed.data);
    return NextResponse.json(result, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    const code = error instanceof Error ? error.message : "AI_REQUEST_FAILED";

    if (code === "AI_PROVIDER_NOT_CONFIGURED") {
      return NextResponse.json(
        { error: { code, message: "O fornecedor de IA ainda não está configurado." } },
        { status: 503 },
      );
    }

    // Não devolver mensagens internas, prompts, stack traces ou segredos ao cliente.
    return NextResponse.json(
      { error: { code: "AI_REQUEST_FAILED", message: "Não foi possível processar o pedido." } },
      { status: 502 },
    );
  }
}
