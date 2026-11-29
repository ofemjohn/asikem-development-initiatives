import Image from "next/image";
import clsx from "clsx";
import { Camera, Play } from "lucide-react";
import type { Img } from "@/lib/cms";
import type { Tone } from "@/lib/types";

/**
 * Shows an uploaded photo when there is one; otherwise an art-directed branded placeholder.
 * Same box, same radius either way, so layouts never jump.
 */
const gradients: Record<Tone, string> = {
  navy: "from-navy-800 via-ocean-600 to-navy-900",
  ocean: "from-ocean-600 via-ocean-500 to-navy-800",
  leaf: "from-leaf-600 via-leaf-500 to-navy-800",
  gold: "from-gold-500 via-gold-300 to-leaf-600",
};

export function Photo({
  image,
  tone = "navy",
  label,
  video = false,
  className,
  showTag = true,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  contain = false,
}: {
  image?: Img | null;
  tone?: Tone;
  label?: string;
  video?: boolean;
  className?: string;
  showTag?: boolean;
  sizes?: string;
  priority?: boolean;
  /** Show the whole photo (letterboxed) instead of cropping to fill. */
  contain?: boolean;
}) {
  const playBadge = video ? (
    <span className="absolute inset-0 grid place-items-center">
      <span className="grid size-16 place-items-center rounded-full bg-white/90 text-navy-800 shadow-lift transition-transform duration-300 group-hover:scale-110">
        <Play className="ml-1 size-6 fill-current" />
      </span>
    </span>
  ) : null;

  if (image) {
    return (
      <div className={clsx("relative overflow-hidden bg-paper-dark", className)}>
        <Image
          src={image.url}
          alt={image.alt || label || ""}
          fill
          sizes={sizes}
          priority={priority}
          className={contain ? "object-contain" : "object-cover"}
          style={image.focal ? { objectPosition: image.focal } : undefined}
        />
        {playBadge}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={label ? `${video ? "Video" : "Photo"}: ${label}` : "Photo placeholder"}
      className={clsx("relative isolate overflow-hidden bg-gradient-to-br", gradients[tone], className)}
    >
      <div className="absolute -top-1/4 -right-1/4 size-3/4 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute -bottom-1/3 -left-1/4 size-[90%] rounded-full border-[18px] border-white/10" />
      <div className="absolute bottom-[12%] left-[14%] size-1/3 rounded-full bg-gold-300/25 blur-xl" />
      <div className="grain absolute inset-0 opacity-80 mix-blend-overlay" />
      {playBadge}
      {showTag ? (
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/20 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-white/90 backdrop-blur">
          <Camera className="size-3" /> {video ? "Video" : "Photo"} placeholder
        </span>
      ) : null}
    </div>
  );
}
