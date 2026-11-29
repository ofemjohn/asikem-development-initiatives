import type { Condition, Field, TextField } from "payload";
import { formatSlug } from "./hooks";

export const slugField = (from = "title"): Field => ({
  name: "slug",
  type: "text",
  index: true,
  unique: true,
  label: "Web address",
  admin: {
    position: "sidebar",
    description: "Filled in automatically from the title. Only change it if you need a different link.",
  },
  hooks: { beforeValidate: [formatSlug(from)] },
});

export const toneField: Field = {
  name: "tone",
  type: "select",
  label: "Accent colour",
  defaultValue: "navy",
  options: [
    { label: "Navy blue", value: "navy" },
    { label: "Ocean blue", value: "ocean" },
    { label: "Leaf green", value: "leaf" },
    { label: "Gold", value: "gold" },
  ],
  admin: {
    position: "sidebar",
    description: "Used for the card colour, and as a background when there is no photo.",
  },
};

export const orderField: Field = {
  name: "order",
  type: "number",
  label: "Display order",
  defaultValue: 0,
  admin: { position: "sidebar", description: "Lower numbers appear first." },
};

const VIDEO_HOSTS = /(youtube\.com|youtu\.be|facebook\.com|fb\.watch|vimeo\.com|instagram\.com)/i;

export const videoUrlField = (condition?: Condition): TextField => ({
  name: "videoUrl",
  type: "text",
  label: "Video link",
  admin: {
    condition,
    description:
      "Paste a YouTube, Facebook, Vimeo or Instagram video link. Recommended for videos: it plays smoothly and does not use the website's bandwidth.",
  },
  validate: (value: string | null | undefined) => {
    if (!value) return true;
    if (typeof value !== "string") return "Enter a link";
    try {
      const u = new URL(value);
      return VIDEO_HOSTS.test(u.hostname) || "Use a YouTube, Facebook, Vimeo or Instagram link";
    } catch {
      return "That does not look like a web link";
    }
  },
});
