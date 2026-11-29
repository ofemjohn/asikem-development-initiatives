import type { CollectionConfig } from "payload";
import { anyone, isLoggedIn } from "../access";
import { videoUrlField } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks";

export const ALBUMS = ["Advocacy", "Safe space", "Mentoring", "Empowerment", "Legal support", "Environment", "Events", "Other"];

export const Gallery: CollectionConfig = {
  slug: "gallery",
  labels: { singular: "Gallery item", plural: "Gallery" },
  admin: {
    useAsTitle: "caption",
    group: "Media",
    defaultColumns: ["caption", "type", "album", "date"],
    description: "Photos and videos shown on the Gallery page and the homepage strip.",
  },
  defaultSort: "-date",
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "caption", type: "text", required: true, maxLength: 120 },
    {
      name: "type",
      type: "radio",
      required: true,
      defaultValue: "photo",
      options: [
        { label: "Photo", value: "photo" },
        { label: "Video", value: "video" },
      ],
      admin: { layout: "horizontal" },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      label: "Photo (or video cover image)",
      filterOptions: { mimeType: { contains: "image" } },
      validate: (value: unknown, { siblingData }: { siblingData: { type?: string } }) =>
        siblingData?.type === "photo" && !value ? "Please upload a photo" : true,
    },
    videoUrlField((_, s) => s?.type === "video"),
    {
      name: "videoFile",
      type: "upload",
      relationTo: "media",
      label: "…or upload a short video",
      filterOptions: { mimeType: { contains: "video" } },
      admin: { condition: (_, s) => s?.type === "video", description: "MP4, ideally under 50 MB." },
    },
    {
      name: "album",
      type: "select",
      required: true,
      defaultValue: "Events",
      options: ALBUMS.map((a) => ({ label: a, value: a })),
      admin: { position: "sidebar" },
    },
    {
      name: "date",
      type: "date",
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } },
    },
    {
      name: "size",
      type: "select",
      defaultValue: "normal",
      label: "Tile size",
      options: [
        { label: "Normal", value: "normal" },
        { label: "Tall", value: "tall" },
        { label: "Wide", value: "wide" },
      ],
      admin: { position: "sidebar" },
    },
  ],
};
