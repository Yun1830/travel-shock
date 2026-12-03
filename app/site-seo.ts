import type { Metadata } from "next";

export const productionOrigin = "https://www.travel-shock.win";
export const productionSeo = process.env.TRAVEL_SHOCK_SEO === "production";

export function canonical(path: string): Metadata["alternates"] {
  return productionSeo ? { canonical: new URL(path, productionOrigin) } : undefined;
}
