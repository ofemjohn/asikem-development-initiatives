import type { Metadata } from "next";
import { Building2, Check, GraduationCap, HandCoins, Scale, Users } from "lucide-react";
import { Button, PageHero, SectionHeading } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion";
import { getDonate, getSettings } from "@/lib/cms";
import { waHref } from "@/lib/site";

export const metadata: Metadata = { title: "Get involved" };

export default async function GetInvolvedPage() {
  const [donate, site] = await Promise.all([getDonate(), getSettings()]);
  const { gifts, bank } = donate;
  const hasBank = Boolean(bank.accountNumber);
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="Your time, skills and support change lives."
        intro="Join us as a volunteer, partner with us on programmes, or give to keep our services free."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="#donate" variant="gold">Donate</Button>
          <Button href="#volunteer" variant="ghost-light">Volunteer</Button>
          <Button href="#partner" variant="ghost-light">Partner</Button>
        </div>
      </PageHero>

      {/* DONATE */}
      <section id="donate" className="scroll-mt-24 py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Donate" title="Keep our services free for those who need them." />
            <p className="mt-6 text-lg text-ink-soft">
              Every naira goes toward safe spaces, counselling, legal support and mentoring for women and young people.
            </p>
            {hasBank ? (
              <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-gold-500 bg-gold-100/40 p-6">
                <p className="eyebrow text-gold-600">Bank transfer</p>
                <dl className="mt-4 space-y-2 text-ink">
                  {[
                    ["Account name", bank.accountName],
                    ["Bank", bank.bankName],
                    ["Account no.", bank.accountNumber],
                  ]
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4">
                        <dt className="text-ink-soft">{k}</dt>
                        <dd className="font-semibold tabular-nums">{v}</dd>
                      </div>
                    ))}
                </dl>
              </div>
            ) : (
              <p className="mt-8 rounded-[var(--radius-card)] border border-dashed border-gold-500 bg-gold-100/40 p-6 text-ink">
                To give, please contact us on WhatsApp or by email and we will share our account details.
              </p>
            )}
            {donate.onlineUrl ? (
              <Button href={donate.onlineUrl} variant="gold" arrow className="mt-6">
                Give online
              </Button>
            ) : null}
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {gifts.map((g, i) => (
              <Reveal key={g.amount} delay={i * 0.06}>
                <div className={`h-full rounded-[var(--radius-card)] p-7 ${i === 1 ? "bg-navy-800 text-white" : "border border-line bg-white"}`}>
                  <HandCoins className={`size-7 ${i === 1 ? "text-gold-300" : "text-gold-500"}`} />
                  <p className={`mt-6 font-display text-4xl ${i === 1 ? "text-gold-300" : "text-navy-900"}`}>{g.amount}</p>
                  <p className={`mt-3 leading-relaxed ${i === 1 ? "text-white/80" : "text-ink-soft"}`}>{g.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VOLUNTEER */}
      <section id="volunteer" className="scroll-mt-24 bg-white py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <Photo tone="leaf" label="Volunteers at a community outreach" className="aspect-[5/4] rounded-[2rem] rounded-br-[7rem]" />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Volunteer" title="Lend your skills." intro="We welcome volunteers who share our commitment to dignity and safety." />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: GraduationCap, t: "Mentors & teachers" },
                { icon: Scale, t: "Lawyers & paralegals" },
                { icon: Users, t: "Counsellors & social workers" },
                { icon: Building2, t: "Outreach & events" },
              ].map(({ icon: Icon, t }) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl bg-paper p-4">
                  <Icon className="size-5 text-leaf-600" />
                  <span className="font-medium text-navy-900">{t}</span>
                </li>
              ))}
            </ul>
            <Button href={waHref(site.whatsapp, "Hello Asikem, I would like to volunteer.")} variant="primary" arrow className="mt-8">
              Register interest on WhatsApp
            </Button>
          </Reveal>
        </div>
      </section>

      {/* PARTNER */}
      <section id="partner" className="scroll-mt-24 py-24 md:py-32">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-navy-800 p-8 text-white md:p-16">
              <div className="absolute -right-20 -bottom-20 size-96 rounded-full bg-ocean-600/50 blur-3xl" />
              <div className="relative grid gap-10 lg:grid-cols-2">
                <SectionHeading light eyebrow="Partner with us" title="Work with us for greater impact." intro="We collaborate with NGOs, development agencies, schools, faith and community groups, and the private sector." />
                <ul className="space-y-4 self-center">
                  {["Co-design and fund programmes", "Refer clients to our services", "Host outreach in your school or community", "Sponsor livelihood start-up kits"].map((t) => (
                    <li key={t} className="flex gap-3 text-lg">
                      <Check className="mt-1 size-5 shrink-0 text-gold-300" /> {t}
                    </li>
                  ))}
                  <li className="pt-4">
                    <Button href={`mailto:${site.emails.general}?subject=Partnership enquiry`} variant="gold" arrow>
                      Start a conversation
                    </Button>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
