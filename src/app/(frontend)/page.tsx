import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, HandCoins, Handshake, Lock, Quote, Users } from "lucide-react";
import { Button, SectionHeading } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { Counter, Reveal } from "@/components/motion";
import { serviceIcons, toneClasses } from "@/components/icons";
import { HelpBand } from "@/components/HelpBand";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { getGallery, getHomepage, getPosts, getServices, getSettings } from "@/lib/cms";
import type { HeroSlide } from "@/components/HeroSlideshow";
import { pillars } from "@/lib/types";
import { formatDate, site } from "@/lib/site";

export default async function Home() {
  const [home, posts, services, media, settings] = await Promise.all([getHomepage(), getPosts(), getServices(), getGallery(), getSettings()]);
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);
  const { stats } = home;
  return (
    <>
      <Hero slides={home.heroSlides} hours={settings.hours} />
      <Marquee items={services.map((s) => s.title)} />

      {/* WHO WE ARE */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who we are"
              title={
                <>
                  A holistic response to <em className="text-leaf-600 not-italic">interconnected</em> barriers.
                </>
              }
            />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Since {site.founded}, Asikem has worked to advance human rights, the rights of women, children and vulnerable groups,
              youth empowerment, and awareness of environmental and economic development.
            </p>
            <Button href="/about" variant="outline" arrow className="mt-8">
              Our story
            </Button>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {pillars.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1}>
                <div className="group h-full rounded-[var(--radius-card)] border border-line bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className={`eyebrow inline-block rounded-full px-3 py-1 ${toneClasses[p.tone].chip}`}>0{i + 1}</span>
                  <h3 className="mt-6 text-3xl text-navy-900">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="What we do"
                title="Support that meets people where they are."
                intro="Services across protection, empowerment and advocacy — free and confidential for those who need them."
              />
            </Reveal>
            <Button href="/what-we-do" variant="outline" arrow className="self-start md:self-auto">
              All services
            </Button>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => {
              const Icon = serviceIcons[s.icon] ?? serviceIcons.HeartHandshake;
              const big = i === 0 || i === 7;
              return (
                <Reveal key={s.slug} delay={(i % 4) * 0.06} className={big ? "sm:col-span-2" : ""}>
                  <Link
                    href={`/what-we-do/${s.slug}`}
                    className={`group relative flex h-full flex-col sm:min-h-60 overflow-hidden rounded-[var(--radius-card)] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift ${
                      big ? toneClasses[s.tone].solid : "border border-line bg-paper"
                    }`}
                  >
                    <span
                      className={`grid size-12 place-items-center rounded-2xl ${big ? "bg-white/15" : toneClasses[s.tone].chip}`}
                    >
                      <Icon className="size-6" />
                    </span>
                    <h3 className={`mt-auto pt-6 text-2xl sm:pt-10 ${big ? "" : "text-navy-900"}`}>{s.title}</h3>
                    <p className={`mt-2 leading-relaxed ${big ? "max-w-md opacity-85" : "text-ink-soft"}`}>{s.short}</p>
                    <ArrowUpRight className="absolute top-7 right-7 size-5 opacity-40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <Photo tone="leaf" label="Women's safe space session" className="aspect-[4/5] rounded-[2rem]" />
            <div className="absolute -right-4 -bottom-8 max-w-xs rounded-2xl bg-white p-6 shadow-lift md:-right-10">
              <Quote className="size-7 text-gold-500" />
              <p className="mt-3 font-display text-lg leading-snug text-navy-900">
                Women and young people deserve an environment where they can live and thrive without inhibitions.
              </p>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Our approach"
                title="Barriers are connected. So is our response."
                intro="The challenges facing women and young people are often societal and cultural. We address them together, not one at a time."
              />
            </Reveal>
            <ol className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {[
                "Safe spaces",
                "Access to information",
                "Participation & voice",
                "A safe environment",
                "Legal support",
                "Safeguarding from exploitation & abuse",
              ].map((t, i) => (
                <Reveal key={t} delay={i * 0.05}>
                  <li className="flex items-baseline gap-4 border-b border-line py-4">
                    <span className="font-display text-sm text-gold-600 tabular-nums">0{i + 1}</span>
                    <span className="font-medium text-navy-900">{t}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      {stats.length ? (
      <section className="relative overflow-hidden bg-navy-800 py-24 text-white md:py-28">
        <div className="absolute -top-40 left-1/3 size-[30rem] rounded-full bg-ocean-600/40 blur-3xl" />
        <div className="grain absolute inset-0 opacity-60 mix-blend-overlay" />
        <div className="container-x relative">
          <Reveal>
            <SectionHeading light eyebrow="Our impact" title="A decade of showing up for communities." align="center" />
          </Reveal>
          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-white/10 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="bg-navy-800">
                <div className="p-6 md:p-10">
                  <dd className="font-display text-4xl text-gold-300 md:text-6xl">
                    <Counter to={s.value} suffix={s.suffix} />
                  </dd>
                  <dt className="mt-3 text-sm font-medium text-white/80 md:text-base">{s.label}</dt>
                  <p className="mt-1 text-xs text-white/40">{s.note}</p>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
      ) : null}

      {/* STORIES */}
      {featured ? (
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading eyebrow="News & stories" title="From the field." />
            </Reveal>
            <Button href="/news" variant="outline" arrow className="self-start md:self-auto">
              All news
            </Button>
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <Link href={`/news/${featured.slug}`} className="group block">
                <div className="overflow-hidden rounded-[2rem]">
                  <Photo
                    image={featured.cover}
                    tone={featured.tone}
                    video={featured.hasVideo}
                    label={featured.title}
                    className="aspect-[16/10] transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="eyebrow mt-6 text-leaf-600">
                  {featured.category} · {formatDate(featured.date)}
                </p>
                <h3 className="mt-3 text-3xl leading-tight text-navy-900 group-hover:text-ocean-600 md:text-4xl">{featured.title}</h3>
                <p className="mt-3 max-w-xl text-lg text-ink-soft">{featured.excerpt}</p>
              </Link>
            </Reveal>
            <div className="flex flex-col gap-6 lg:col-span-5">
              {rest.slice(0, 3).map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08}>
                  <Link href={`/news/${p.slug}`} className="group grid grid-cols-[7.5rem_1fr] items-center gap-5 md:grid-cols-[9rem_1fr]">
                    <div className="overflow-hidden rounded-2xl">
                      <Photo image={p.cover} sizes="160px" tone={p.tone} showTag={false} label={p.title} className="aspect-square transition duration-500 group-hover:scale-105" />
                    </div>
                    <div>
                      <p className="eyebrow text-[0.65rem] text-leaf-600">
                        {p.category} · {formatDate(p.date)}
                      </p>
                      <h3 className="mt-2 text-lg leading-snug text-navy-900 group-hover:text-ocean-600 md:text-xl">{p.title}</h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      ) : null}

      {/* GALLERY TEASER */}
      {media.length ? (
      <section className="overflow-hidden bg-white py-24 md:py-28">
        <div className="container-x flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading eyebrow="Gallery" title="Moments that matter." intro="Photos and videos from our programmes and events." />
          </Reveal>
          <Button href="/gallery" variant="outline" arrow className="self-start md:self-auto">
            View gallery
          </Button>
        </div>
        <div className="mt-14 flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...media.slice(0, 10), ...media.slice(0, 10)].map((m, i) => (
            <Link key={i} href="/gallery" className="group w-64 shrink-0 md:w-80" tabIndex={i >= Math.min(media.length, 10) ? -1 : undefined}>
              <div className="overflow-hidden rounded-2xl">
                <Photo image={m.image} sizes="320px" tone={m.tone} video={m.type === "video"} showTag={false} label={m.caption} className="aspect-[4/5]" />
              </div>
              <p className="mt-3 text-sm font-medium text-ink-soft">{m.caption}</p>
            </Link>
          ))}
        </div>
      </section>
      ) : null}

      {/* GET INVOLVED */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Get involved"
              title="Stand with women and young people in Nigeria."
              intro="Give your time, your skills or your support. Every contribution helps someone feel safe and supported."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { icon: Users, title: "Volunteer", text: "Mentors, counsellors, lawyers and outreach volunteers.", href: "/get-involved#volunteer", tone: "leaf" as const },
              { icon: Handshake, title: "Partner with us", text: "Organisations, schools and agencies working toward the same goals.", href: "/get-involved#partner", tone: "navy" as const },
              { icon: HandCoins, title: "Donate", text: "Fund safe spaces, legal support and mentoring programmes.", href: "/get-involved#donate", tone: "gold" as const },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <Link
                  href={c.href}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-8 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className={`grid size-14 place-items-center rounded-2xl ${toneClasses[c.tone].chip}`}>
                    <c.icon className="size-7" />
                  </span>
                  <h3 className="mt-8 text-2xl text-navy-900">{c.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{c.text}</p>
                  <span className="mt-8 inline-flex items-center gap-2 font-semibold text-navy-800">
                    Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HelpBand />
    </>
  );
}

function Hero({ slides, hours }: { slides: HeroSlide[]; hours: string }) {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <HeroSlideshow slides={slides} />

      <div className="container-x flex min-h-[100svh] items-center pt-32 pb-32 lg:pt-36">
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-gold-300">
              <span className="h-px w-8 bg-gold-300" /> Abuja, Nigeria · Since {site.founded}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 text-[2.75rem] leading-[1.02] font-extrabold drop-shadow-[0_2px_24px_rgb(6_31_51/0.5)] sm:text-6xl xl:text-7xl">
              Every woman, girl and young person deserves to be{" "}
              <span className="text-gold-300 underline decoration-leaf-500 decoration-[0.07em] underline-offset-[0.14em]">safe</span>
              , heard and free to thrive.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
              We protect, empower and advocate for women, children, youth and vulnerable groups through safe spaces, legal support,
              mentoring and livelihoods.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/get-help" variant="gold" arrow>
                Get confidential help
              </Button>
              <Button href="/what-we-do" variant="ghost-light">
                Explore our work
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/70">
              <span className="inline-flex items-center gap-2">
                <Lock className="size-4 text-gold-300" /> Free · Confidential · You decide what happens next
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="size-4 text-gold-300" /> {hours}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="braid absolute inset-x-0 bottom-0 h-1.5" />
    </section>
  );
}

function Marquee({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="overflow-hidden border-b border-line bg-paper-dark py-5" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 font-display text-xl text-navy-800/70 md:text-2xl">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t}
            <span className="text-gold-500">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
