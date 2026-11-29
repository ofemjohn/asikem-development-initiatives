import type { CollectionConfig } from "payload";
import { anyone, isLoggedIn } from "../access";
import { videoUrlField } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks";
import { ALBUMS } from "./Media";

/** YouTube / Facebook videos shown in the Gallery — they cost the website no bandwidth. */
export const Videos: CollectionConfig = {
  slug: "videos",
  labels: { singular: "Video link", plural: "Video links" },
  admin: {
    group: "Photos & videos",
    useAsTitle: "caption",
    defaultColumns: ["caption", "videoUrl", "album", "date"],
    description: "Add a YouTube or Facebook video to the Gallery by pasting its link. Best for longer videos.",
  },
  defaultSort: "-date",
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "caption", type: "text", required: true, maxLength: 120 },
    { ...videoUrlField(), required: true },
    {
      name: "thumbnail",
      type: "upload",
      relationTo: "media",
      label: "Cover photo (optional)",
      filterOptions: { mimeType: { contains: "image" } },
    },
    {
      name: "album",
      type: "select",
      options: ALBUMS.map((a) => ({ label: a, value: a })),
      admin: { position: "sidebar" },
    },
    {
      name: "date",
      type: "date",
      defaultValue: () => new Date().toISOString(),
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } },
    },
  ],
};
