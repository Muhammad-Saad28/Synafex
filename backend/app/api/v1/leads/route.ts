import { NextResponse, type NextRequest } from "next/server";
import { leadSchema, paginationSchema } from "@/lib/schemas";
import { createServiceClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const params = Object.fromEntries(request.nextUrl.searchParams);
  const { page, pageSize, search, sort, direction } = paginationSchema.parse(params);
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  const supabase = createServiceClient();

  let query = supabase
    .from("leads")
    .select("*, contacts(name, phone, email), lead_stages(name)", { count: "exact" })
    .range(from, to);

  if (search) {
    query = query.or(`title.ilike.%${search}%,contacts->>name.ilike.%${search}%`);
  }

  if (sort) {
    query = query.order(sort, { ascending: direction === "asc" });
  } else {
    query = query.order("updated_at", { ascending: false });
  }

  const { data, error, count } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data, meta: { page, pageSize, count } });
}

export async function POST(request: NextRequest) {
  const parsed = leadSchema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid lead", issues: parsed.error.flatten() }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase.from("leads").insert(parsed.data).select().single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}
