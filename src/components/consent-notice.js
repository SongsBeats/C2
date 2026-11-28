import Link from "next/link";
import { GRIEVANCE_OFFICER } from "../lib/privacy-config";

// Short, plain-language notice shown with each consent request (DPDP Act s.5,
// Rules r.3): itemised data, purpose, how to withdraw, rights, Board complaint
// and the contact point. The full text is in the Privacy Notice.
export function ConsentNotice({ data, purpose, recipients, retention, compact = false }) {
  return (
    <div className={`consent-notice${compact ? " consent-notice-compact" : ""}`}>
      <p className="consent-notice-title">What happens to your data</p>
      <ul>
        <li><strong>Data:</strong> {data}</li>
        <li><strong>Purpose:</strong> {purpose}</li>
        {recipients && <li><strong>Shared with:</strong> {recipients}</li>}
        {retention && <li><strong>Kept for:</strong> {retention}</li>}
        <li>
          <strong>Your choices:</strong> you can withdraw consent at any time, as easily as you give it, via{" "}
          <Link href="/privacy/#consent-centre">Privacy settings</Link> or the{" "}
          <Link href="/data-rights/">data-rights form</Link>. You may also access, correct or erase your data, nominate someone,
          or complain to the Data Protection Board of India (see <Link href="/privacy/#rights">your rights</Link>).
        </li>
        <li><strong>Contact:</strong> <a href={`mailto:${GRIEVANCE_OFFICER.email}`}>{GRIEVANCE_OFFICER.email}</a> (Grievance Officer)</li>
      </ul>
    </div>
  );
}
