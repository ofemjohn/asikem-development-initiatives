"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Photo } from "@/components/Photo";
import { VideoPlayer } from "@/components/VideoPlayer";
import type { GalleryItem } from "@/lib/cms";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const albums = ["All", ...Array.from(new Set(items.map((m) => m.album)))];
  const hasVideo = items.some((m) => m.type === "video");
  const hasPhoto = items.some((m) => m.type === "photo");
  const [album, setAlbum] = useState("All");
  const [type, setType] = useState<"all" | "photo" | "video">("all");
  const [open, setOpen] = useState<number | null>(null);

  const list = items.filter((m) => (album === "All" || m.album === album) && (type === "all" || m.type === type));

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)),
    [list.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  const current = open !== null ? list[open] : null;

  return (
    <>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {albums.length > 2 && albums.map((a) => (
            <button
              key={a}
              onClick={() => setAlbum(a)}
              aria-pressed={album === a}
              className={clsx(
                "min-h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition",
                album === a ? "bg-navy-800 text-white" : "border border-line bg-white text-ink hover:border-navy-800",
              )}
            >
              {a}
            </button>
          ))}
        </div>
        {hasVideo && hasPhoto ? (
        <div className="inline-flex self-start rounded-full border border-line bg-white p-1">
          {(["all", "photo", "video"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              aria-pressed={type === t}
              className={clsx(
                "min-h-9 rounded-full px-4 text-sm font-semibold capitalize transition",
                type === t ? "bg-gold-500 text-navy-900" : "text-ink-soft hover:text-ink",
              )}
            >
              {t === "all" ? "All" : t + "s"}
            </button>
          ))}
        </div>
        ) : null}
      </div>

      <motion.div layout className="mt-10 grid auto-rows-[14rem] grid-cols-2 gap-3 md:auto-rows-[18rem] md:grid-cols-3 md:gap-4">
        <AnimatePresence mode="popLayout">
          {list.map((m, i) => (
            <motion.button
              layout
              key={m.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(i)}
              className={clsx(
                "group relative overflow-hidden rounded-[var(--radius-card)] text-left",
                m.span === "tall" && "row-span-2",
                m.span === "wide" && "col-span-2",
              )}
            >
              <Photo image={m.image} sizes="(min-width: 768px) 33vw, 50vw" tone={m.tone} video={m.type === "video"} showTag={false} label={m.caption} className="size-full transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 pt-12 text-sm font-medium text-white opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
                {m.caption}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {current ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col bg-navy-950/95 backdrop-blur"
            onClick={() => setOpen(null)}
          >
            <div className="flex items-center justify-between p-4 text-white md:p-6">
              <p className="text-sm text-white/70">
                {open! + 1} / {list.length} · {current.album}
              </p>
              <button aria-label="Close" className="grid size-11 place-items-center rounded-full hover:bg-white/10">
                <X className="size-6" />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 md:px-20" onClick={(e) => e.stopPropagation()}>
              <motion.div key={current.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-5xl">
                {current.type === "video" && (current.videoUrl || current.videoFile) ? (
                  <VideoPlayer url={current.videoUrl} file={current.videoFile} title={current.caption} className="w-full rounded-2xl" />
                ) : (
                  <Photo image={current.full} contain sizes="(min-width: 1024px) 1024px, 100vw" tone={current.tone} label={current.caption} className="aspect-video w-full rounded-2xl bg-transparent" />
                )}
                <p className="mt-4 text-center font-display text-xl text-white">{current.caption}</p>
              </motion.div>
              <button aria-label="Previous" onClick={() => step(-1)} className="absolute left-2 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-6">
                <ChevronLeft className="size-6" />
              </button>
              <button aria-label="Next" onClick={() => step(1)} className="absolute right-2 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-6">
                <ChevronRight className="size-6" />
              </button>
            </div>
            <div className="h-20" />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
