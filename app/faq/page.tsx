import {FaqList} from "@/components/faq-list";
import {InfoPage, infoMetadata} from "@/components/info-page";

export const metadata = infoMetadata("Frequently Asked Questions", "Answers about grocery scanning, meal planning, servings, and Cart Menu for iPhone.", "faq");

export default function Faq() {
  return <InfoPage title="Frequently asked questions"><FaqList /></InfoPage>;
}
