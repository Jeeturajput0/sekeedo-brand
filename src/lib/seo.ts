import type { Metadata } from "next";

/** Per-route metadata. Share images are left to hosting (no og:image placeholders). */
export function pageMeta(
  title: string,
  description: string,
  type: "website" | "article" = "website",
): Metadata {
  const full = title.startsWith("SKEEDO") ? title : `${title} | SKEEDO`;
  return {
    title: full,
    description,
    openGraph: { title: full, description, type },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
