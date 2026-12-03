import type { MetadataRoute } from "next";
import { productionOrigin, productionSeo } from "./site-seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    // Keep HTML crawlable so crawlers can see its noindex directives.
    rules: { userAgent: "*", allow: "/" },
    sitemap: productionSeo ? `${productionOrigin}/sitemap.xml` : undefined,
  };
}
