"use client";

import clsx from "clsx";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Photo } from "@/components/Photo";
import type { Post } from "@/lib/cms";
import { formatDate } from "@/lib/site";

const cats = ["All", "News", "Story", "Event", "Press"] as const;

export function NewsGrid({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const list = cat === "All" ? posts : posts.filter((p) => p.category === cat);

  return (
    <>
      <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={clsx(
              "min-h-11 rounded-full px-5 text-sm font-semibold transition",
              cat === c ? "bg-navy-800 text-white" : "border border-line bg-white text-ink hover:border-navy-800",
            )}
          >
            {c === "Story" ? "Stories" : c}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
            >
              <Link href={`/news/${p.slug}`} className="group block">
                <div className="overflow-hidden rounded-[var(--radius-card)]">
                  <Photo image={p.cover} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" tone={p.tone} video={p.hasVideo} label={p.title} className="aspect-[4/3] transition duration-700 group-hover:scale-[1.04]" />
                </div>
                <p className="eyebrow mt-5 text-[0.7rem] text-leaf-600">
                  {p.category} · {formatDate(p.date)}
                </p>
                <h2 className="mt-2 text-2xl leading-snug text-navy-900 group-hover:text-ocean-600">{p.title}</h2>
                <p className="mt-2 leading-relaxed text-ink-soft">{p.excerpt}</p>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
