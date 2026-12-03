import type { MetadataRoute } from "next";
import { productionOrigin, productionSeo } from "./site-seo";
import { toolCategories } from "./tools/catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!productionSeo) return [];

  return ["/", ...toolCategories.flatMap(category => category.tools.map(tool => tool.href)), "/privacy"]
    .map(path => ({ url: new URL(path, productionOrigin).href }));
}
