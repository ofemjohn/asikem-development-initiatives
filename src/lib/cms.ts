import "server-only";
import config from "@payload-config";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { CMS_TAG } from "@/payload/hooks";
import type { Media as MediaDoc, Post as PostDoc } from "@/payload-types";
import { siteDefaults } from "./site";

/**
 * All website reads go through here. Results are cached and the cache is cleared
 * automatically whenever an editor saves anything in the admin (see payload/hooks.ts).
 */
const cached = <A extends unknown[], R>(key: string, fn: (...args: A) => Promise<R>) =>
  unstable_cache(fn, [key], { tags: [CMS_TAG] });

const payload = () => getPayload({ config });

export type { Tone } from "./types";
import type { Tone } from "./types";
export type RichText = SerializedEditorState | null;
export type Img = { url: string; alt: string; width: number; height: number; focal?: string };
export type FileRef = { url: string; mimeType: string };

// ---------- helpers ----------
/** Payload returns absolute URLs when serverURL is set; the site serves media itself, so use the path. */
function rel(url: string) {
  if (!/^https?:\/\//.test(url)) return url;
  try {
    const u = new URL(url);
    return u.pathname.startsWith("/api/media/") ? u.pathname + u.search : url;
  } catch {
    return url;
  }
}

type Size = "thumbnail" | "card" | "hero";
export function toImg(m: number | MediaDoc | null | undefined, size?: Size): Img | null {
  if (!m || typeof m !== "object" || !m.url || !m.mimeType?.startsWith("image")) return null;
  const s = size ? m.sizes?.[size] : undefined;
  const useSize = s?.url && s.width && s.height;
  return {
    url: rel(useSize ? s.url! : m.url),
    alt: m.alt || "",
    width: (useSize ? s.width : m.width) || 1600,
    height: (useSize ? s.height : m.height) || 1000,
    focal: m.focalX != null && m.focalY != null ? `${m.focalX}% ${m.focalY}%` : undefined,
  };
}
function toFile(m: number | MediaDoc | null | undefined): FileRef | null {
  if (!m || typeof m !== "object" || !m.url || !m.mimeType) return null;
  return { url: rel(m.url), mimeType: m.mimeType };
}
const categoryTone: Record<string, Tone> = { News: "navy", Story: "leaf", Event: "gold", Press: "ocean" };

function wordCount(node: unknown): number {
  if (!node || typeof node !== "object") return 0;
  const n = node as { text?: string; children?: unknown[]; root?: unknown };
  let c = typeof n.text === "string" ? n.text.split(/\s+/).filter(Boolean).length : 0;
  if (n.root) c += wordCount(n.root);
  if (Array.isArray(n.children)) for (const ch of n.children) c += wordCount(ch);
  return c;
}

// ---------- settings ----------
export type Settings = {
  phones: string[];
  whatsapp: string;
  emails: { general: string; alt: string; notify: string };
  address: { line1: string; line2: string; mapQuery: string };
  hours: string;
  social: { instagram?: string; facebook?: string; x?: string; linkedin?: string; youtube?: string };
  emergencyNumber: string;
  quickExitUrl: string;
};

export const getSettings = cached("settings", async (): Promise<Settings> => {
  const d = siteDefaults;
  try {
    const s = await (await payload()).findGlobal({ slug: "site-settings", depth: 0 });
    const phones = (s.phones ?? []).map((p) => p.number).filter(Boolean);
    return {
      phones: phones.length ? phones : d.phones,
      whatsapp: s.whatsapp || d.whatsapp,
      emails: {
        general: s.emails?.general || d.emails.general,
        alt: s.emails?.alt || d.emails.alt,
        notify: s.emails?.notify || s.emails?.general || d.emails.general,
      },
      address: {
        line1: s.address?.line1 || d.address.line1,
        line2: s.address?.line2 || d.address.line2,
        mapQuery: s.address?.mapQuery || d.address.mapQuery,
      },
      hours: s.hours || d.hours,
      social: {
        instagram: s.social?.instagram || d.social.instagram,
        facebook: s.social?.facebook || d.social.facebook,
        x: s.social?.x || undefined,
        linkedin: s.social?.linkedin || undefined,
        youtube: s.social?.youtube || undefined,
      },
      emergencyNumber: s.emergencyNumber || d.emergencyNumber,
      quickExitUrl: s.quickExitUrl || d.quickExitUrl,
    };
  } catch {
    // Database not ready yet — the site still works with the built-in details.
    return { ...d, emails: { ...d.emails, notify: d.emails.general } };
  }
});

// ---------- homepage ----------
export const getHomepage = cached("homepage", async () => {
  const h = await (await payload()).findGlobal({ slug: "homepage", depth: 1 });
  return {
    heroSlides: (h.heroSlides ?? []).map((s) => ({
      image: toImg(s.image, "hero"),
      caption: s.caption,
      tone: (s.tone || "navy") as Tone,
    })),
    stats: (h.stats ?? []).map((s) => ({ value: s.value, suffix: s.suffix || "", label: s.label, note: s.note || "" })),
  };
});

// ---------- about ----------
export const getAbout = cached("about", async () => {
  const a = await (await payload()).findGlobal({ slug: "about", depth: 1 });
  return {
    lead: a.lead || "",
    story: (a.story ?? null) as RichText,
    image: toImg(a.image, "card"),
    mission: a.mission || "",
    vision: a.vision || "",
    focus: a.focus || "",
    values: (a.values ?? []).map((v) => ({ title: v.title, text: v.text })),
    milestones: (a.milestones ?? []).map((m) => ({ year: m.year, text: m.text })),
  };
});

// ---------- donate ----------
export const getDonate = cached("donate", async () => {
  const d = await (await payload()).findGlobal({ slug: "donate", depth: 0 });
  return {
    bank: { accountName: d.bank?.accountName || "", bankName: d.bank?.bankName || "", accountNumber: d.bank?.accountNumber || "" },
    onlineUrl: d.onlineUrl || "",
    gifts: (d.gifts ?? []).map((g) => ({ amount: g.amount, text: g.text })),
  };
});

// ---------- services ----------
export type Service = {
  slug: string;
  title: string;
  short: string;
  content: RichText;
  icon: string;
  tone: Tone;
  pillar: "protect" | "empower" | "advocate";
  image: Img | null;
};

export const getServices = cached("services", async (): Promise<Service[]> => {
  const { docs } = await (await payload()).find({ collection: "services", depth: 1, limit: 100, sort: "order" });
  return docs.map((s) => ({
    slug: s.slug || String(s.id),
    title: s.title,
    short: s.short,
    content: (s.content ?? null) as RichText,
    icon: s.icon,
    tone: (s.tone || "navy") as Tone,
    pillar: s.pillar,
    image: toImg(s.image, "card"),
  }));
});

// ---------- posts ----------
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "News" | "Story" | "Event" | "Press";
  date: string;
  readMins: number;
  tone: Tone;
  featured: boolean;
  cover: Img | null;
  content: RichText;
  videoUrl: string | null;
  videoFile: FileRef | null;
  photos: Img[];
  hasVideo: boolean;
};

function mapPost(p: PostDoc): Post {
  const videoFile = toFile(p.videoFile);
  return {
    slug: p.slug || String(p.id),
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    date: p.publishedDate,
    readMins: Math.max(1, Math.ceil((wordCount(p.content) + wordCount({ text: p.excerpt })) / 200)),
    tone: categoryTone[p.category] ?? "navy",
    featured: Boolean(p.featured),
    cover: toImg(p.coverImage, "card"),
    content: (p.content ?? null) as RichText,
    videoUrl: p.videoUrl || null,
    videoFile,
    photos: (p.photos ?? []).map((m) => toImg(m, "card")).filter((x): x is Img => Boolean(x)),
    hasVideo: Boolean(p.videoUrl || videoFile),
  };
}

export const getPosts = cached("posts", async (): Promise<Post[]> => {
  const { docs } = await (await payload()).find({
    collection: "posts",
    depth: 1,
    limit: 200,
    sort: "-publishedDate",
    where: { _status: { equals: "published" } },
  });
  return docs.map(mapPost);
});

export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}

// ---------- gallery ----------
export type GalleryItem = {
  id: string;
  type: "photo" | "video";
  caption: string;
  album: string;
  tone: Tone;
  span?: "tall" | "wide";
  image: Img | null;
  full: Img | null;
  videoUrl: string | null;
  videoFile: FileRef | null;
};

const albumTone: Record<string, Tone> = { Advocacy: "gold", "Safe space": "navy", Mentoring: "leaf", Empowerment: "gold", "Legal support": "ocean", Environment: "leaf" };

export const getGallery = cached("gallery", async (): Promise<GalleryItem[]> => {
  const { docs } = await (await payload()).find({ collection: "gallery", depth: 1, limit: 300, sort: "-date" });
  return docs.map((g) => ({
    id: String(g.id),
    type: g.type,
    caption: g.caption,
    album: g.album,
    tone: albumTone[g.album] ?? "navy",
    span: g.size === "tall" || g.size === "wide" ? g.size : undefined,
    image: toImg(g.image, "card"),
    full: toImg(g.image, "hero"),
    videoUrl: g.videoUrl || null,
    videoFile: toFile(g.videoFile),
  }));
});

// ---------- team ----------
export const getTeam = cached("team", async () => {
  const { docs } = await (await payload()).find({ collection: "team", depth: 1, limit: 50, sort: "order" });
  return docs.map((t) => ({ name: t.name, role: t.role, tone: (t.tone || "navy") as Tone, photo: toImg(t.photo, "card") }));
});
