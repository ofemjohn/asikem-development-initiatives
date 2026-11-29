import type { Metadata } from "next";
import { Eye, Sprout, Target } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion";
import { HelpBand } from "@/components/HelpBand";
import { toneClasses } from "@/components/icons";
import { RichText } from "@/components/RichText";
import { getAbout, getTeam } from "@/lib/cms";

export const metadata: Metadata = { title: "About us" };

export default async function AboutPage() {
  const [about, team] = await Promise.all([getAbout(), getTeam()]);
  const { values, milestones } = about;
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Advancing rights and opportunity since 2015."
        intro="Asikem Development Initiative is a Nigerian non-governmental organisation working for human rights, the rights of women, children and vulnerable groups, and youth empowerment."
      />

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <Photo image={about.image} tone="gold" label="Asikem Development Initiatives" className="aspect-[4/5] rounded-[2rem] rounded-tl-[7rem]" />
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading eyebrow="Our story" title="Why Asikem exists." />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
                {about.lead ? <p className="font-display text-2xl leading-snug text-navy-900">{about.lead}</p> : null}
                <RichText data={about.story} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {about.mission || about.vision || about.focus ? (
      <section className="bg-white py-24 md:py-28">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {[
            { icon: Target, title: "Mission", text: about.mission, tone: "navy" as const },
            { icon: Eye, title: "Vision", text: about.vision, tone: "leaf" as const },
            { icon: Sprout, title: "Focus", text: about.focus, tone: "gold" as const },
          ].filter((c) => c.text).map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="h-full rounded-[var(--radius-card)] border border-line bg-paper p-8">
                <span className={`grid size-12 place-items-center rounded-2xl ${toneClasses[c.tone].chip}`}>
                  <c.icon className="size-6" />
                </span>
                <h3 className="mt-6 text-2xl text-navy-900">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      ) : null}

      {values.length || milestones.length ? (
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          {values.length ? (
          <Reveal>
            <SectionHeading eyebrow="Our values" title="What guides our work." />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {values.map((v) => (
                <div key={v.title} className="border-t-2 border-gold-500 pt-5">
                  <h3 className="text-xl text-navy-900">{v.title}</h3>
                  <p className="mt-2 text-ink-soft">{v.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
          ) : null}
          {milestones.length ? (
          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Our journey" title="Milestones." />
            <ol className="relative mt-10 space-y-8 border-l-2 border-line pl-8">
              {milestones.map((m) => (
                <li key={m.year} className="relative">
                  <span className="absolute top-1.5 -left-[2.6rem] size-4 rounded-full border-4 border-paper bg-leaf-500" />
                  <p className="font-display text-2xl text-gold-600">{m.year}</p>
                  <p className="mt-1 text-ink-soft">{m.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          ) : null}
        </div>
      </section>
      ) : null}

      {team.length ? (
      <section className="bg-white py-24 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Our people" title="The team behind Asikem." />
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {team.map((t, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <Photo image={t.photo} sizes="(min-width: 1024px) 25vw, 50vw" tone={t.tone} showTag={false} label={t.name} className="aspect-[3/4] rounded-[var(--radius-card)]" />
                <h3 className="mt-4 text-lg text-navy-900">{t.name}</h3>
                <p className="text-sm text-ink-soft">{t.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      ) : null}

      <div className="pt-24 md:pt-32">
        <HelpBand />
      </div>
    </>
  );
}
