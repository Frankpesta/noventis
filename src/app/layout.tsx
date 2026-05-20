import type { Metadata } from "next";
import { Manrope } from "next/font/google";

import { Providers } from "@/components/providers";
import { JsonLd } from "@/components/seo/json-ld";
import {
  buildJsonLdGraph,
  buildOrganizationSchema,
  buildWebSiteSchema,
  rootMetadata,
} from "@/lib/seo";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={manrope.variable}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${manrope.className} min-h-screen overflow-x-hidden bg-background text-foreground antialiased selection:bg-secondary-container/40 selection:text-foreground`}
      >
        <JsonLd data={buildJsonLdGraph(buildOrganizationSchema(), buildWebSiteSchema())} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
