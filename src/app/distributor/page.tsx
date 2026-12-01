import DistributorPage from "@/components/pages/distributorPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Become a Distributor",
  "Partner with SKEEDO as a dealer or distributor of industrial safety footwear. See the benefits, the process and send a partnership enquiry.",
);

export default function Page() {
  return <DistributorPage />;
}
