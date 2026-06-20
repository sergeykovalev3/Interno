import type { Metadata } from "next";

import { pageMetadata } from "@/config/site";
import { AboutPage } from "@/views/AboutPage/AboutPage";

export const metadata: Metadata = pageMetadata(
  "About",
  "Learn about Interno — our approach to interior design, the team, and how we work with clients.",
);

export default function Page() {
  return <AboutPage />;
}
