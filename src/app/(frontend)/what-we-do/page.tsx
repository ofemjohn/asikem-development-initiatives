import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { HelpBand } from "@/components/HelpBand";
import { serviceIcons, toneClasses } from "@/components/icons";
import { getServices } from "@/lib/cms";
import { pillars } from "@/lib/types";

export const metadata: Metadata = { title: "What we do" };

export default async function WhatWeDoPage() {
  const services = await getServices();
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Protect. Empower. Advocate."
        intro="Our services are free, confidential and built around the needs of women, girls, young people and underserved communities."
      >
        <div className="mt-10 flex flex-wrap gap-2">
          {pillars.map((p) => (
            <a key={p.id} href={`#${p.id}`} className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-navy-900">
              {p.title}
            </a>
          ))}
        </div>
      </PageHero>

      {pillars.map((p, pi) => (
        <section key={p.id} id={p.id} className={`scroll-mt-24 py-24 md:py-28 ${pi % 2 ? "bg-white" : ""}`}>
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <p className={`font-display text-7xl ${toneClasses[p.tone].text} opacity-30`}>0{pi + 1}</p>
                <SectionHeading title={p.title} intro={p.text} />
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {services
                .filter((s) => s.pillar === p.id)
                .map((s, i) => {
                  const Icon = serviceIcons[s.icon] ?? serviceIcons.HeartHandshake;
                  return (
                    <Reveal key={s.slug} delay={i * 0.06}>
                      <Link
                        href={`/what-we-do/${s.slug}`}
                        className={`group relative flex h-full flex-col rounded-[var(--radius-card)] border border-line p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift ${pi % 2 ? "bg-paper" : "bg-white"}`}
                      >
                        <span className={`grid size-12 place-items-center rounded-2xl ${toneClasses[s.tone].chip}`}>
                          <Icon className="size-6" />
                        </span>
                        <h3 className="mt-8 text-2xl text-navy-900">{s.title}</h3>
                        <p className="mt-2 leading-relaxed text-ink-soft">{s.short}</p>
                        <ArrowUpRight className="absolute top-7 right-7 size-5 text-navy-800 opacity-30 transition group-hover:opacity-100" />
                      </Link>
                    </Reveal>
                  );
                })}
            </div>
          </div>
        </section>
      ))}

      <div className="pt-8">
        <HelpBand />
      </div>
    </>
  );
}
