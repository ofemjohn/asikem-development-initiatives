// Fixed organisation facts. Contact details below are only FALLBACKS —
// the live values are edited in the admin under Settings → Contact details & links.
export const site = {
  name: "Asikem Development Initiatives",
  shortName: "Asikem",
  tagline: "Rights, safety and opportunity for women, girls and young people.",
  founded: 2015,
  url: process.env.NEXT_PUBLIC_SERVER_URL || "https://asikemdev.org",
} as const;

/**
 * The red "Exit this page" button (and Esc-twice shortcut). Hidden for now at the client's request;
 * set to true to bring it back everywhere (button, first-visit tip and the Get help page note).
 */
export const SHOW_QUICK_EXIT = false;

export const siteDefaults = {
  phones: ["+234 805 690 2889", "+234 807 337 0849"],
  whatsapp: "2348056902889",
  emails: { general: "info@asikemdev.org", alt: "asikemdev@gmail.com" },
  address: {
    line1: "Suite 067, Trinity House",
    line2: "Mabushi, Abuja FCT",
    mapQuery: "3FM4+28V Trinity House, Mabushi, Ndawuse 900108, Federal Capital Territory",
  },
  hours: "Monday – Friday, 9:00am – 5:00pm",
  social: {
    instagram: "https://instagram.com/asikemdev",
    facebook: "https://facebook.com/search/top?q=Asikem%20Dev",
  } as { instagram?: string; facebook?: string; x?: string; linkedin?: string; youtube?: string },
  emergencyNumber: "112",
  // Where the Quick Exit button sends people. Neutral, fast-loading.
  quickExitUrl: "https://www.google.com/search?q=weather+abuja",
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/what-we-do", label: "What we do" },
  { href: "/gallery", label: "Gallery" },
  { href: "/get-involved", label: "Get involved" },
  { href: "/contact", label: "Contact" },
] as const;

export const telHref = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;
export const waHref = (number: string, msg = "Hello Asikem, I would like to talk to someone.") =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" });

/** Turns a YouTube/Vimeo/Facebook link into an embeddable player URL. */
export function videoEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    const h = u.hostname.replace(/^www\.|^m\./, "");
    if (h === "youtu.be") return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}`;
    if (h.endsWith("youtube.com")) {
      const id = u.searchParams.get("v") || u.pathname.match(/\/(?:shorts|embed|live)\/([^/?]+)/)?.[1];
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (h === "vimeo.com") {
      const id = u.pathname.split("/").filter(Boolean)[0];
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
    if (h.endsWith("facebook.com") || h === "fb.watch")
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`;
    return null;
  } catch {
    return null;
  }
}
