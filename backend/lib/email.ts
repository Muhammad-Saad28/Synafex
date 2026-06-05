import { Resend } from "resend";
import { env } from "./env";
import type { ContactRequest } from "./schemas";

const resend = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;

export async function sendContactEmails(payload: ContactRequest) {
  if (!resend || !env.CONTACT_ADMIN_EMAIL) {
    return { skipped: true };
  }

  const subject = `Synafex ${payload.topic} request from ${payload.company}`;
  const adminHtml = contactAdminTemplate(payload);
  const responderHtml = contactResponderTemplate(payload);

  await Promise.all([
    resend.emails.send({
      from: "Synafex <hello@synafex.app>",
      to: env.CONTACT_ADMIN_EMAIL,
      subject,
      html: adminHtml
    }),
    resend.emails.send({
      from: "Synafex <hello@synafex.app>",
      to: payload.email,
      subject: "We received your Synafex request",
      html: responderHtml
    })
  ]);

  return { skipped: false };
}

function contactAdminTemplate(payload: ContactRequest) {
  return `
    <h1>New Synafex contact request</h1>
    <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(payload.company)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(payload.phone ?? "")}</p>
    <p><strong>Topic:</strong> ${escapeHtml(payload.topic)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(payload.message)}</p>
  `;
}

function contactResponderTemplate(payload: ContactRequest) {
  return `
    <h1>Thanks for contacting Synafex</h1>
    <p>Hi ${escapeHtml(payload.name)},</p>
    <p>We received your ${escapeHtml(payload.topic)} request and will route it to the right teammate.</p>
    <p>Synafex team</p>
  `;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
