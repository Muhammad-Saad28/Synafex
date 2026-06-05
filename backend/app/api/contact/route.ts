import { NextResponse, type NextRequest } from "next/server";
import { sendContactEmails } from "@/lib/email";
import { env } from "@/lib/env";
import { rateLimit } from "@/lib/rate-limit";
import { contactRequestSchema } from "@/lib/schemas";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous";
  const limit = rateLimit(`contact:${ip}`, env.RATE_LIMIT_MAX, env.RATE_LIMIT_WINDOW_MS);

  if (!limit.allowed) {
    return NextResponse.json({ error: "Too many contact requests. Please try again later." }, { status: 429 });
  }

  const payload = await request.json().catch(() => null);
  const parsed = contactRequestSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request", issues: parsed.error.flatten() }, { status: 400 });
  }

  await sendContactEmails(parsed.data);

  return NextResponse.json({ ok: true, remaining: limit.remaining });
}
