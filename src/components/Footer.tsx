import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";
import { nav, site as org, telHref, waHref } from "@/lib/site";
import { getServices, getSettings } from "@/lib/cms";
import { XIcon, LinkedInIcon, YouTubeIcon } from "./icons";

export async function Footer() {
  const [site, services] = await Promise.all([getSettings(), getServices()]);
  const socials = [
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.social.x, label: "X (Twitter)", Icon: XIcon },
    { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
    { href: waHref(site.whatsapp), label: "WhatsApp", Icon: WhatsAppIcon },
  ].filter((x): x is { href: string; label: string; Icon: typeof InstagramIcon } => Boolean(x.href));
  return (
    <footer className="relative overflow-hidden bg-navy-950 pb-28 text-white/70 md:pb-12">
      <div className="braid h-1.5 opacity-90" />
      <div className="absolute -top-32 right-0 size-96 rounded-full bg-ocean-600/20 blur-3xl" />
      <div className="container-x relative grid gap-12 pt-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm leading-relaxed">
            A Nigerian non-governmental organisation advancing human rights, the rights of women, children and vulnerable groups,
            and youth empowerment since {org.founded}.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition hover:border-gold-500 hover:bg-gold-500 hover:text-navy-900"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <h3 className="eyebrow mb-5 font-sans text-gold-300">Explore</h3>
          <ul className="space-y-3">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/get-help" className="transition hover:text-white">
                Get help
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="eyebrow mb-5 font-sans text-gold-300">What we do</h3>
          <ul className="space-y-3">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/what-we-do/${s.slug}`} className="transition hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="eyebrow mb-5 font-sans text-gold-300">Visit or call</h3>
          <ul className="space-y-4 text-[0.95rem]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-300" />
              <span>
                {site.address.line1}
                <br />
                {site.address.line2}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold-300" />
              <span className="flex flex-col">
                {site.phones.map((p) => (
                  <a key={p} href={telHref(p)} className="hover:text-white">
                    {p}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold-300" />
              <a href={`mailto:${site.emails.general}`} className="break-all hover:text-white">
                {site.emails.general}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold-300" />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x relative mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm md:flex-row md:items-center md:justify-between">
        <p>© 2026 {org.name}. All rights reserved.</p>
        <p className="text-white/50">
          Emergency number:{" "}
          <a href={telHref(site.emergencyNumber)} className="font-semibold text-white/80 hover:text-white">
            {site.emergencyNumber}
          </a>
        </p>
      </div>
    </footer>
  );
}
