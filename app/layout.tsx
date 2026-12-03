import type {Metadata} from "next";
import {SiteFooter, SiteHeader} from "@/components/shell";
import {brand, siteOrigin} from "@/lib/site";
import {appStoreId, searchIndexEnabled} from "@/lib/metadata";
import "@fontsource-variable/dm-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: {default: "Cart Menu — How many meals are in your cart?", template: "%s | Cart Menu"},
  description: brand.description,
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  robots: {index: searchIndexEnabled, follow: true},
  icons: {icon: {url: brand.favicon, type:"image/png", sizes:"48x48"}},
  verification: {google: process.env.GOOGLE_SITE_VERIFICATION || undefined},
  other: appStoreId ? {"apple-itunes-app": `app-id=${appStoreId}`} : undefined,
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>
    <SiteHeader />
    <main id="main" tabIndex={-1}>{children}</main>
    <SiteFooter />
  </body></html>;
}
