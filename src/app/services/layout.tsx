import type { Metadata } from "next";

import { COMPANY } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "What We Do",
  description: `${COMPANY.whatWeDo} Explore technology, education, healthcare, and agriculture initiatives across the USA and Africa.`,
  path: "/services",
  keywords: [
    "technology infrastructure",
    "education workforce development",
    "healthcare community systems",
    "agriculture food security",
    "sector investment",
  ],
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
