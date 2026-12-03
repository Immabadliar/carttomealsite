import {availability, storeUrl} from "./site";

export const faq = [
  ["How does Cart Menu work?", "Start with a photo of your groceries or a screenshot of your cart. Cart Menu estimates which meals you could make from those ingredients, along with portions for your household."],
  ["Can I scan an online grocery cart?", "Cart Menu is designed to work with screenshots of online shopping carts. Review the recognized items and quantities before cooking or shopping."],
  ["Where can I get Cart Menu?", storeUrl ? "Download Cart Menu for iPhone from the App Store." : availability + ". The app will be available through the App Store after launch."],
  ["Can I change my household size?", "Household options for the iPhone release will be confirmed at launch."],
  ["Does Cart Menu support dietary preferences?", "Dietary preference support will be confirmed for the iPhone release. Always check ingredients and packaging for allergens or dietary requirements."],
  ["How accurate are the meal estimates?", "Ingredient recognition, quantities and meal counts are estimates. Check what you bought, adjust for the portions you eat, and follow the storage and use-by guidance for your groceries."],
  ["Is Cart Menu available on Android?", `${availability}. There are no confirmed Android release details.`],
  ["How do subscriptions work?", "Cart Menu Pro requires a monthly or yearly Apple subscription. The price for your storefront appears before purchase. Manage or cancel renewal under iPhone Settings, your Apple Account, then Subscriptions. To restore access, tap Restore purchases on the Pro screen."],
] as const;
