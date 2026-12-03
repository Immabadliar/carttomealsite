import type {Metadata} from "next";
import {brand, siteOrigin, storeUrl} from "./site";

const socialImage = {
  url: "/media/cart-menu-social.png",
  width: 1200,
  height: 630,
  alt: "Cart Menu — Grocery meal planner for iPhone",
};

export const searchIndexEnabled = Boolean(siteOrigin && process.env.VERCEL_ENV !== "preview");

export function pageMetadata(title: string, description: string, path: string, index = true): Metadata {
  const socialTitle = `${title} | ${brand.name}`;
  const canonical = siteOrigin ? new URL(path, siteOrigin).href : undefined;
  return {
    title, description,
    alternates: canonical ? {canonical} : undefined,
    robots: {index: index && searchIndexEnabled, follow:true, ...(index && searchIndexEnabled ? {"max-image-preview":"large" as const} : {})},
    openGraph: {
      type:"website", title:socialTitle, description, siteName:brand.name, url:canonical,
      images: canonical ? [socialImage] : undefined,
    },
    twitter: {card:"summary_large_image", title:socialTitle, description, images:canonical ? [socialImage] : undefined},
  };
}

export const appStoreId = storeUrl ? new URL(storeUrl).pathname.match(/\/id(\d+)\/?$/)?.[1] : undefined;
