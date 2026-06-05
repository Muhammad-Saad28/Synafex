import { NextResponse, type NextRequest } from "next/server";
import { paginationSchema } from "@/lib/schemas";
import { createServiceClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const params = Object.fromEntries(request.nextUrl.searchParams);
  const { page, pageSize, search, sort, direction } = paginationSchema.parse(params);
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  const supabase = createServiceClient();

  let query = supabase.from("orders").select("*, contacts(name, phone, email)", { count: "exact" }).range(from, to);

  if (search) {
    query = query.or(`id.eq.${search},contacts->>name.ilike.%${search}%`);
  }

  if (sort) {
    query = query.order(sort, { ascending: direction === "asc" });
  } else {
    query = query.order("created_at", { ascending: false });
  }

  const { data, error, count } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data, meta: { page, pageSize, count } });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body || !body.workspaceId) {
    return NextResponse.json({ error: "Invalid order payload" }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase.from("orders").insert(body).select().single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}
