import type { Metadata } from "next";

import { pageMetadata } from "@/config/site";
import { ServicesPage } from "@/views/ServicesPage/ServicesPage";

export const metadata: Metadata = pageMetadata(
  "Services",
  "Interior design services — project planning, interior work, retail design, visualization, and decoration.",
);

export default function Page() {
  return <ServicesPage />;
}
