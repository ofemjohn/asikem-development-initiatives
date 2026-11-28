import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion";
import { HelpBand } from "@/components/HelpBand";
import { serviceIcons, toneClasses } from "@/components/icons";
import { services } from "@/lib/data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/what-we-do/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s?.title ?? "Service", description: s?.short };
}

export default async function ServicePage({ params }: PageProps<"/what-we-do/[slug]">) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const Icon = serviceIcons[service.icon];
  const related = services.filter((s) => s.pillar === service.pillar && s.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-800 pt-36 pb-16 text-white md:pt-44">
        <div className="absolute -top-40 -right-40 size-[32rem] rounded-full bg-ocean-600/40 blur-3xl" />
        <div className="container-x relative">
          <Link href="/what-we-do" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="size-4" /> All services
          </Link>
          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white/10 text-gold-300 ring-1 ring-white/20">
              <Icon className="size-8" />
            </span>
            <h1 className="text-4xl font-extrabold md:text-6xl">{service.title}</h1>
          </div>
          <p className="mt-6 max-w-2xl text-lg text-white/75 md:text-xl">{service.short}</p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Photo tone={service.tone} label={service.title} className="aspect-[16/10] rounded-[2rem]" />
            <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink-soft">
              {service.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <aside className="rounded-[var(--radius-card)] border border-line bg-white p-8 shadow-soft lg:sticky lg:top-32">
              <h2 className="text-2xl text-navy-900">How to access this service</h2>
              <ul className="mt-6 space-y-4">
                {["Free of charge", "Confidential — you decide what is shared", "Walk in, call or WhatsApp us", "Referrals welcome from schools and partners"].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${toneClasses.leaf.chip}`}>
                      <Check className="size-3.5" />
                    </span>
                    <span className="text-ink">{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <Button href="/get-help" variant="primary" arrow>
                  Get help now
                </Button>
                <Button href="/contact" variant="outline">
                  Contact us
                </Button>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {related.length ? (
        <section className="bg-white py-20">
          <div className="container-x">
            <h2 className="text-3xl text-navy-900">Related services</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((r) => {
                const RIcon = serviceIcons[r.icon];
                return (
                  <Link key={r.slug} href={`/what-we-do/${r.slug}`} className="group rounded-[var(--radius-card)] border border-line bg-paper p-6 transition hover:-translate-y-1 hover:shadow-lift">
                    <RIcon className={`size-6 ${toneClasses[r.tone].text}`} />
                    <h3 className="mt-4 text-xl text-navy-900 group-hover:text-ocean-600">{r.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{r.short}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <div className="pt-24">
        <HelpBand />
      </div>
    </>
  );
}
