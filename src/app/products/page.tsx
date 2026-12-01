import { Suspense } from "react";

import ProductsPage from "@/components/pages/ProductsIndexPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Products",
  "Browse the SKEEDO catalogue of industrial safety shoes, boots and specialised footwear. Filter by category and request a bulk quotation.",
);

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ProductsPage />
    </Suspense>
  );
}
