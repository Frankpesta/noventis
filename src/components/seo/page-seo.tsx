import { JsonLd } from "@/components/seo/json-ld";
import {
  buildBreadcrumbSchema,
  buildJsonLdGraph,
  buildWebPageSchema,
  type PageSeoInput,
} from "@/lib/seo";

type PageSeoProps = {
  path: PageSeoInput["path"];
  title: string;
  description: string;
  breadcrumbs?: { name: string; path: PageSeoInput["path"] }[];
  extraSchema?: Record<string, unknown>[];
};

export function PageSeo({
  path,
  title,
  description,
  breadcrumbs,
  extraSchema = [],
}: PageSeoProps) {
  const nodes = [
    buildWebPageSchema({ path, title, description }),
    ...(breadcrumbs ? [buildBreadcrumbSchema(breadcrumbs)] : []),
    ...extraSchema,
  ];

  return <JsonLd data={buildJsonLdGraph(...nodes)} />;
}
