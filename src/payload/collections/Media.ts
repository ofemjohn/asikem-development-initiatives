import path from "path";
import type { CollectionConfig } from "payload";
import { anyone, isLoggedIn } from "../access";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks";

/** Where uploaded files live. Kept OUTSIDE the app folder in production so redeploys never delete uploads. */
export const MEDIA_DIR = path.resolve(process.env.MEDIA_DIR || path.join(process.cwd(), "data", "media"));

/** Gallery albums — named after the client's own areas of work. */
export const ALBUMS = ["Advocacy", "Safe space", "Mentoring", "Empowerment", "Legal support", "Environment", "Events", "Other"];

const webp = { format: "webp" as const, options: { quality: 80 } };

/**
 * The one photo & video library. Everything uploaded here appears in the Gallery
 * (unless “Show in gallery” is unticked), and the same photos can be picked for the
 * homepage, About page and services. Many files can be added at once with Bulk upload.
 */
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Photo / video", plural: "Photos & videos" },
  admin: {
    group: "Photos & videos",
    useAsTitle: "alt",
    description:
      "Click “Bulk upload” to add many photos or videos at once. They appear in the website Gallery straight away. Photos are resized and compressed automatically.",
    defaultColumns: ["filename", "alt", "album", "showInGallery", "date"],
    listSearchableFields: ["alt", "filename"],
  },
  defaultSort: "-date",
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  upload: {
    staticDir: MEDIA_DIR,
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "video/mp4", "video/webm", "video/quicktime"],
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
      label: "Caption",
      maxLength: 160,
      admin: {
        description: "Optional. A few words shown under the photo and read aloud to blind visitors, e.g. “School outreach in Mabushi”. Never name survivors.",
      },
    },
    {
      name: "album",
      type: "select",
      options: ALBUMS.map((a) => ({ label: a, value: a })),
      admin: { position: "sidebar", description: "Groups photos on the Gallery page." },
    },
    {
      name: "date",
      type: "date",
      label: "Date taken",
      defaultValue: () => new Date().toISOString(),
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } },
    },
    {
      name: "showInGallery",
      type: "checkbox",
      label: "Show in gallery",
      defaultValue: true,
      admin: { position: "sidebar", description: "Untick for photos that should only appear elsewhere on the site." },
    },
  ],
};
