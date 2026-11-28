import { GRIEVANCE_OFFICER } from "../lib/privacy-config";
import { LegalReview } from "./legal-review";

export function GrievanceContact() {
  return (
    <div className="grievance-card">
      <p><strong>{GRIEVANCE_OFFICER.name}</strong> <LegalReview note="Name of Grievance Officer / contact person to be confirmed" /></p>
      <p>{GRIEVANCE_OFFICER.title}</p>
      <p>Email: <a href={`mailto:${GRIEVANCE_OFFICER.email}?subject=Privacy%20grievance`}>{GRIEVANCE_OFFICER.email}</a> (subject: &ldquo;Privacy grievance&rdquo;)</p>
      <p>Postal address: {GRIEVANCE_OFFICER.postalAddress} <LegalReview note="Confirm the address for grievances (registered office used)" /></p>
      <p>{GRIEVANCE_OFFICER.responseTime} <LegalReview note="Confirm response timeline (DPDP Rules: within 90 days at most)" /></p>
    </div>
  );
}
