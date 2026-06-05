import { NextResponse, type NextRequest } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function GET(_request: NextRequest) {
  const supabase = createServiceClient();
  const { data, error } = await supabase.from("campaigns").select("*").order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Ensure fields map closely to frontend expectations
  const formattedData = (data || []).map((item: any) => ({
    id: item.id,
    name: item.name || "Unnamed Campaign",
    audience: item.audience || "All users",
    status: item.status || "draft",
    conversion: item.conversion || "0%",
    created_at: item.created_at
  }));

  return NextResponse.json({ data: formattedData });
}

export async function POST(_request: NextRequest) {
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
