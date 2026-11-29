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

    // Email alert (only if SMTP is configured). The alert does NOT include the message itself,
    // because inbox emails are less private than the password-protected admin.
    if (process.env.SMTP_HOST) {
      const settings = await getSettings();
      const adminUrl = `${process.env.NEXT_PUBLIC_SERVER_URL || ""}/admin/collections/messages`;
      await payload
        .sendEmail({
          to: settings.emails.notify,
          subject: `New website message${reason ? ` — ${reason}` : ""}`,
          html: `<p>A new message was sent through the website contact form by <strong>${esc(name)}</strong>.</p>
                 <p>Read it in the admin inbox: <a href="${adminUrl}">${adminUrl}</a></p>`,
        })
        .catch((e: unknown) => payload.logger.error({ err: e }, "Contact alert email failed"));
    }
    return { ok: true };
  } catch (e) {
    console.error("Contact form failed", e);
    return { ok: false, error: "Sorry, something went wrong. Please call or WhatsApp us instead." };
  }
}
