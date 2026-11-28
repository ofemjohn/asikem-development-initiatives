import {
  Brain,
  HandHeart,
  HeartHandshake,
  Landmark,
  Leaf,
  Megaphone,
  Scale,
  ShieldCheck,
  Sprout,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { Tone } from "@/lib/data";

export const serviceIcons: Record<string, LucideIcon> = {
  Brain,
  HandHeart,
  HeartHandshake,
  Landmark,
  Leaf,
  Megaphone,
  Scale,
  ShieldCheck,
  Sprout,
  TrendingUp,
};

export const toneClasses: Record<Tone, { chip: string; solid: string; soft: string; text: string }> = {
  navy: { chip: "bg-ocean-100 text-navy-800", solid: "bg-navy-800 text-white", soft: "bg-ocean-50", text: "text-navy-800" },
  ocean: { chip: "bg-ocean-100 text-ocean-600", solid: "bg-ocean-600 text-white", soft: "bg-ocean-50", text: "text-ocean-600" },
  leaf: { chip: "bg-leaf-100 text-leaf-700", solid: "bg-leaf-600 text-white", soft: "bg-leaf-50", text: "text-leaf-700" },
  gold: { chip: "bg-gold-100 text-gold-600", solid: "bg-gold-500 text-navy-900", soft: "bg-gold-100/50", text: "text-gold-600" },
};

// Brand icons (lucide no longer ships these)
type P = { className?: string };
export const InstagramIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
export const FacebookIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
  </svg>
);
export const WhatsAppIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.9c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.7-.3Z" />
  </svg>
);
