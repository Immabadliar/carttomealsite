import {isPublished} from "@/lib/policies";
import {InfoPage, infoMetadata} from "@/components/info-page";
import {Policy} from "@/components/policy";
import {business} from "@/lib/site";

export const metadata = infoMetadata("Terms of Service", "Terms for using Cart Menu.", "terms", isPublished(business.terms, business.legalName));

export default function Terms() {
  return <InfoPage title="Terms of Service"><Policy policy={business.terms} /></InfoPage>;
}
