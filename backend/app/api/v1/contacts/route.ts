import { NextResponse, type NextRequest } from "next/server";
import { contactSchema, paginationSchema } from "@/lib/schemas";
import { createServiceClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const params = Object.fromEntries(request.nextUrl.searchParams);
  const { page, pageSize, search, sort, direction } = paginationSchema.parse(params);
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  const supabase = createServiceClient();

  let query = supabase.from("contacts").select("*, contact_tags(tag)", { count: "exact" }).range(from, to);

  if (search) {
    query = query.or(`name.ilike.%${search}%,phone.ilike.%${search}%,email.ilike.%${search}%`);
  }

  if (sort) {
    query = query.order(sort, { ascending: direction === "asc" });
  }

  const { data, error, count } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data, meta: { page, pageSize, count } });
}

export async function POST(request: NextRequest) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid contact", issues: parsed.error.flatten() }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase.from("contacts").insert(parsed.data).select().single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}
