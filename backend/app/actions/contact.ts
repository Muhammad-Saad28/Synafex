"use server";

import { sendContactEmails } from "@/lib/email";
import { contactRequestSchema } from "@/lib/schemas";

export async function submitContactAction(formData: FormData) {
  const parsed = contactRequestSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company"),
    phone: formData.get("phone"),
    topic: formData.get("topic"),
    message: formData.get("message")
  });

  if (!parsed.success) {
    return { ok: false, issues: parsed.error.flatten() };
  }

  await sendContactEmails(parsed.data);
  return { ok: true };
}
