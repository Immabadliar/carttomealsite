import Image from "next/image";
import Link from "next/link";
import {brand, storeUrl} from "@/lib/site";

export function Wordmark() {
  return <Link className="wordmark" aria-label="Cart Menu home" href="/">
    {brand.logo && <Image src={brand.logo} alt="" width={28} height={28} />}
    {brand.name}
  </Link>;
}

export function StoreBadge() {
  return storeUrl && <a className="store-badge" href={storeUrl}><Image src="/media/app-store.svg" alt="Download on the App Store" width={144} height={48} unoptimized /></a>;
}

export function SiteHeader() {
  return <header className="site-header">
    <a className="skip" href="#main">Skip to content</a>
    <nav className="nav wrap" aria-label="Main navigation">
      <Wordmark />
      <div className="nav-links"><Link href="/#faq">FAQ</Link><Link href="/support">Support</Link></div>
    </nav>
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer wrap">
    <Wordmark />
    <nav aria-label="Footer navigation">
      <Link href="/support">Support</Link><Link href="/faq">FAQ</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
    </nav>
  </footer>;
}
