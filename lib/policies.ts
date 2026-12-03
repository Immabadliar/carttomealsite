export type PolicySection = {title: string; text: string};
export type PolicyDocument = {effectiveDate: string; approved: boolean; sections: PolicySection[]};

export const privacyPolicy: PolicyDocument = {
  effectiveDate: "",
  approved: false,
  sections: [
    {title:"Scope", text:"This policy covers the Cart Menu iPhone app and marketing website. The website has no sign-in, grocery uploads, or account management."},
    {title:"Photos and screenshots", text:"When you submit a cart photo or an online grocery cart screenshot in the app, Cart Menu uses the image and the grocery details it contains to identify items and estimate meal ideas and servings. Crop out names, addresses, order numbers, payment details, and other information you do not want to share before submitting a screenshot. You can manage camera and photo permissions in iPhone Settings."},
    {title:"Accounts and service providers", text:"Cart Menu uses Supabase for its app backend. [Confirm the sign-in methods and account fields collected, which services store images, recognized ingredients or saved meals, and who receives the data. Identify any AI providers and the inputs they receive, the purpose of processing, whether they retain inputs or use them for training, and how consent is obtained. Confirm any analytics, crash reporting, support, hosting logs and other disclosures.]"},
    {title:"Purchases and support", text:"Apple processes App Store purchases and subscriptions under its own terms and privacy policy. If you contact Cart Menu, the details you send can be used to respond to your request. [Confirm which purchase records or entitlement identifiers Cart Menu receives and how support messages are retained.]"},
    {title:"Retention and your choices", text:"[Specify retention periods or criteria for images, generated results, account data, support records, logs, backups and provider copies. Explain how to request access, correction or deletion where applicable, how to withdraw consent and how to delete an app account if the app offers accounts. Include timing and exceptions.]"},
    {title:"Changes to this policy", text:"The effective date shows when this policy applies. Changes will be posted on this page."},
  ],
};

export const terms: PolicyDocument = {
  effectiveDate: "",
  approved: false,
  sections: [
    {title:"Using Cart Menu", text:"These terms cover the Cart Menu marketing website and iPhone app. Cart Menu helps you plan meals based on groceries you photograph or show in a screenshot. Use the app and website lawfully and respect other people’s privacy and rights."},
    {title:"Photos and screenshots you submit", text:"Only submit images you have permission to use. By submitting an image, you allow Cart Menu and the service providers described in the Privacy Policy to process it to provide the features you request. Check screenshots for personal or payment details before you share them."},
    {title:"Check ingredients, portions and food safety", text:"Recognized ingredients, quantities, servings and recipe suggestions are estimates. Check packaging, allergens, dates, storage instructions and safe preparation before using a suggestion. If you have an allergy or dietary restriction, verify every ingredient yourself. Cart Menu provides general meal-planning information."},
    {title:"App Store purchases", text:"If Cart Menu offers a paid subscription, Apple processes the purchase. Check the price, billing period and renewal terms shown before you confirm. You can view, manage or cancel an Apple-billed subscription in your Apple Account settings. Apple handles App Store refund requests under its rules. The applicable App Store license governs your use of the downloaded app."},
    {title:"Service availability and your rights", text:"Features may change or become unavailable. Cart Menu cannot guarantee that every grocery item will be recognized or that every suggested meal can be made with the groceries shown. Nothing in these terms limits rights you have under applicable consumer protection law."},
    {title:"Changes to these terms", text:"Updated terms will be posted on this page with their effective date. Use the Cart Menu support page for questions about the service or these terms."},
  ],
};

export function isPublished(policy: PolicyDocument, legalName: string) {
  return Boolean(policy.approved && policy.effectiveDate.trim() && legalName.trim() && policy.sections.length &&
    policy.sections.every(section => !section.text.includes("[")));
}
