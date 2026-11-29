import type { GlobalConfig } from "payload";
import { anyone, isAdmin, isLoggedIn } from "./access";
import { toneField } from "./fields";
import { revalidateGlobal } from "./hooks";

const common = { hooks: { afterChange: [revalidateGlobal] } };

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Contact details & links",
  admin: { group: "Settings", description: "Phone numbers, address, email and social links used across the whole site." },
  access: { read: anyone, update: isAdmin },
  ...common,
  fields: [
    {
      type: "row",
      fields: [
        { name: "whatsapp", type: "text", label: "WhatsApp number", admin: { description: "Digits only with country code, e.g. 2348056902889", width: "50%" } },
        { name: "hours", type: "text", label: "Opening hours", admin: { width: "50%" } },
      ],
    },
    { name: "phones", type: "array", label: "Phone numbers", labels: { singular: "Phone", plural: "Phones" }, fields: [{ name: "number", type: "text", required: true }] },
    {
      type: "group",
      name: "emails",
      label: "Email",
      fields: [
        {
          type: "row",
          fields: [
            { name: "general", type: "email", label: "Main email", admin: { width: "50%" } },
            { name: "alt", type: "email", label: "Other email", admin: { width: "50%" } },
          ],
        },
        { name: "notify", type: "email", label: "Send contact-form alerts to", admin: { description: "Leave empty to use the main email." } },
      ],
    },
    {
      type: "group",
      name: "address",
      fields: [
        {
          type: "row",
          fields: [
            { name: "line1", type: "text", label: "Address line 1", admin: { width: "50%" } },
            { name: "line2", type: "text", label: "Address line 2", admin: { width: "50%" } },
          ],
        },
        { name: "mapQuery", type: "text", label: "Google Maps search text", admin: { description: "What to search on Google Maps to find the office." } },
      ],
    },
    {
      type: "group",
      name: "social",
      label: "Social media links",
      fields: [
        { type: "row", fields: [{ name: "instagram", type: "text", admin: { width: "50%" } }, { name: "facebook", type: "text", admin: { width: "50%" } }] },
        { type: "row", fields: [{ name: "x", type: "text", label: "X (Twitter)", admin: { width: "33%" } }, { name: "linkedin", type: "text", label: "LinkedIn", admin: { width: "33%" } }, { name: "youtube", type: "text", label: "YouTube", admin: { width: "33%" } }] },
      ],
    },
    {
      type: "collapsible",
      label: "Safety",
      fields: [
        { name: "emergencyNumber", type: "text", defaultValue: "112", label: "Emergency number" },
        { name: "quickExitUrl", type: "text", label: "“Exit this page” goes to", admin: { description: "A neutral, fast-loading page, e.g. a weather or news site." } },
      ],
    },
  ],
};

export const Homepage: GlobalConfig = {
  slug: "homepage",
  label: "Homepage",
  admin: { group: "Pages" },
  access: { read: anyone, update: isLoggedIn },
  ...common,
  fields: [
    {
      name: "heroSlides",
      type: "array",
      label: "Top slideshow photos",
      labels: { singular: "Slide", plural: "Slides" },
      maxRows: 6,
      admin: {
        description: "3–5 landscape photos work best, at least 2400px wide. Keep the main subject on the right — the headline sits on the left.",
      },
      fields: [
        { name: "image", type: "upload", relationTo: "media", filterOptions: { mimeType: { contains: "image" } } },
        { name: "caption", type: "text", required: true },
        toneField,
      ],
    },
    {
      name: "approachImage",
      type: "upload",
      relationTo: "media",
      label: "“Our approach” photo",
      filterOptions: { mimeType: { contains: "image" } },
      admin: { description: "Shown beside “Barriers are connected. So is our response.” An upright (portrait) photo works best." },
    },
    {
      name: "stats",
      type: "array",
      label: "Impact numbers",
      maxRows: 4,
      admin: { description: "Optional. Only add real, confirmed figures — the section is hidden while this is empty." },
      fields: [
        {
          type: "row",
          fields: [
            { name: "value", type: "number", required: true, admin: { width: "25%" } },
            { name: "suffix", type: "text", admin: { width: "15%", description: "e.g. +" } },
            { name: "label", type: "text", required: true, admin: { width: "35%" } },
            { name: "note", type: "text", admin: { width: "25%", description: "Small text, e.g. “Since 2015”" } },
          ],
        },
      ],
    },
  ],
};

export const About: GlobalConfig = {
  slug: "about",
  label: "About page",
  admin: { group: "Pages" },
  access: { read: anyone, update: isLoggedIn },
  ...common,
  fields: [
    { name: "lead", type: "textarea", label: "Opening paragraph (large text)" },
    { name: "story", type: "richText", label: "Our story" },
    { name: "image", type: "upload", relationTo: "media", label: "Story photo", filterOptions: { mimeType: { contains: "image" } } },
    {
      type: "row",
      fields: [
        { name: "mission", type: "textarea", admin: { width: "33%" } },
        { name: "vision", type: "textarea", admin: { width: "33%" } },
        { name: "focus", type: "textarea", admin: { width: "33%" } },
      ],
    },
    { name: "values", type: "array", fields: [{ name: "title", type: "text", required: true }, { name: "text", type: "textarea", required: true }] },
    { name: "milestones", type: "array", fields: [{ name: "year", type: "text", required: true }, { name: "text", type: "textarea", required: true }] },
  ],
};

export const Donate: GlobalConfig = {
  slug: "donate",
  label: "Get involved page",
  admin: { group: "Pages", description: "Donation details and the volunteer photo on the Get involved page." },
  access: { read: anyone, update: isAdmin },
  ...common,
  fields: [
    {
      type: "group",
      name: "bank",
      label: "Bank transfer details",
      fields: [
        {
          type: "row",
          fields: [
            { name: "accountName", type: "text", admin: { width: "40%" } },
            { name: "bankName", type: "text", admin: { width: "30%" } },
            { name: "accountNumber", type: "text", admin: { width: "30%" } },
          ],
        },
      ],
    },
    {
      name: "volunteerImage",
      type: "upload",
      relationTo: "media",
      label: "Volunteer section photo",
      filterOptions: { mimeType: { contains: "image" } },
    },
    { name: "onlineUrl", type: "text", label: "Online giving link (optional)", admin: { description: "e.g. a Paystack or Flutterwave payment page." } },
    {
      name: "gifts",
      type: "array",
      label: "Example gift amounts",
      maxRows: 4,
      admin: { description: "Optional. Hidden while empty." },
      fields: [
        { type: "row", fields: [{ name: "amount", type: "text", required: true, admin: { width: "25%" } }, { name: "text", type: "text", required: true, label: "What it provides", admin: { width: "75%" } }] },
      ],
    },
  ],
};
