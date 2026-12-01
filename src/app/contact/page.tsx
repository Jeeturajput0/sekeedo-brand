import { Suspense } from "react";

import ContactPage from "@/components/pages/contactPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Contact Us",
  "Contact SKEEDO for bulk quotations, distributor partnerships, product catalogues and general business enquiries.",
);

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ContactPage />
    </Suspense>
  );
}
