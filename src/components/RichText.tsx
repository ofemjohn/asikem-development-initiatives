import { RichText as LexicalRichText } from "@payloadcms/richtext-lexical/react";
import clsx from "clsx";
import type { RichText as RichTextData } from "@/lib/cms";

/** Renders text written in the admin editor, styled to match the site (see .rich in globals.css). */
export function RichText({ data, className }: { data: RichTextData; className?: string }) {
  if (!data?.root?.children?.length) return null;
  return <LexicalRichText data={data} className={clsx("rich", className)} disableContainer={false} />;
}
