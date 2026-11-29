import clsx from "clsx";
import type { FileRef } from "@/lib/cms";
import { videoEmbedUrl } from "@/lib/site";

/** Plays a YouTube/Facebook/Vimeo link or an uploaded MP4. Nothing loads until needed. */
export function VideoPlayer({
  url,
  file,
  title,
  className,
}: {
  url?: string | null;
  file?: FileRef | null;
  title: string;
  className?: string;
}) {
  const embed = url ? videoEmbedUrl(url) : null;
  if (embed) {
    return (
      <div className={clsx("relative aspect-video overflow-hidden bg-navy-950", className)}>
        <iframe
          src={embed}
          title={title}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
    );
  }
  if (file) {
    return (
      <video controls preload="none" playsInline className={clsx("aspect-video w-full bg-navy-950", className)} title={title}>
        <source src={file.url} type={file.mimeType} />
      </video>
    );
  }
  if (url) {
    // e.g. an Instagram link we cannot embed — link out instead.
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={clsx("grid aspect-video place-items-center bg-navy-900 font-semibold text-white underline", className)}>
        Watch the video
      </a>
    );
  }
  return null;
}
