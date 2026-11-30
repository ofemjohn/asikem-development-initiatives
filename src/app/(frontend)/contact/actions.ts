"use server";

import config from "@payload-config";
import { headers } from "next/headers";
import { getPayload } from "payload";
import { getSettings } from "@/lib/cms";

export type ContactState = { ok: boolean; error?: string };

// Simple per-visitor limit: 5 messages per 10 minutes (per server process).
const hits = new Map<string, number[]>();
function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > 5;
}

const clean = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendMessage(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: real people never fill this hidden field; bots usually do.
  if (clean(form.get("website"), 200)) return { ok: true };

  const name = clean(form.get("name"), 120);
  const contact = clean(form.get("contact"), 160);
  const reason = clean(form.get("reason"), 60);
  const message = clean(form.get("message"), 5000);
  if (!name || !contact || !message) return { ok: false, error: "Please fill in your name, how to reach you, and a message." };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return { ok: false, error: "Too many messages — please wait a few minutes, or call or WhatsApp us." };

  try {
    const payload = await getPayload({ config });
    await payload.create({ collection: "messages", data: { name, contact, reason, message, status: "new" }, overrideAccess: true });

    // Email the full message to the office inbox (only if email is configured), so staff can read
    // and answer it straight from their email. A copy always stays in the admin Inbox.
    if (process.env.SMTP_HOST) {
      const settings = await getSettings();
      const adminUrl = `${process.env.NEXT_PUBLIC_SERVER_URL || ""}/admin/collections/messages`;
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
      const digits = contact.replace(/[^\d+]/g, "");
      const isPhone = !isEmail && digits.replace("+", "").length >= 7;
      const intl = digits.replace(/^\+/, "").replace(/^0/, "234"); // Nigerian 080… → 23480… for WhatsApp
      const how = isEmail
        ? `<a href="mailto:${esc(contact)}">${esc(contact)}</a> — just press <strong>Reply</strong> to answer.`
        : isPhone
          ? `${esc(contact)} — <a href="tel:${esc(digits)}">Call</a> · <a href="https://wa.me/${esc(intl)}">WhatsApp</a>`
          : esc(contact);
      await payload
        .sendEmail({
          to: settings.emails.notify,
          ...(isEmail ? { replyTo: `${name.replace(/["<>]/g, "")} <${contact}>` } : {}),
          subject: `Website message from ${name}${reason ? ` — ${reason}` : ""}`,
          html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#1d2733">
                 <p style="margin:0 0 4px"><strong>From:</strong> ${esc(name)}</p>
                 <p style="margin:0 0 4px"><strong>Contact:</strong> ${how}</p>
                 ${reason ? `<p style="margin:0 0 4px"><strong>About:</strong> ${esc(reason)}</p>` : ""}
                 <div style="margin:16px 0;padding:14px 16px;background:#f7f5ef;border-left:4px solid #d7a141;white-space:pre-wrap">${esc(message)}</div>
                 <p style="margin:0;color:#667">Sent from the contact form on asikemdev.org. Also saved in the <a href="${adminUrl}">website inbox</a>.
                 Please treat this message as confidential.</p></div>`,
          text: `From: ${name}\nContact: ${contact}${reason ? `\nAbout: ${reason}` : ""}\n\n${message}\n\n— Sent from the contact form on asikemdev.org (also saved in the website inbox: ${adminUrl}). Please treat this message as confidential.`,
        })
        .catch((e: unknown) => payload.logger.error({ err: e }, "Contact alert email failed"));
    }
    return { ok: true };
  } catch (e) {
    console.error("Contact form failed", e);
    return { ok: false, error: "Sorry, something went wrong. Please call or WhatsApp us instead." };
  }
}
