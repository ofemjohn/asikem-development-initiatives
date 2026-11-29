import type { Metadata } from "next";
import Link from "next/link";
import { EyeOff, LogOut, MapPin, MessageCircle, Phone, ShieldCheck, Siren } from "lucide-react";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/ui";
import { WhatsAppIcon, serviceIcons, toneClasses } from "@/components/icons";
import { getServices, getSettings } from "@/lib/cms";
import { telHref, waHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get help",
  description: "Free, confidential support for women, girls and young people in Abuja and across Nigeria.",
};

const steps = [
  { title: "Reach out", text: "Call, WhatsApp or walk in. You can stay anonymous if you prefer." },
  { title: "We listen", text: "A trained staff member listens without judgement and explains your options." },
  { title: "You decide", text: "Together we make a plan — counselling, legal support, safe space or referral. Nothing happens without your consent." },
  { title: "We stay with you", text: "We follow up and walk with you for as long as you need us." },
];

export default async function GetHelpPage() {
  const [services, site] = await Promise.all([getServices(), getSettings()]);
  const protect = services.filter((s) => s.pillar === "protect");
  return (
    <>
      <section className="relative overflow-hidden bg-leaf-700 pt-36 pb-20 text-white md:pt-44 md:pb-24">
        <div className="absolute -top-40 -right-40 size-[32rem] rounded-full bg-gold-500/25 blur-3xl" />
        <div className="grain absolute inset-0 opacity-50 mix-blend-overlay" />
        <div className="container-x relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-gold-300">
              <span className="h-px w-8 bg-gold-300" /> Get help
            </p>
            <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold md:text-6xl">You are not alone. Talking to us is free and confidential.</h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              If you, or someone you know, is experiencing violence, abuse or exploitation, we can help you understand your options
              and stay safe.
            </p>
          </div>
          <div className="grid content-start gap-3 lg:col-span-5">
            <a href={telHref(site.phones[0])} className="flex items-center gap-4 rounded-2xl bg-white p-5 text-navy-900 transition hover:-translate-y-0.5 hover:shadow-lift">
              <span className="grid size-12 place-items-center rounded-xl bg-leaf-100 text-leaf-700">
                <Phone className="size-6" />
              </span>
              <span>
                <span className="block text-xs text-ink-soft">Call · {site.hours}</span>
                <span className="text-lg font-semibold">{site.phones[0]}</span>
              </span>
            </a>
            <a href={waHref(site.whatsapp, "Hello, I need to talk to someone.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-white p-5 text-navy-900 transition hover:-translate-y-0.5 hover:shadow-lift">
              <span className="grid size-12 place-items-center rounded-xl bg-[#25d366]/15 text-[#128c4b]">
                <WhatsAppIcon className="size-6" />
              </span>
              <span>
                <span className="block text-xs text-ink-soft">WhatsApp — message any time</span>
                <span className="text-lg font-semibold">Chat privately</span>
              </span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl bg-[#b3261e] p-5">
              <span className="grid size-12 place-items-center rounded-xl bg-white/15">
                <Siren className="size-6" />
              </span>
              <span>
                <span className="block text-xs text-white/80">In immediate danger?</span>
                <a href={telHref(site.emergencyNumber)} className="text-lg font-semibold underline-offset-4 hover:underline">
                  Emergency number: {site.emergencyNumber}
                </a>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Online safety */}
      <section className="border-b border-line bg-gold-100/60 py-10">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-start">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-gold-600 shadow-soft">
            <EyeOff className="size-6" />
          </span>
          <div className="max-w-3xl">
            <h2 className="font-sans text-lg font-bold text-navy-900">Staying safe online</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">
              If someone may check your phone or computer, use a private or incognito window. Press the red{" "}
              <span className="inline-flex items-center gap-1 font-semibold text-[#b3261e]">
                <LogOut className="size-3.5" /> Exit this page
              </span>{" "}
              button, or press <kbd className="rounded border border-line bg-white px-1.5 text-sm">Esc</kbd> twice, to leave this site
              quickly. This does not delete your browsing history — remember to clear it afterwards.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="What happens when you contact us" title="Four simple steps. You stay in control." />
          </Reveal>
          <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="relative h-full rounded-[var(--radius-card)] border border-line bg-white p-7 shadow-soft">
                  <span className="grid size-10 place-items-center rounded-full bg-navy-800 font-display text-white">{i + 1}</span>
                  <h3 className="mt-6 text-2xl text-navy-900">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-24 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Support available" title="How we can help." />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {protect.map((s, i) => {
              const Icon = serviceIcons[s.icon] ?? serviceIcons.HeartHandshake;
              return (
                <Reveal key={s.slug} delay={i * 0.05}>
                  <Link href={`/what-we-do/${s.slug}`} className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-paper p-6 transition hover:-translate-y-1 hover:shadow-lift">
                    <Icon className={`size-7 ${toneClasses[s.tone].text}`} />
                    <h3 className="mt-6 text-xl text-navy-900 group-hover:text-ocean-600">{s.title}</h3>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Confidential", text: "What you share stays private unless you agree otherwise, or someone's life is at risk." },
            { icon: MessageCircle, title: "No judgement", text: "Whatever happened, it was not your fault. We will listen and believe you." },
            { icon: MapPin, title: "Walk-in welcome", text: `${site.address.line1}, ${site.address.line2}. ${site.hours}.` },
          ].map((c) => (
            <div key={c.title} className="flex gap-4">
              <c.icon className="mt-1 size-6 shrink-0 text-leaf-600" />
              <div>
                <h3 className="font-sans text-lg font-bold text-navy-900">{c.title}</h3>
                <p className="mt-1 text-ink-soft">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
