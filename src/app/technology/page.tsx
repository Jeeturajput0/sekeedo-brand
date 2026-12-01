import TechnologyPage from "@/components/pages/technologyPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Technology & Safety",
  "How SKEEDO safety footwear is constructed: toe protection, uppers, sole technology, materials and model-specific documentation.",
);

export default function Page() {
  return <TechnologyPage />;
}
