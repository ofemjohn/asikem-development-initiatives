// Real organisation details (from the client brief).
export const site = {
  name: "Asikem Development Initiatives",
  shortName: "Asikem",
  tagline: "Rights, safety and opportunity for women, girls and young people.",
  founded: 2015,
  address: {
    line1: "Suite 067, Trinity House",
    line2: "Mabushi, Abuja FCT",
    country: "Nigeria",
    mapQuery: "Trinity House, Mabushi, Abuja",
  },
  phones: ["+234 805 690 2889", "+234 807 337 0849"],
  whatsapp: "2348056902889",
  emails: { general: "info@asikemdev.org.ng", alt: "asikemdev@gmail.com" },
  hours: "Monday – Friday, 9:00am – 5:00pm",
  social: {
    instagram: "https://instagram.com/asikemdev",
    facebook: "https://facebook.com/search/top?q=Asikem%20Dev",
  },
  // Where the Quick Exit button sends people. Neutral, fast-loading.
  quickExitUrl: "https://www.google.com/search?q=weather+abuja",
} as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/what-we-do", label: "What we do" },
  { href: "/news", label: "News & stories" },
  { href: "/gallery", label: "Gallery" },
  { href: "/get-involved", label: "Get involved" },
  { href: "/contact", label: "Contact" },
] as const;

export const telHref = (p: string) => `tel:${p.replace(/\s/g, "")}`;
export const waHref = (msg = "Hello Asikem, I would like to talk to someone.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
