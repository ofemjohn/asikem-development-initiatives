"use client";

import clsx from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Photo } from "./Photo";
import type { Img } from "@/lib/cms";
import type { Tone } from "@/lib/types";

export type HeroSlide = {
  /** Uploaded in the admin (Pages → Homepage). Empty → branded placeholder. */
  image: Img | null;
  caption: string;
  tone: Tone;
};

const INTERVAL = 7000; // time each photo stays on screen
const FADE = 1.6; // seconds of cross-fade

/**
 * Full-bleed background slideshow: slow cross-fade + gentle zoom ("Ken Burns").
 * - Pause button (WCAG 2.2.2: moving content longer than 5s must be pausable)
 * - Auto-advances for everyone (client request); the slow zoom is off for reduced-motion users
 * - Only the first image is loaded with priority; the rest load lazily
 */
export function HeroSlideshow({ slides: given }: { slides: HeroSlide[] }) {
  const slides = given.length ? given : [{ image: null, caption: "Asikem Development Initiatives", tone: "navy" as Tone }];
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Auto-plays for everyone (client request); the slow zoom is skipped for reduced-motion users.
  const playing = !paused && slides.length > 1;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(t);
  }, [playing, index, slides.length]);

  const slide = slides[index];

  return (
    <>
      <div className="absolute inset-0 -z-20 overflow-hidden bg-navy-900" aria-hidden>
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: FADE, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.0 }}
              animate={{ scale: reduce ? 1.0 : 1.08 }}
              transition={{ duration: (INTERVAL + FADE * 1000) / 1000, ease: "linear" }}
            >
              <Photo image={slide.image} tone={slide.tone} showTag={false} sizes="100vw" priority={index === 0} className="size-full" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Legibility overlays: strong on the left behind the text, light on the right so photos show */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/70 to-navy-900/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/80 via-transparent to-navy-950/40" />

      {/* Caption + controls */}
      <div className="absolute right-0 bottom-8 left-0 z-10 md:bottom-10">
        <div className="container-x flex items-end justify-end">
          <div className="flex items-center gap-4 rounded-full bg-navy-950/50 py-2 pr-2 pl-5 ring-1 ring-white/10 backdrop-blur-md">
            <p className="hidden text-sm text-white/80 sm:block" aria-live="polite">
              {slide.image ? slide.caption : `${slide.caption} · photo placeholder`}
            </p>
            <div className="flex gap-1.5" role="group" aria-label="Choose photo">
              {slides.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show photo ${i + 1}: ${s.caption}`}
                  aria-current={i === index}
                  className="group grid h-8 place-items-center"
                >
                  <span className="relative block h-1 w-8 overflow-hidden rounded-full bg-white/25">
                    {i === index ? (
                      <motion.span
                        key={`${index}-${playing}`}
                        className="absolute inset-y-0 left-0 bg-gold-300"
                        initial={{ width: playing ? "0%" : "100%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: playing ? INTERVAL / 1000 : 0, ease: "linear" }}
                      />
                    ) : null}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className={clsx(
                "grid size-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20",
                slides.length < 2 && "hidden",
              )}
            >
              {paused ? <Play className="size-4 fill-current" /> : <Pause className="size-4 fill-current" />}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
