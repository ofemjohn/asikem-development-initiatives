import type { CollectionConfig } from "payload";
import { isAdmin, isLoggedIn } from "../access";

/**
 * Contact-form submissions. These can contain sensitive information from survivors:
 * - nobody can create them through the public API (only the site's own form, server-side)
 * - only logged-in team members can read them
 * - only admins can delete
 */
export const Messages: CollectionConfig = {
  slug: "messages",
  labels: { singular: "Message", plural: "Inbox" },
  admin: {
    useAsTitle: "name",
    group: "Inbox",
    defaultColumns: ["name", "reason", "status", "createdAt"],
    description: "Messages sent through the website contact form. Treat them as confidential.",
  },
  defaultSort: "-createdAt",
  access: { read: isLoggedIn, create: () => false, update: isLoggedIn, delete: isAdmin },
  fields: [
    { name: "name", type: "text", required: true, admin: { readOnly: true } },
    { name: "contact", type: "text", required: true, label: "Phone or email", admin: { readOnly: true } },
    { name: "reason", type: "text", admin: { readOnly: true } },
    { name: "message", type: "textarea", required: true, admin: { readOnly: true } },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: [
        { label: "New", value: "new" },
        { label: "Replied", value: "replied" },
        { label: "Closed", value: "closed" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "notes", type: "textarea", label: "Internal notes", admin: { position: "sidebar" } },
  ],
};
