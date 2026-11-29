import { revalidateTag } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  FieldHook,
  GlobalAfterChangeHook,
} from "payload";

/** Every public page reads CMS data through caches tagged with this. */
export const CMS_TAG = "cms";

function refreshSite() {
  try {
    // expire: 0 → the very next visit gets fresh content (editors expect to see changes immediately)
    revalidateTag(CMS_TAG, { expire: 0 });
  } catch {
    // Not inside a Next.js request (e.g. the seed script) — nothing to refresh.
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc }) => {
  refreshSite();
  return doc;
};
export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  refreshSite();
  return doc;
};
export const revalidateGlobal: GlobalAfterChangeHook = ({ doc }) => {
  refreshSite();
  return doc;
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

/** Fills the slug from the title when left empty, and tidies a typed one. */
export const formatSlug =
  (from = "title"): FieldHook =>
  ({ value, data }) => {
    if (typeof value === "string" && value.trim()) return slugify(value);
    const source = data?.[from];
    return typeof source === "string" ? slugify(source) : value;
  };
