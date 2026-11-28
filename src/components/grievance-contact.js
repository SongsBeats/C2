import { GRIEVANCE_OFFICER } from "../lib/privacy-config";

export function GrievanceContact() {
  return (
    <div className="grievance-card">
      <p><strong>{GRIEVANCE_OFFICER.name}</strong></p>
      <p>Email: <a href={`mailto:${GRIEVANCE_OFFICER.email}?subject=Privacy%20grievance`}>{GRIEVANCE_OFFICER.email}</a> (subject: &ldquo;Privacy grievance&rdquo;)</p>
      <p>Postal address: {GRIEVANCE_OFFICER.postalAddress}</p>
      <p>{GRIEVANCE_OFFICER.responseTime}</p>
    </div>
  );
}
