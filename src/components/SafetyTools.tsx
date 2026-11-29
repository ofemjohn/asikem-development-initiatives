"use client";

import { AnimatePresence, motion } from "motion/react";
import { LogOut, ShieldCheck, X } from "lucide-react";
import { useEffect, useState } from "react";
import { waHref } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

function exitNow(url: string) {
  // Hide content instantly, then replace this history entry so Back does not return here.
  document.body.style.visibility = "hidden";
  window.location.replace(url);
}

const SEEN_KEY = "ae-hint"; // sessionStorage: cleared when the tab closes, leaves no lasting trace

/**
 * Quick exit — a safety feature for survivors of abuse.
 * Follows GOV.UK "Exit a page quickly" + NSW Quick Exit patterns:
 * always visible, plain-language label, neutral destination, keyboard shortcut (Esc twice).
 * Made self-explanatory with: a one-time intro note per visit, and a hover/focus tooltip.
 */
export function QuickExit({ url }: { url: string }) {
  const [intro, setIntro] = useState(false);

  useEffect(() => {
    let last = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const now = Date.now();
      if (now - last < 600) exitNow(url);
      last = now;
    };
    window.addEventListener("keydown", onKey);

    // Show the explainer once per visit, shortly after the page settles.
    const t = setTimeout(() => {
      try {
        if (sessionStorage.getItem(SEEN_KEY)) return;
      } catch {}
      setIntro(true);
    }, 1500);

    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [url]);

  const dismiss = () => {
    setIntro(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 md:bottom-6 md:left-6">
      <AnimatePresence>
        {intro ? (
          <motion.div
            role="region"
            aria-label="About the Exit this page button"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-full left-0 mb-4 w-[min(20rem,calc(100vw-2rem))] origin-bottom-left rounded-2xl bg-white p-5 text-ink shadow-lift ring-1 ring-black/5"
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close"
              className="absolute top-2 right-2 grid size-9 place-items-center rounded-full text-ink-soft hover:bg-paper"
            >
              <X className="size-4" />
            </button>
            <p className="flex items-center gap-2 pr-6 font-sans text-base font-bold text-navy-900">
              <ShieldCheck className="size-5 shrink-0 text-[#b3261e]" /> Need to leave quickly?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Press the red <strong className="text-ink">Exit this page</strong> button at any time. It instantly hides this site
              and opens a weather page instead.
            </p>
            <p className="mt-2 hidden text-sm text-ink-soft md:block">
              On a computer, you can also press <Kbd>Esc</Kbd> twice.
            </p>
            <button
              type="button"
              onClick={dismiss}
              className="mt-4 inline-flex min-h-10 items-center rounded-full bg-navy-800 px-5 text-sm font-semibold text-white hover:bg-navy-900"
            >
              Got it
            </button>
            {/* pointer to the button */}
            <span className="absolute -bottom-2 left-10 size-4 rotate-45 bg-white" aria-hidden />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => exitNow(url)}
        aria-describedby="exit-help"
        className="group peer relative inline-flex min-h-12 items-center gap-2 rounded-full bg-[#b3261e] pr-5 pl-4 text-sm font-bold text-white shadow-lift ring-4 ring-white/70 transition hover:bg-[#8c1d17]"
      >
        {intro ? <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#b3261e]/40" aria-hidden /> : null}
        <LogOut className="size-4" />
        Exit this page
      </button>
      <span id="exit-help" className="sr-only">
        Leaves this site immediately and opens a weather page. Shortcut: press Escape twice.
      </span>

      {/* Hover / keyboard-focus tooltip (computers) */}
      {!intro ? (
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-full left-0 mb-3 hidden w-64 translate-y-1 rounded-xl bg-white px-4 py-3 text-xs leading-relaxed text-ink opacity-0 ring-1 ring-black/5 shadow-lift transition peer-hover:translate-y-0 peer-hover:opacity-100 peer-focus-visible:translate-y-0 peer-focus-visible:opacity-100 md:block"
        >
          Instantly leaves this site and opens a weather page. Shortcut: press <Kbd>Esc</Kbd> twice.
        </span>
      ) : null}
    </div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded border border-line bg-paper px-1.5 py-0.5 font-sans text-xs font-semibold text-ink">{children}</kbd>
  );
}

export function WhatsAppFab({ number }: { number: string }) {
  return (
    <a
      href={waHref(number)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-50 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lift ring-4 ring-white/70 transition hover:scale-105 md:right-6 md:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
