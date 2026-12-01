import IndustriesPage from "@/components/pages/industriesPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Industries",
  "Safety footwear needs by industry: manufacturing, construction, logistics, pharmaceuticals, oil and gas, mining, electrical and chemical.",
);

export default function Page() {
  return <IndustriesPage />;
}
