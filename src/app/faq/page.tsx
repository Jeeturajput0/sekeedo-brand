import { Suspense } from "react";

import FaqPage from "@/components/pages/faqPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "FAQ",
  "Answers to common questions about SKEEDO safety footwear, bulk quotations, distributor partnerships and product documentation.",
);

export default function Page() {
  return (
    <Suspense fallback={null}>
      <FaqPage />
    </Suspense>
  );
}
