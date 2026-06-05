import { NextResponse, type NextRequest } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function GET(_request: NextRequest) {
  const supabase = createServiceClient();
  const { data, error } = await supabase.from("automations").select("*").order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Ensure fields map closely to frontend expectations
  const formattedData = (data || []).map((item: any) => ({
    id: item.id,
    trigger: item.trigger || item.name || "Unknown Trigger",
    condition: item.condition || "Any",
    action: item.action || "No action",
    runs: item.runs || 0,
    created_at: item.created_at
  }));

  return NextResponse.json({ data: formattedData });
}

export async function POST(_request: NextRequest) {
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
