import type { CollectionConfig } from "payload";
import { anyone, isLoggedIn } from "../access";
import { orderField, slugField, toneField } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks";

export const SERVICE_ICONS = [
  { label: "Heart & handshake (safe space)", value: "HeartHandshake" },
  { label: "Hand & heart (support)", value: "HandHeart" },
  { label: "Brain (mental health)", value: "Brain" },
  { label: "Scales (legal)", value: "Scale" },
  { label: "Shield (protection)", value: "ShieldCheck" },
  { label: "Sprout (mentoring)", value: "Sprout" },
  { label: "Rising chart (livelihood)", value: "TrendingUp" },
  { label: "Megaphone (awareness)", value: "Megaphone" },
  { label: "Leaf (environment)", value: "Leaf" },
  { label: "Building (rule of law)", value: "Landmark" },
];

export const Services: CollectionConfig = {
  slug: "services",
  labels: { singular: "Service", plural: "Services" },
  admin: {
    useAsTitle: "title",
    group: "Content",
    defaultColumns: ["title", "pillar", "order"],
    description: "The services listed under “What we do”.",
  },
  defaultSort: "order",
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "short",
      type: "textarea",
      required: true,
      maxLength: 200,
      label: "One-line summary",
    },
    { name: "content", type: "richText", label: "Full description" },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      label: "Photo",
      filterOptions: { mimeType: { contains: "image" } },
    },
    slugField(),
    {
      name: "pillar",
      type: "select",
      required: true,
      defaultValue: "protect",
      options: [
        { label: "Protect", value: "protect" },
        { label: "Empower", value: "empower" },
        { label: "Advocate", value: "advocate" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "icon",
      type: "select",
      required: true,
      defaultValue: "HeartHandshake",
      options: SERVICE_ICONS,
      admin: { position: "sidebar" },
    },
    toneField,
    orderField,
  ],
};
