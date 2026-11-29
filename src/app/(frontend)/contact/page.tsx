import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { getSettings } from "@/lib/cms";
import { telHref, waHref } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const site = await getSettings();
  return (
    <>
      <PageHero eyebrow="Contact" title="We’d love to hear from you." intro="Visit our office in Mabushi, call, WhatsApp or send us a message." />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="grid gap-3">
              {[
                { icon: MapPin, label: "Office", lines: [site.address.line1, site.address.line2] },
                { icon: Phone, label: "Phone", lines: site.phones, href: (l: string) => telHref(l) },
                { icon: Mail, label: "Email", lines: [site.emails.general, site.emails.alt].filter(Boolean), href: (l: string) => `mailto:${l}` },
                { icon: Clock, label: "Opening hours", lines: [site.hours] },
              ].map((c) => (
                <div key={c.label} className="flex gap-5 rounded-[var(--radius-card)] border border-line bg-white p-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ocean-100 text-navy-800">
                    <c.icon className="size-5" />
                  </span>
                  <div>
                    <p className="eyebrow text-[0.65rem] text-ink-soft">{c.label}</p>
                    {c.lines.map((l) =>
                      c.href ? (
                        <a key={l} href={c.href(l)} className="block font-semibold break-all text-navy-900 hover:text-ocean-600">
                          {l}
                        </a>
                      ) : (
                        <p key={l} className="font-semibold text-navy-900">
                          {l}
                        </p>
                      ),
                    )}
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-2 pt-2">
                <a href={waHref(site.whatsapp)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25d366] px-5 text-sm font-semibold text-white">
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
                {site.social.instagram ? (
                  <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-navy-900">
                    <InstagramIcon className="size-4" /> Instagram
                  </a>
                ) : null}
                {site.social.facebook ? (
                  <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-navy-900">
                    <FacebookIcon className="size-4" /> Facebook
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[2rem] border border-line bg-white p-6 shadow-soft md:p-10">
              <h2 className="text-3xl text-navy-900">Send us a message</h2>
              <p className="mt-2 mb-8 text-ink-soft">We will get back to you as soon as we can.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <div className="overflow-hidden rounded-[2rem] border border-line shadow-soft">
            <iframe
              title="Map to Asikem Development Initiatives, Trinity House, Mabushi, Abuja"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&output=embed`}
              className="h-[24rem] w-full md:h-[28rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 font-semibold text-white transition hover:bg-ocean-600"
          >
            Get directions
          </a>
        </div>
      </section>
    </>
  );
}
