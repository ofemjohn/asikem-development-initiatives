import type { CollectionConfig } from "payload";
import { isLoggedIn, publishedOrLoggedIn } from "../access";
import { slugField, videoUrlField } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks";

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "News post", plural: "News & stories" },
  admin: {
    useAsTitle: "title",
    group: "Content",
    defaultColumns: ["title", "category", "publishedDate", "_status"],
    description: "News, stories, events and press releases. Save as a draft, then press Publish when ready.",
    preview: (doc) => (doc?.slug ? `/news/${doc.slug}` : null),
  },
  defaultSort: "-publishedDate",
  versions: { drafts: true, maxPerDoc: 25 },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "title", type: "text", required: true, maxLength: 140 },
    {
      name: "excerpt",
      type: "textarea",
      required: true,
      maxLength: 280,
      label: "Short summary",
      admin: { description: "One or two sentences shown on cards and when shared on WhatsApp/Facebook." },
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
      label: "Cover photo",
      filterOptions: { mimeType: { contains: "image" } },
    },
    { name: "content", type: "richText", label: "Story" },
    {
      type: "collapsible",
      label: "Video & extra photos",
      admin: { initCollapsed: false },
      fields: [
        videoUrlField(),
        {
          name: "videoFile",
          type: "upload",
          relationTo: "media",
          label: "…or upload a short video",
          filterOptions: { mimeType: { contains: "video" } },
          admin: { description: "MP4, ideally under 50 MB. For longer videos use a YouTube link above." },
        },
        {
          name: "photos",
          type: "upload",
          relationTo: "media",
          hasMany: true,
          label: "Photo gallery",
          filterOptions: { mimeType: { contains: "image" } },
        },
      ],
    },
    // Sidebar
    slugField(),
    {
      name: "category",
      type: "select",
      required: true,
      defaultValue: "News",
      options: [
        { label: "News", value: "News" },
        { label: "Story", value: "Story" },
        { label: "Event", value: "Event" },
        { label: "Press release", value: "Press" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "publishedDate",
      type: "date",
      required: true,
      label: "Date",
      defaultValue: () => new Date().toISOString(),
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } },
    },
    {
      name: "featured",
      type: "checkbox",
      label: "Feature on the homepage",
      admin: { position: "sidebar", description: "The newest featured post is shown largest on the homepage." },
    },
  ],
};
