import type { Metadata } from "next";

import { pageMetadata } from "@/config/site";
import { PricingPage } from "@/views/PricingPage/PricingPage";

export const metadata: Metadata = pageMetadata(
  "Pricing & Plan",
  "Transparent pricing for interior design advice, complete interior projects, and furniture design.",
);

export default function Page() {
  return <PricingPage />;
}
