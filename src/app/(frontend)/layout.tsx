import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuickExit, WhatsAppFab } from "@/components/SafetyTools";
import { BackToTop } from "@/components/BackToTop";
import { getSettings } from "@/lib/cms";
import { site as org, SHOW_QUICK_EXIT } from "@/lib/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(org.url),
  title: {
    default: "Asikem Development Initiatives — Rights, safety and opportunity",
    template: "%s · Asikem Development Initiatives",
  },
  description:
    "Abuja-based NGO advancing human rights, the rights of women, children and vulnerable groups, youth empowerment and the rule of law since 2015.",
  icons: { icon: "/logo-emblem.png" },
  openGraph: { siteName: "Asikem Development Initiatives", locale: "en_NG", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0b3a5b" };

// Pages render on request from cached CMS data, so changes appear the moment they are saved
// and the build never needs the live database.
export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="en-NG" className={`${bricolage.variable} ${figtree.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-gold-500 px-4 py-2 font-semibold text-navy-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header phone={settings.phones[0]} hours={settings.hours} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        {SHOW_QUICK_EXIT ? <QuickExit url={settings.quickExitUrl} /> : null}
        <BackToTop />
        <WhatsAppFab number={settings.whatsapp} />
      </body>
    </html>
  );
}
