import type { Metadata } from "next";
import { Building2, Check, GraduationCap, HandCoins, Scale, Users } from "lucide-react";
import { Button, PageHero, SectionHeading } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion";
import { site, waHref } from "@/lib/site";

export const metadata: Metadata = { title: "Get involved" };

const gifts = [
  { amount: "₦10,000", text: "Provides transport and refreshments for a survivor's counselling visit." },
  { amount: "₦25,000", text: "Funds a month of mentoring materials for a girls' circle." },
  { amount: "₦50,000", text: "Contributes to legal filing costs for a survivor's case." },
  { amount: "₦150,000", text: "Helps provide a start-up kit for a woman in our livelihood programme." },
];

export default function GetInvolvedPage() {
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
            <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-gold-500 bg-gold-100/40 p-6">
              <p className="eyebrow text-gold-600">Bank transfer</p>
              <dl className="mt-4 space-y-2 text-ink">
                <div className="flex justify-between gap-4"><dt className="text-ink-soft">Account name</dt><dd className="font-semibold">{site.name}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-ink-soft">Bank</dt><dd className="font-semibold">To be confirmed</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-ink-soft">Account no.</dt><dd className="font-semibold tabular-nums">0000000000</dd></div>
              </dl>
              <p className="mt-4 text-xs text-ink-soft">Placeholder details — online card payments (Paystack/Flutterwave) can be added later.</p>
            </div>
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
            <p className="text-sm text-ink-soft sm:col-span-2">Example gift amounts — to be confirmed with the Asikem team.</p>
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
            <Button href={waHref("Hello Asikem, I would like to volunteer.")} variant="primary" arrow className="mt-8">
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
