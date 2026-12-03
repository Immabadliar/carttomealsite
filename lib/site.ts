import {privacyPolicy, terms} from "./policies";

export const brand = {
  name: "Cart Menu",
  description: "Cart Menu is a grocery meal planner for iPhone. Use a cart photo or online grocery cart screenshot to find meal ideas and see how many people they feed.",
  logo: "/media/cart-menu-logo.png",
  favicon: "/cart-menu-icon.png",
};

export const business = {
  legalName: "",
  mailingAddress: "",
  supportEmail: "",
  privacyEmail: "",
  privacyPolicy,
  terms,
  // Add only claims verified against the release build and production services.
  verifiedFeatures: [] as {title: string; description: string}[],
};

export function httpsOrigin(value: string | undefined) {
  try {
    const url = new URL(value ?? "");
    return url.protocol === "https:" && !url.username && !url.password && url.pathname === "/" && !url.search && !url.hash ? url.origin : undefined;
  } catch {
    return undefined;
  }
}

export function approvedStoreUrl(value: string | undefined) {
  try {
    const url = new URL(value ?? "");
    return url.origin === "https://apps.apple.com" && !url.username && !url.password &&
      /^\/(?:[a-z]{2}\/)?app\/(?:[^/]+\/)?id\d+\/?$/.test(url.pathname) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export const siteOrigin = httpsOrigin(process.env.NEXT_PUBLIC_SITE_URL);
export const storeUrl = approvedStoreUrl(process.env.NEXT_PUBLIC_APP_STORE_URL);
export const availability = storeUrl ? "Available on iPhone" : "Coming soon to iPhone";
