import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { getPosts } from "@/lib/cms";
import { NewsGrid } from "./NewsGrid";

export const metadata: Metadata = { title: "News & stories" };

export default async function NewsPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHero
        eyebrow="News & stories"
        title="Updates, events and stories of change."
        intro="Follow our programmes, events and the people at the heart of our work."
      />
      <section className="py-20 md:py-28">
        <div className="container-x">
          {posts.length ? (
            <NewsGrid posts={posts} />
          ) : (
            <p className="text-lg text-ink-soft">News and stories will appear here soon.</p>
          )}
        </div>
      </section>
    </>
  );
}
