import LegalPage from "@/components/pages/privacyPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Privacy Policy",
  "How SKEEDO handles information submitted through this website.",
);

export default function Page() {
  return <LegalPage />;
}
