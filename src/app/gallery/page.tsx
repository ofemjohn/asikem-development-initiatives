import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { media } from "@/lib/data";
import { GalleryGrid } from "./GalleryGrid";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Photos & videos." intro="Moments from our outreach, programmes and events across Nigeria." />
      <section className="py-16 md:py-24">
        <div className="container-x">
          <GalleryGrid items={media} />
        </div>
      </section>
    </>
  );
}
