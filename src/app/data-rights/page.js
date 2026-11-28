import { PageHero } from "../../components/page-hero";
import { DataRightsForm } from "../../components/data-rights-form";
import { GrievanceContact } from "../../components/grievance-contact";
import { LegalReview } from "../../components/legal-review";
import { siteUrl } from "../../lib/site-config";
import "../../components/consent.css";

export const metadata = {
  alternates: { canonical: siteUrl("/data-rights/") },
  title: "Data-rights requests",
  description: "Ask Corevolvix to access, correct or erase your personal data, withdraw consent, nominate someone, or raise a grievance.",
};

export default function DataRightsPage() {
  return (
    <>
      <PageHero
        label="Your data rights"
        title="Access, correct or erase"
        accent="your personal data."
        description="Use this form to exercise your rights under the Digital Personal Data Protection Act, 2023. We only ask for what we need to find and verify your data."
        aside="We aim to respond within 30 days."
      />
      <section className="section contact-section">
        <div className="container data-rights-grid">
          <div className="contact-copy legal-body" data-reveal>
            <p className="eyebrow">How it works</p>
            <h2>Tell us what you need. <span className="heading-accent">We&apos;ll take it from there.</span></h2>
            <ul>
              <li>We may ask you to confirm your identity from the email address you used with us before acting.</li>
              <li>Erasure may be limited where the law requires us to keep certain records.</li>
              <li>Withdrawing consent stops future processing; it does not affect processing already done.</li>
              <li>A nominee can act for you in the event of your death or incapacity.</li>
            </ul>
            <p><LegalReview note="Confirm identity-verification steps and response timelines" /></p>
            <h3>Grievance officer</h3>
            <GrievanceContact />
          </div>
          <DataRightsForm />
        </div>
      </section>
    </>
  );
}
