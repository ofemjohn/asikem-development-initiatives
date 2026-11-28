import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { posts } from "@/lib/data";
import { NewsGrid } from "./NewsGrid";

export const metadata: Metadata = { title: "News & stories" };

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News & stories"
        title="Updates, events and stories of change."
        intro="Follow our programmes, events and the people at the heart of our work."
      />
      <section className="py-20 md:py-28">
        <div className="container-x">
          <NewsGrid posts={posts} />
        </div>
      </section>
    </>
  );
}
