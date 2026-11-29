import path from "path";
import type { CollectionConfig } from "payload";
import { anyone, isLoggedIn } from "../access";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks";

/** Where uploaded files live. Kept OUTSIDE the app folder in production so redeploys never delete uploads. */
export const MEDIA_DIR = path.resolve(process.env.MEDIA_DIR || path.join(process.cwd(), "data", "media"));

const webp = { format: "webp" as const, options: { quality: 80 } };

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Photo / file", plural: "Photo & file library" },
  admin: {
    group: "Media",
    description: "Every photo, video and document uploaded to the site. Photos are resized and compressed automatically.",
    defaultColumns: ["filename", "alt", "mimeType", "updatedAt"],
  },
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  upload: {
    staticDir: MEDIA_DIR,
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "video/mp4", "video/webm", "application/pdf"],
    // Shrink huge phone photos and convert to WebP — saves storage and the 100 GB/month bandwidth.
    resizeOptions: { width: 2400, height: 2400, fit: "inside", withoutEnlargement: true },
    formatOptions: webp,
    imageSizes: [
      { name: "thumbnail", width: 480, formatOptions: webp },
      { name: "card", width: 960, formatOptions: webp },
      { name: "hero", width: 1920, formatOptions: webp },
    ],
    adminThumbnail: "thumbnail",
    focalPoint: true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      label: "Describe the photo",
      admin: {
        description:
          "A short description for people using screen readers, e.g. “Girls at a mentoring session in Kubwa”. Do not name survivors.",
      },
    },
    { name: "caption", type: "text", label: "Caption (optional)" },
  ],
};
