"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUp } from "lucide-react";
import { useRef, useState } from "react";

const R = 25; // ring radius inside a 56×56 box

/**
 * Back-to-top button styled after the Asikem logo ring:
 * a woven (dashed) track with a green → gold → blue progress ring that fills as you read.
 * Sits above the WhatsApp button; the Exit button keeps the left side to itself.
 */
export function BackToTop() {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const [show, setShow] = useState(false);
  const [launch, setLaunch] = useState(0);
  const pct = useRef<HTMLSpanElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 600));
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (pct.current) pct.current.textContent = `${Math.round(v * 100)}%`;
  });

  const toTop = () => {
    setLaunch((n) => n + 1);
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // Keyboard and screen-reader users continue from the top of the page.
    document.querySelector<HTMLElement>('header a[href="/"]')?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="btt"
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
          className="fixed right-4 bottom-[5.25rem] z-50 md:right-6 md:bottom-[5.75rem]"
        >
          <button
            type="button"
            onClick={toTop}
            aria-label="Back to top"
            className="group relative grid size-14 place-items-center rounded-full focus-visible:outline-none"
          >
            {/* Slide-out label (pointer devices) */}
            <span
              aria-hidden
              className="pointer-events-none absolute right-[calc(100%+0.6rem)] hidden translate-x-2 items-center gap-2 rounded-full bg-navy-900 py-2 pr-3 pl-4 text-sm font-semibold whitespace-nowrap text-white opacity-0 shadow-lift transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:inline-flex"
            >
              Back to top
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs font-medium text-gold-300 tabular-nums">
                <span ref={pct}>0%</span> read
              </span>
            </span>

            {/* Woven track + progress ring */}
            <svg viewBox="0 0 56 56" className="absolute inset-0 size-14 -rotate-90" aria-hidden>
              <defs>
                <linearGradient id="btt-ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="var(--color-leaf-500)" />
                  <stop offset="0.55" stopColor="var(--color-gold-500)" />
                  <stop offset="1" stopColor="var(--color-ocean-500)" />
                </linearGradient>
              </defs>
              <circle cx="28" cy="28" r={R} fill="var(--color-paper)" />
              <circle cx="28" cy="28" r={R} fill="none" stroke="var(--color-navy-800)" strokeOpacity=".18" strokeWidth="3.5" strokeDasharray="2.5 2.5" />
              <motion.circle
                cx="28"
                cy="28"
                r={R}
                fill="none"
                stroke="url(#btt-ring)"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ pathLength: progress }}
              />
            </svg>

            {/* Disc */}
            <span className="absolute inset-[7px] rounded-full bg-navy-800 shadow-lift transition-colors duration-300 group-hover:bg-navy-900 group-focus-visible:ring-2 group-focus-visible:ring-gold-300 group-focus-visible:ring-offset-2" />

            {/* Arrow: bobs on hover, launches on click */}
            <span className="relative grid size-6 place-items-center overflow-hidden text-gold-300">
              <motion.span
                key={launch}
                initial={launch && !reduce ? { y: 22, opacity: 0 } : false}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}
                className="grid place-items-center motion-safe:group-hover:animate-[btt-bob_1s_ease-in-out_infinite]"
              >
                <ArrowUp className="size-5" strokeWidth={2.75} />
              </motion.span>
            </span>
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
