/** Per-route head metadata. Share images are left to hosting unless a route has an absolute image URL. */
export function pageMeta(title: string, description: string, type: "website" | "article" = "website") {
  const full = `${title} | SKEEDO`;
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
