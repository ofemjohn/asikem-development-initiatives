import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className={clsx("group flex items-center gap-3", className)} aria-label="Asikem Development Initiatives — home">
      <Image
        src="/logo-emblem.png"
        alt=""
        width={256}
        height={240}
        priority
        className="h-11 w-auto transition-transform duration-500 group-hover:rotate-[8deg] md:h-12"
      />
      <span className="leading-none">
        <span
          className={clsx(
            "block font-sans text-[1.35rem] font-extrabold tracking-[0.06em]",
            light ? "text-white" : "text-navy-800",
          )}
        >
          ASIKEM
        </span>
        <span
          className={clsx(
            "mt-1 block text-[0.6rem] font-semibold tracking-[0.18em]",
            light ? "text-white/70" : "text-ink-soft",
          )}
        >
          DEVELOPMENT INITIATIVES
        </span>
      </span>
    </Link>
  );
}
