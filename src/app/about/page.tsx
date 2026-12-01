import AboutPage from "@/components/pages/aboutPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About Us",
  "SKEEDO is an industrial safety footwear brand for businesses, bulk buyers and distributors. Read our story, mission and approach to quality.",
);

export default function Page() {
  return <AboutPage />;
}
