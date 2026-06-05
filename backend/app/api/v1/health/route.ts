import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    ok: true,
    service: "synafex-api",
    version: "v1"
  });
}
