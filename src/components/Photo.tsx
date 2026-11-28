import clsx from "clsx";
import { Camera, Play } from "lucide-react";
import type { Tone } from "@/lib/data";

/**
 * Art-directed placeholder for photos and videos until real media arrives.
 * Swap for <Image src=... /> (or a CMS media field) — same box, same radius.
 */
const gradients: Record<Tone, string> = {
  navy: "from-navy-800 via-ocean-600 to-navy-900",
  ocean: "from-ocean-600 via-ocean-500 to-navy-800",
  leaf: "from-leaf-600 via-leaf-500 to-navy-800",
  gold: "from-gold-500 via-gold-300 to-leaf-600",
};

export function Photo({
  tone = "navy",
  label,
  video = false,
  className,
  showTag = true,
}: {
  tone?: Tone;
  label?: string;
  video?: boolean;
  className?: string;
  showTag?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label ? `${video ? "Video" : "Photo"}: ${label}` : "Photo placeholder"}
      className={clsx("relative isolate overflow-hidden bg-gradient-to-br", gradients[tone], className)}
    >
      {/* soft light + shapes evoking the logo (sun/star, leaf, open hand arc) */}
      <div className="absolute -top-1/4 -right-1/4 size-3/4 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute -bottom-1/3 -left-1/4 size-[90%] rounded-full border-[18px] border-white/10" />
      <div className="absolute bottom-[12%] left-[14%] size-1/3 rounded-full bg-gold-300/25 blur-xl" />
      <div className="grain absolute inset-0 opacity-80 mix-blend-overlay" />
      {video ? (
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid size-16 place-items-center rounded-full bg-white/90 text-navy-800 shadow-lift transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 size-6 fill-current" />
          </span>
        </span>
      ) : null}
      {showTag ? (
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/20 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-white/90 backdrop-blur">
          <Camera className="size-3" /> {video ? "Video" : "Photo"} placeholder
        </span>
      ) : null}
    </div>
  );
}
