export type PolicySection = {title: string; text: string};
export type PolicyDocument = {effectiveDate: string; approved: boolean; sections: PolicySection[]};

// The draft follows the GitHub app. Change this only after confirming the release build and backend.
export const onlineRecognitionShips: boolean = false;

const visionSection: PolicySection = {
  title: "Cart photos and grocery screenshots",
  text: "You choose the cart photos or grocery screenshots to scan. Apple Vision reads text and classifies groceries on your iPhone. Draft photos, scan copies and cropped images used for review are stored on your iPhone. Cart Menu has no cloud photo archive. You can change camera and photo access in iPhone Settings. Crop out names, addresses, order numbers and payment details before scanning.",
};

export const onlineRecognitionSection: PolicySection = {
  title: "Optional online recognition",
  text: "If you explicitly enable online recognition in the app, Supabase forwards a resized copy of the image and a limited excerpt of its recognized text to OpenAI to identify groceries. That excerpt may include personal details visible in the image. You can turn online recognition off in the scan screen and continue using Apple Vision. Requests use OpenAI’s store: false setting. Provider retention still depends on production project settings. Cart Menu keeps account-linked scan counters to enforce usage limits. [Confirm OpenAI and Supabase retention for request data, provider logs and scan counters, including retention after account deletion.]",
};

export const privacyPolicy: PolicyDocument = {
  effectiveDate: "",
  approved: false,
  sections: [
    {title:"Scope", text:"This policy covers the Cart Menu iPhone app and marketing website. The website has no account sign-in, grocery uploads or account management."},
    {title:"Accounts and sign-in", text:"Supabase Auth handles email and password signup, six-digit email verification, password resets and Sign in with Apple. Your account has a Supabase user ID and email address, which may be an Apple private relay address. Your sign-in session is stored in iOS secure storage. If Apple token revocation is configured, the backend stores an Apple refresh token so it can revoke Sign in with Apple access when you delete your account."},
    visionSection,
    ...(onlineRecognitionShips ? [onlineRecognitionSection] : []),
    {title:"Saved carts and account sync", text:"Save cart keeps the cart on your iPhone. Sync to account sends grocery names, quantities, units and uncertainty flags to Supabase. This also sends cart names, household size, meal preferences and exclusions, selected recipes, serving counts and cooked status. Synced records are linked to your account so they can be restored across devices. The backend keeps records to prevent the same update from being applied twice."},
    {title:"App Store purchases", text:"Apple handles payments and refund requests. Cart Menu receives product and transaction identifiers and subscription status, including expiration and revocation, to verify and restore access to Pro. Apple handles your payment card details."},
    {title:"Deleting your account and data retention", text:"In Cart Menu, go to Settings → Account → Delete account. This removes your live account and cloud carts and clears that account’s local workspace. Purchase records may remain after the account link is removed. Provider logs, backups and any online scan counters follow separate retention schedules. Deleting your account does not cancel Apple billing. Manage the subscription in iPhone Settings under your Apple Account → Subscriptions. [Confirm production retention periods or criteria for live data, purchase records, logs, backups and, if enabled, scan counters. Confirm how users can request access, correction or deletion and what exceptions apply.]"},
    {title:"Support and website", text:"If you contact Cart Menu, your email address and any details you send are used to respond. [Verify the support inbox and its retention, the signup and recovery email provider, website analytics and hosting logs, and any other production integrations before publication.]"},
    {title:"Changes to this policy", text:"The effective date shows when this policy applies. Updates will be posted on this page."},
  ],
};

export const terms: PolicyDocument = {
  effectiveDate: "",
  approved: false,
  sections: [
    {title:"Using Cart Menu", text:"These terms cover the Cart Menu iPhone app and marketing website. You need a Cart Menu account and an active Cart Menu Pro subscription to scan groceries and make meal plans. Pro is available monthly or yearly through Apple in-app purchase. There is no public free tier. Keep your sign-in credentials secure and use the service lawfully."},
    {title:"Photos and screenshots", text:"Use photos and screenshots you have permission to use. Cart Menu processes them to identify groceries and generate meal ideas as described in the Privacy Policy. Crop out private details and other people’s personal information before scanning."},
    {title:"Check quantities and food safety", text:"Grocery recognition, quantities, meal suggestions and serving estimates can be wrong. Check each ingredient and quantity and read labels for allergens. Verify freshness, storage instructions and cooking directions before preparing or eating a meal."},
    {title:"Prices, renewal and cancellation", text:"Apple shows the price, currency and billing period for your App Store storefront before you confirm. Apple charges your Apple Account at confirmation. Monthly and yearly subscriptions renew automatically unless canceled. To manage renewal or cancel, open iPhone Settings, tap your name, then Subscriptions → Cart Menu. Apple handles billing and refund requests."},
    {title:"Restoring purchases and deleting your account", text:"To restore access, sign in with the Apple Account used for the purchase and the Cart Menu account linked to it. Open Cart Menu Pro and tap Restore purchases. To delete your Cart Menu account, go to Settings → Account → Delete account in the app. Deleting your account does not cancel Apple billing. Cancel the subscription separately through Apple."},
    {title:"Availability and consumer rights", text:"Features and availability may change. The applicable App Store license governs the downloaded app. These terms preserve any mandatory rights and remedies under applicable consumer law."},
    {title:"Updates and support", text:"Updates will be posted on this page with their effective date. Visit Cart Menu support for questions about the app or these terms."},
  ],
};

export function isPublished(policy: PolicyDocument, legalName: string) {
  return Boolean(policy.approved && policy.effectiveDate.trim() && legalName.trim() && policy.sections.length &&
    policy.sections.every(section => !section.text.includes("[")));
}
