import { NextResponse, type NextRequest } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { paginationSchema } from "@/lib/schemas";

export async function GET(request: NextRequest) {
  const params = Object.fromEntries(request.nextUrl.searchParams);
  const { page, pageSize } = paginationSchema.parse(params);
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  const supabase = createServiceClient();

  let query = supabase.from("messages").select("*, conversations(*), contacts(*)").order("created_at", { ascending: false }).range(from, to);

  if (params.conversation_id) {
    query = query.eq("conversation_id", params.conversation_id);
  }

  const { data, error, count } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data, meta: { page, pageSize, count } });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || !body.conversation_id || !body.body) {
    return NextResponse.json({ error: "Invalid message payload" }, { status: 400 });
  }
  const supabase = createServiceClient();
  const { data, error } = await supabase.from("messages").insert(body).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data }, { status: 201 });
}
