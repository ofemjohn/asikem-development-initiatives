import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Photo } from "@/components/Photo";
import { FacebookIcon, WhatsAppIcon } from "@/components/icons";
import { RichText } from "@/components/RichText";
import { VideoPlayer } from "@/components/VideoPlayer";
import { getPost, getPosts } from "@/lib/cms";
import { formatDate, site } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return { title: "News" };
  return {
    title: p.title,
    description: p.excerpt,
    openGraph: { title: p.title, description: p.excerpt, type: "article", images: p.cover ? [p.cover.url] : undefined },
  };
}

export default async function PostPage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const more = (await getPosts()).filter((p) => p.slug !== slug).slice(0, 3);
  const url = `${site.url}/news/${post.slug}`;

  return (
    <>
      <article>
        <header className="bg-navy-800 pt-36 pb-40 text-white md:pt-44 md:pb-56">
          <div className="container-x max-w-4xl">
            <Link href="/news" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
              <ArrowLeft className="size-4" /> All news & stories
            </Link>
            <p className="eyebrow mt-8 text-gold-300">{post.category}</p>
            <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold md:text-6xl">{post.title}</h1>
            <div className="mt-6 flex flex-wrap gap-5 text-sm text-white/70">
              <span className="inline-flex items-center gap-2">
                <Calendar className="size-4" /> {formatDate(post.date)}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="size-4" /> {post.readMins} min read
              </span>
            </div>
          </div>
        </header>
        <div className="container-x -mt-28 max-w-5xl md:-mt-40">
          {post.hasVideo ? (
            <VideoPlayer url={post.videoUrl} file={post.videoFile} title={post.title} className="rounded-[2rem] shadow-lift" />
          ) : (
            <Photo image={post.cover} priority sizes="(min-width: 1024px) 1024px, 100vw" tone={post.tone} label={post.title} className="aspect-[16/9] rounded-[2rem] shadow-lift" />
          )}
        </div>
        <div className="container-x max-w-3xl py-16 md:py-20">
          <p className="font-display text-2xl leading-snug text-navy-900 md:text-[1.75rem]">{post.excerpt}</p>
          <RichText data={post.content} className="mt-8" />
          {post.photos.length ? (
            <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3">
              {post.photos.map((img, i) => (
                <a key={i} href={img.url} target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl">
                  <Photo image={img} sizes="(min-width: 768px) 260px, 50vw" className="aspect-square transition duration-500 group-hover:scale-105" />
                </a>
              ))}
            </div>
          ) : null}
          <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-line pt-8">
            <span className="text-sm font-semibold text-ink">Share this story</span>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + url)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25d366] px-4 text-sm font-semibold text-white"
            >
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1877f2] px-4 text-sm font-semibold text-white"
            >
              <FacebookIcon className="size-4" /> Facebook
            </a>
          </div>
        </div>
      </article>

      {more.length ? (
      <section className="bg-white py-20">
        <div className="container-x">
          <h2 className="text-3xl text-navy-900">More stories</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {more.map((p) => (
              <Link key={p.slug} href={`/news/${p.slug}`} className="group">
                <div className="overflow-hidden rounded-[var(--radius-card)]">
                  <Photo image={p.cover} sizes="(min-width: 768px) 33vw, 100vw" tone={p.tone} showTag={false} label={p.title} className="aspect-[4/3] transition duration-700 group-hover:scale-105" />
                </div>
                <p className="eyebrow mt-4 text-[0.7rem] text-leaf-600">{formatDate(p.date)}</p>
                <h3 className="mt-2 text-xl text-navy-900 group-hover:text-ocean-600">{p.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      ) : null}
    </>
  );
}
