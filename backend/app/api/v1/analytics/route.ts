import { NextResponse, type NextRequest } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function GET(_request: NextRequest) {
  const supabase = createServiceClient();

  const [contactsRes, leadsRes, ordersRes, messagesRes] = await Promise.all([
    supabase.from("contacts").select("id", { count: "exact", head: true }),
    supabase.from("leads").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("id", { count: "exact", head: true }),
    supabase.from("messages").select("id", { count: "exact", head: true })
  ]);

  const errors = [contactsRes.error, leadsRes.error, ordersRes.error, messagesRes.error].filter(Boolean);
  if (errors.length) {
    return NextResponse.json({ error: errors.map((e) => e!.message).join(", ") }, { status: 500 });
  }

  return NextResponse.json({ counts: { contacts: contactsRes.count ?? 0, leads: leadsRes.count ?? 0, orders: ordersRes.count ?? 0, messages: messagesRes.count ?? 0 } });
}
