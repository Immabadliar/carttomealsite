import {isPublished} from "@/lib/policies";
import type {MetadataRoute} from "next";
import {business, siteOrigin} from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  const paths = ["/", "/faq", "/support"];
  if (isPublished(business.privacyPolicy, business.legalName)) paths.push("/privacy");
  if (isPublished(business.terms, business.legalName)) paths.push("/terms");
  return paths.map(path => ({url: new URL(path,siteOrigin).href}));
}
