"use client";

/**
 * Send an enquiry through EmailJS (browser side): one email to the Plivix
 * team (owner template) and a confirmation to the visitor (sender
 * template). Used by the contact form and the AI assistant.
 *
 * data: { name, email, company?, phone?, service?, budget?, message }
 */
const SERVICE = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_h5px9eg";
const TEMPLATE_OWNER = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_OWNER || "template_s7qxn9l";
const TEMPLATE_SENDER = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_SENDER || "template_4rnbj33";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "fnuDw7BBMoDaMZA6t";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function sendEnquiry(data) {
  const { default: emailjs } = await import("emailjs-com");
  const full = { name: "", email: "", company: "", phone: "", service: "", budget: "", message: "", ...data };
  await emailjs.send(SERVICE, TEMPLATE_OWNER, full, PUBLIC_KEY);
  // the visitor's confirmation is a nicety: a failure here must not fail the enquiry
  try {
    await emailjs.send(SERVICE, TEMPLATE_SENDER, { name: full.name, email: full.email, title: full.service }, PUBLIC_KEY);
  } catch {}
}
