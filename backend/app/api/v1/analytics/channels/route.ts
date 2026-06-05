import { NextResponse, type NextRequest } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function GET(_request: NextRequest) {
  const supabase = createServiceClient();

  // Count messages by channel type in last 30 days
  const since = new Date();
  since.setDate(since.getDate() - 30);

  const { data, error } = await supabase
    .from("messages")
    .select("channel")
    .gte("created_at", since.toISOString());

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const counts: Record<string, number> = {};
  for (const msg of data ?? []) {
    const ch = (msg.channel as string) ?? "other";
    counts[ch] = (counts[ch] ?? 0) + 1;
  }

  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;

  const COLORS: Record<string, string> = {
    whatsapp: "#14b8a6",
    messenger: "#3b82f6",
    instagram: "#ec4899",
    other: "#94a3b8",
  };

  const result = Object.entries(counts).map(([name, count]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value: Math.round((count / total) * 100),
    color: COLORS[name.toLowerCase()] ?? "#94a3b8",
  }));

  // If no data, return empty array (frontend will fall back to demo)
  return NextResponse.json({ data: result });
}
