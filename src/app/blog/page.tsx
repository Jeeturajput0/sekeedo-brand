import { Suspense } from "react";

import BlogPage from "@/components/pages/BlogIndexPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Insights & Industry Blog",
  "Articles on industrial footwear safety, choosing safety footwear, workplace protection and footwear technology from SKEEDO.",
);

export default function Page() {
  return (
    <Suspense fallback={null}>
      <BlogPage />
    </Suspense>
  );
}
