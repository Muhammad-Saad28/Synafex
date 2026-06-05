import { NextResponse, type NextRequest } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function GET(_request: NextRequest) {
  const supabase = createServiceClient();

  // Fetch orders grouped by month (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const since = sixMonthsAgo.toISOString();

  const [ordersRes, leadsRes, messagesRes] = await Promise.all([
    supabase
      .from("orders")
      .select("created_at, total_amount")
      .gte("created_at", since),
    supabase
      .from("leads")
      .select("created_at")
      .gte("created_at", since),
    supabase
      .from("messages")
      .select("created_at")
      .gte("created_at", since),
  ]);

  if (ordersRes.error || leadsRes.error || messagesRes.error) {
    return NextResponse.json({ error: "Failed to fetch timeseries data" }, { status: 500 });
  }

  // Build a map of the last 6 months
  const months: Record<string, { month: string; revenue: number; orders: number; leads: number; messages: number }> = {};
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleString("en-US", { month: "short" });
    months[key] = { month: label, revenue: 0, orders: 0, leads: 0, messages: 0 };
  }

  // Aggregate orders
  for (const order of ordersRes.data ?? []) {
    const key = order.created_at.slice(0, 7);
    if (months[key]) {
      months[key].orders += 1;
      months[key].revenue += Number(order.total_amount ?? 0);
    }
  }

  // Aggregate leads
  for (const lead of leadsRes.data ?? []) {
    const key = lead.created_at.slice(0, 7);
    if (months[key]) months[key].leads += 1;
  }

  // Aggregate messages
  for (const msg of messagesRes.data ?? []) {
    const key = msg.created_at.slice(0, 7);
    if (months[key]) months[key].messages += 1;
  }

  return NextResponse.json({ data: Object.values(months) });
}
