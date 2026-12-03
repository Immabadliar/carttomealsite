import Link from "next/link";
import {isPublished, type PolicyDocument} from "@/lib/policies";
import {business} from "@/lib/site";

export function Policy({policy}: {policy: PolicyDocument}) {
  const published = isPublished(policy, business.legalName);
  const email = policy === business.privacyPolicy ? business.privacyEmail : business.supportEmail;
  return <>
    {published
      ? <p><strong>{business.legalName}</strong><br />Effective {policy.effectiveDate}</p>
      : <div className="notice"><h2>Prelaunch draft</h2><p>Operator details and release practices are pending confirmation.</p></div>}
    {policy.sections.map(section => <section key={section.title}><h2>{section.title}</h2><p className="policy-copy">{section.text}</p></section>)}
    <section><h2>Contact</h2>
      {email ? <a className="text-link" href={`mailto:${email}`}>{email}</a> : <Link className="text-link" href="/support">Cart Menu support</Link>}
      {business.mailingAddress && <p className="policy-copy">{business.mailingAddress}</p>}
      {policy === business.terms && <p><Link className="text-link" href="/privacy">Privacy Policy</Link></p>}
    </section>
  </>;
}
