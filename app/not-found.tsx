import Link from "next/link";
import {InfoPage} from "@/components/info-page";

export default function NotFound() {
  return <InfoPage title="This page is off the menu." intro="The page you’re looking for may have moved.">
    <Link href="/" className="button primary">Back to Cart Menu</Link>
  </InfoPage>;
}
