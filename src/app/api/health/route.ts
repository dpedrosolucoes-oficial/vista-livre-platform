import { NextResponse } from "next/server";
import type { HealthResponse } from "@/types/api";

export const runtime = "nodejs";

export function GET() {
  const body: HealthResponse = {
    status: "ok",
    service: "vista-livre-platform",
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(body, {
    status: 200,
    headers: { "Cache-Control": "no-store" },
  });
}
