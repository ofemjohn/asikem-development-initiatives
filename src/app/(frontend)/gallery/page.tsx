import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { getGallery } from "@/lib/cms";
import { GalleryGrid } from "./GalleryGrid";

export const metadata: Metadata = { title: "Gallery" };

export default async function GalleryPage() {
  const media = await getGallery();
  return (
    <>
      <PageHero eyebrow="Gallery" title="Photos & videos." intro="Moments from our outreach, programmes and events across Nigeria." />
      <section className="py-16 md:py-24">
        <div className="container-x">
          {media.length ? (
            <GalleryGrid items={media} />
          ) : (
            <p className="text-lg text-ink-soft">Photos and videos will appear here soon.</p>
          )}
        </div>
      </section>
    </>
  );
}
