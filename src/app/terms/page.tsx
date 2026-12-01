import LegalPage from "@/components/pages/termsPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Terms & Conditions",
  "The terms that apply to use of the SKEEDO website.",
);

export default function Page() {
  return <LegalPage />;
}
