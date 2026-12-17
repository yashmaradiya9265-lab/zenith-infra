import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "zenith-infra-web",
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
}
