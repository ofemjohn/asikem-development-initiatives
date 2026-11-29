import type { CollectionConfig } from "payload";
import { anyone, isLoggedIn } from "../access";
import { orderField, toneField } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks";

export const Team: CollectionConfig = {
  slug: "team",
  labels: { singular: "Team member", plural: "Team members" },
  admin: { useAsTitle: "name", group: "Content", defaultColumns: ["name", "role", "order"], description: "Shown on the About page." },
  defaultSort: "order",
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "role", type: "text", required: true, label: "Job title" },
    { name: "photo", type: "upload", relationTo: "media", filterOptions: { mimeType: { contains: "image" } } },
    toneField,
    orderField,
  ],
};
