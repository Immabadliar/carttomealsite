import Link from "next/link";
import {InfoPage, infoMetadata} from "@/components/info-page";
import {business} from "@/lib/site";

export const metadata = infoMetadata("Customer Support", "Get help with Cart Menu, meal estimates and subscriptions.", "support");

export default function Support() {
  return <InfoPage title="Customer support" intro="Find help with meal estimates and subscriptions.">
    <section><h2>Contact Cart Menu</h2>
      {business.supportEmail ? <><p>Include a short description of the issue and your app and iOS versions. Keep passwords and payment details out of your message.</p><a className="button primary" href={`mailto:${business.supportEmail}`}>Email support</a></> : <p>Direct support details will be posted before launch. You can find answers in our FAQ.</p>}
    </section>
    <nav aria-label="Help topics" className="info-links"><Link href="/faq">Frequently asked questions</Link></nav>
  </InfoPage>;
}
