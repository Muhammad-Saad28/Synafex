import { NextResponse, type NextRequest } from "next/server";
import { createServiceClient } from "@/lib/supabase";

// Simple webhook receiver for inbound messages. Expects JSON {workspace_id, external_id, from, body, channel}
export async function POST(request: NextRequest) {
  const payload = await request.json().catch(() => null);
  if (!payload || !payload.workspace_id || !payload.from || !payload.body) {
    return NextResponse.json({ error: "Invalid webhook payload" }, { status: 400 });
  }

  const supabase = createServiceClient();

  // Ensure contact exists (match by phone and workspace)
  const phone = payload.from;
  const workspaceId = payload.workspace_id;

  const { data: existingContacts } = await supabase.from("contacts").select("id").eq("phone", phone).eq("workspace_id", workspaceId).limit(1);
  let contactId = existingContacts?.[0]?.id;

  if (!contactId) {
    const insertRes = await supabase.from("contacts").insert({ workspace_id: workspaceId, name: payload.name ?? phone, phone, channel: payload.channel ?? "whatsapp" }).select().single();
    contactId = insertRes.data?.id;
  }

  // Ensure conversation exists
  const { data: conv } = await supabase.from("conversations").select("id").eq("workspace_id", workspaceId).eq("contact_id", contactId).limit(1).maybeSingle();
  let conversationId = conv?.id;
  if (!conversationId) {
    const convRes = await supabase.from("conversations").insert({ workspace_id: workspaceId, contact_id: contactId }).select().single();
    conversationId = convRes.data?.id;
  }

  // Insert message
  const message = {
    workspace_id: workspaceId,
    conversation_id: conversationId,
    body: payload.body,
    direction: "inbound",
    external_id: payload.external_id
  };

  const { data: msg, error } = await supabase.from("messages").insert(message).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ data: msg }, { status: 201 });
}
