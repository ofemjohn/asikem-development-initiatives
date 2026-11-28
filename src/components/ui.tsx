import clsx from "clsx";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "ghost-light" | "white";

const variants: Record<Variant, string> = {
  primary: "bg-navy-800 text-white hover:bg-navy-900 shadow-soft",
  gold: "bg-gold-500 text-navy-900 hover:bg-gold-300 shadow-soft",
  outline: "border border-navy-800/20 text-navy-800 hover:border-navy-800 hover:bg-navy-800/5",
  "ghost-light": "border border-white/30 text-white hover:bg-white/10",
  white: "bg-white text-navy-800 hover:bg-paper shadow-soft",
};

export function Button({
  href,
  variant = "primary",
  arrow = false,
  className,
  children,
  ...rest
}: { href: string; variant?: Variant; arrow?: boolean; children: ReactNode } & Omit<ComponentProps<typeof Link>, "href">) {
  const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const cls = clsx(
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold transition-all duration-200 active:scale-[0.98]",
    variants[variant],
    className,
  );
  const inner = (
    <>
      {children}
      {arrow ? <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /> : null}
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={clsx(align === "center" && "mx-auto text-center", "max-w-2xl", className)}>
      {eyebrow ? (
        <p className={clsx("eyebrow mb-4 flex items-center gap-3", align === "center" && "justify-center", light ? "text-gold-300" : "text-leaf-600")}>
          <span className={clsx("h-px w-8", light ? "bg-gold-300" : "bg-leaf-500")} />
          {eyebrow}
        </p>
      ) : null}
      <h2 className={clsx("text-3xl leading-[1.1] font-extrabold md:text-[2.75rem]", light ? "text-white" : "text-navy-900")}>{title}</h2>
      {intro ? <p className={clsx("mt-5 text-lg leading-relaxed", light ? "text-white/75" : "text-ink-soft")}>{intro}</p> : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-800 pt-36 pb-20 text-white md:pt-44 md:pb-28">
      <div className="absolute -top-40 -right-40 size-[32rem] rounded-full bg-ocean-600/40 blur-3xl" />
      <div className="absolute -bottom-48 left-1/4 size-[28rem] rounded-full bg-leaf-600/25 blur-3xl" />
      <div className="grain absolute inset-0 opacity-60 mix-blend-overlay" />
      <div className="container-x relative">
        <p className="eyebrow mb-5 flex items-center gap-3 text-gold-300">
          <span className="h-px w-8 bg-gold-300" />
          {eyebrow}
        </p>
        <h1 className="max-w-4xl text-4xl leading-[1.05] font-extrabold md:text-6xl">{title}</h1>
        {intro ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">{intro}</p> : null}
        {children}
      </div>
      <div className="braid absolute inset-x-0 bottom-0 h-1.5 opacity-90" />
    </section>
  );
}
