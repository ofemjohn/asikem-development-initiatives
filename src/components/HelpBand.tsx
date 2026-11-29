import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Reveal } from "./motion";
import { WhatsAppIcon } from "./icons";
import { telHref, waHref } from "@/lib/site";
import { getSettings } from "@/lib/cms";

export async function HelpBand() {
  const site = await getSettings();
  return (
    <section className="pb-24 md:pb-32">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-leaf-600 px-6 py-14 text-white md:px-16 md:py-20">
            <div className="absolute -top-24 -right-24 size-96 rounded-full bg-gold-500/30 blur-3xl" />
            <div className="grain absolute inset-0 opacity-50 mix-blend-overlay" />
            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <h2 className="text-4xl leading-tight font-extrabold md:text-5xl">You are not alone. We are here to listen.</h2>
                <p className="mt-5 max-w-lg text-lg text-white/85">
                  Talk to us in confidence — by phone, WhatsApp or in person at our Abuja office.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <a href={telHref(site.phones[0])} className="flex items-center gap-4 rounded-2xl bg-white p-5 text-navy-900 transition hover:-translate-y-0.5 hover:shadow-lift">
                  <Phone className="size-6 text-leaf-600" />
                  <span>
                    <span className="block text-xs text-ink-soft">Call us</span>
                    <span className="font-semibold">{site.phones[0]}</span>
                  </span>
                </a>
                <a href={waHref(site.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-white p-5 text-navy-900 transition hover:-translate-y-0.5 hover:shadow-lift">
                  <WhatsAppIcon className="size-6 text-[#25d366]" />
                  <span>
                    <span className="block text-xs text-ink-soft">WhatsApp</span>
                    <span className="font-semibold">Chat with us</span>
                  </span>
                </a>
                <Link href="/contact" className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/30 transition hover:bg-white/20 sm:col-span-2">
                  <MapPin className="size-6 text-gold-300" />
                  <span>
                    <span className="block text-xs text-white/70">Visit us</span>
                    <span className="font-semibold">
                      {site.address.line1}, {site.address.line2}
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
