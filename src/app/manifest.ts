import type { MetadataRoute } from "next";

import { LOGOS, SITE } from "@/lib/constants";
import { SITE_URL } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.legalName,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#002046",
    theme_color: "#002046",
    lang: "en",
    orientation: "portrait-primary",
    categories: ["business", "productivity"],
    icons: [
      {
        src: LOGOS.light,
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
    id: SITE_URL,
  };
}
