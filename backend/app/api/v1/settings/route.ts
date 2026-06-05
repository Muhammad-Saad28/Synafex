import { NextResponse, type NextRequest } from "next/server";

export async function GET(_request: NextRequest) {
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}

export async function POST(_request: NextRequest) {
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
