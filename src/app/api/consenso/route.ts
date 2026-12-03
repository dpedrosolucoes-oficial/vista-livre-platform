import { NextResponse } from "next/server";
import { z } from "zod";
import { generateConsensus } from "@/lib/ai-orchestrator";
import { readJsonBody } from "@/lib/request-body";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16 * 1024;
const requestSchema = z.object({
  prompt: z.string().trim().min(1).max(8000),
});

function apiError(code: string, message: string, status: number) {
  return NextResponse.json(
    { error: { code, message } },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();

  if (contentType !== "application/json") {
    return apiError("UNSUPPORTED_MEDIA_TYPE", "O pedido deve utilizar application/json.", 415);
  }

  const body = await readJsonBody(request, MAX_BODY_BYTES);

  if (!body.ok && body.reason === "TOO_LARGE") {
    return apiError("PAYLOAD_TOO_LARGE", "O corpo do pedido excede o limite permitido.", 413);
  }

  if (!body.ok) {
    return apiError("INVALID_JSON", "O corpo deve ser JSON válido em UTF-8.", 400);
  }

  const parsed = requestSchema.safeParse(body.value);

  if (!parsed.success) {
    return apiError(
      "INVALID_INPUT",
      "O campo prompt é obrigatório e deve ter até 8000 caracteres.",
      400,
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
      return apiError("AI_PROVIDER_NOT_CONFIGURED", "O fornecedor de IA ainda não está configurado.", 503);
    }

    if (code === "AI_REQUEST_TIMEOUT") {
      return apiError("AI_REQUEST_TIMEOUT", "O fornecedor de IA demorou demasiado tempo a responder.", 504);
    }

    // Não devolver mensagens internas, prompts, stack traces ou segredos ao cliente.
    return apiError("AI_REQUEST_FAILED", "Não foi possível processar o pedido.", 502);
  }
}
