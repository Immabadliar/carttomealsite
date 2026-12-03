import Link from "next/link";
import {pageMetadata} from "@/lib/metadata";
import {FaqList} from "@/components/faq-list";
import {Icon} from "@/components/icon";
import {StoreBadge} from "@/components/shell";
import {availability, brand, business, siteOrigin, storeUrl} from "@/lib/site";

const pageTitle = "Grocery Meal Planner for iPhone";
export const metadata = {
  ...pageMetadata(pageTitle, brand.description, "/"),
  title: {absolute: `${pageTitle} | ${brand.name}`},
};

export default function Home() {
  const websiteId = siteOrigin ? `${siteOrigin}/#website` : undefined;
  const appId = siteOrigin ? `${siteOrigin}/#app` : undefined;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {"@type":"WebSite","@id":websiteId,name:brand.name,url:siteOrigin,inLanguage:"en",about:{"@id":appId}},
      {
        "@type":"MobileApplication", "@id":appId, name:brand.name, url:siteOrigin,
        description:brand.description, operatingSystem:"iOS", applicationCategory:"LifestyleApplication",
        image: siteOrigin ? new URL(brand.logo, siteOrigin).href : undefined,
        ...(storeUrl ? {downloadUrl:storeUrl,sameAs:storeUrl} : {}),
        ...(business.legalName ? {publisher:{"@type":"Organization",name:business.legalName}} : {}),
      },
    ],
  };

  return <>
    {siteOrigin && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}} />}
    <section className="marketing-hero" aria-labelledby="hero-title">
      <div className="hero-copy wrap">
        <p className="product-category">Grocery meal planner for iPhone</p>
        <h1 id="hero-title">How many meals are in your cart?</h1>
        <p className="hero-description">See what you can cook, how many meals you can make, and who it’ll feed. Start with a photo or screenshot of your grocery cart.</p>
        {storeUrl ? <StoreBadge /> : <span className="hero-availability">{availability}</span>}
      </div>
    </section>
    <ul className="benefits wrap" aria-label="What Cart Menu helps you do">
      <li><Icon name="restaurant_menu" />Find meals you can make</li>
      <li><Icon name="check_circle" />See how many people they feed</li>
      <li><Icon name="inventory_2" />Plan around what you bought</li>
    </ul>
    <section className="faq-section content-section wrap" id="faq">
      <h2>FAQ</h2>
      <FaqList featuredOnly />
      <Link className="text-link faq-more" href="/faq">More about Cart Menu</Link>
    </section>
  </>;
}
