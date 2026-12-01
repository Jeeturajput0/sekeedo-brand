import HomePage from "@/components/pages/HomePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "SKEEDO | Industrial Safety Footwear for Business",
  "SKEEDO industrial safety shoes and boots for factories, bulk buyers and distributors. Explore the range and request a bulk quotation.",
);

export default function Page() {
  return <HomePage />;
}
