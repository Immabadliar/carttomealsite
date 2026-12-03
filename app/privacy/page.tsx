import {isPublished} from "@/lib/policies";
import {InfoPage, infoMetadata} from "@/components/info-page";
import {Policy} from "@/components/policy";
import {business} from "@/lib/site";

export const metadata = infoMetadata("Privacy Policy", "Cart Menu privacy information.", "privacy", isPublished(business.privacyPolicy, business.legalName));

export default function Privacy() {
  return <InfoPage title="Privacy Policy"><Policy policy={business.privacyPolicy} /></InfoPage>;
}
