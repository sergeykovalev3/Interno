import type { Metadata } from "next";

import { pageMetadata } from "@/config/site";
import { ProjectsPage } from "@/views/ProjectsPage/ProjectsPage";

export const metadata: Metadata = pageMetadata(
  "Our Projects",
  "Browse our interior design portfolio — bathrooms, bedrooms, kitchens, and living spaces.",
);

export default function Page() {
  return <ProjectsPage />;
}
