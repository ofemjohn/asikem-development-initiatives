"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

const field =
  "mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3.5 text-ink outline-none transition placeholder:text-ink-soft/50 focus:border-navy-800 focus:bg-white focus:ring-4 focus:ring-ocean-100";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    await new Promise((r) => setTimeout(r, 900)); // mock — wire to API/email later
    setBusy(false);
    setSent(true);
  }

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center py-16 text-center">
          <CheckCircle2 className="size-14 text-leaf-500" />
          <h3 className="mt-6 text-3xl text-navy-900">Thank you — message received.</h3>
          <p className="mt-3 max-w-sm text-ink-soft">We reply within one working day. If you need help urgently, please call or WhatsApp us.</p>
          <button onClick={() => setSent(false)} className="mt-8 font-semibold text-navy-800 underline underline-offset-4">
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-semibold text-navy-900">
            Your name
            <input required name="name" autoComplete="name" className={field} placeholder="Full name or first name only" />
          </label>
          <label className="text-sm font-semibold text-navy-900">
            Phone or email
            <input required name="contact" className={field} placeholder="How should we reply?" />
          </label>
          <label className="text-sm font-semibold text-navy-900 sm:col-span-2">
            Reason for contacting us
            <select name="reason" className={field} defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              <option>I need support</option>
              <option>Volunteering</option>
              <option>Partnership</option>
              <option>Media & press</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="text-sm font-semibold text-navy-900 sm:col-span-2">
            Message
            <textarea required name="message" rows={5} className={field} placeholder="Tell us how we can help" />
          </label>
          <p className="text-xs text-ink-soft sm:col-span-2">Your details are kept confidential and used only to reply to you.</p>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-navy-800 px-8 font-semibold text-white shadow-soft transition hover:bg-navy-900 disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
          >
            {busy ? "Sending…" : "Send message"} <Send className="size-4" />
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
