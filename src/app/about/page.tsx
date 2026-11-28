import type { Metadata } from "next";
import { Eye, Sprout, Target } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion";
import { HelpBand } from "@/components/HelpBand";
import { toneClasses } from "@/components/icons";
import { milestones, team } from "@/lib/data";

export const metadata: Metadata = { title: "About us" };

const values = [
  { title: "Dignity", text: "Everyone we serve is treated with respect, privacy and care." },
  { title: "Safety first", text: "Survivor-centred and trauma-informed in everything we do." },
  { title: "Participation", text: "Women and young people shape the programmes built for them." },
  { title: "Accountability", text: "We stand for the rule of law and transparent institutions." },
];

export default function AboutPage() {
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
            <Photo tone="gold" label="Asikem team at a community outreach" className="aspect-[4/5] rounded-[2rem] rounded-tl-[7rem]" />
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading eyebrow="Our story" title="Why Asikem exists." />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
                <p className="font-display text-2xl leading-snug text-navy-900">
                  Asikem Development Initiative is a Nigerian based non-governmental organisation established in 2015 with the aim of
                  advancing the human rights, rights of women, children and the vulnerable groups, youth empowerment, and creating
                  awareness around environmental and economic developments.
                </p>
                <p>
                  The Initiative also aims to advance the right to education, mentoring and coaching for girls, youths and
                  underserved populations, and advocates for safeguarding the rule of law and civic space.
                </p>
                <p>
                  Our approach recognises that barriers affecting women and young persons are often interconnected with societal
                  inhibition, and sometimes cultural. Interventions to promote the wellbeing of women and girls, young persons and
                  youths require a holistic approach — safe space, access to information, participation, a safe environment in
                  which they can live and thrive without inhibitions, legal support, and safeguarding from exploitation and abuse.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-28">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {[
            { icon: Target, title: "Mission", text: "To protect, empower and advocate for women, children, youth and vulnerable groups so they can live safely and with dignity.", tone: "navy" as const },
            { icon: Eye, title: "Vision", text: "A Nigeria where every woman and young person is safe, heard and free to reach their full potential.", tone: "leaf" as const },
            { icon: Sprout, title: "Focus", text: "Human rights, SGBV response, youth empowerment, environmental rights, and the rule of law.", tone: "gold" as const },
          ].map((c, i) => (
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
        <p className="container-x mt-6 text-sm text-ink-soft/70">Mission and vision wording is a draft — to be confirmed with the Asikem team.</p>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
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
        </div>
      </section>

      <section className="bg-white py-24 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Our people" title="The team behind Asikem." intro="Team names and photos will be added with the client." />
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {team.map((t, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <Photo tone={t.tone} showTag={false} label={t.name} className="aspect-[3/4] rounded-[var(--radius-card)]" />
                <h3 className="mt-4 text-lg text-navy-900">{t.name}</h3>
                <p className="text-sm text-ink-soft">{t.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-24 md:pt-32">
        <HelpBand />
      </div>
    </>
  );
}
