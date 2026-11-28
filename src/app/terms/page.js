import Link from "next/link";
import { PageHero } from "../../components/page-hero";
import { LegalReview } from "../../components/legal-review";
import { GrievanceContact } from "../../components/grievance-contact";
import { siteUrl } from "../../lib/site-config";
import { LEGAL_ENTITY, NOTICE_EFFECTIVE_DATE, PRIVACY_EMAIL } from "../../lib/privacy-config";
import "../../components/consent.css";

export const metadata = {
  alternates: { canonical: siteUrl("/terms/") },
  title: "Terms of Use",
  description: "Terms of use for the Corevolvix website, including how we protect personal data.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        label="Terms of Use"
        title="Terms for using"
        accent="this website."
        description="These terms apply to your use of corevolvix.com, including the contact form and AI chat assistant."
        aside={`Effective ${NOTICE_EFFECTIVE_DATE}`}
      />
      <section className="section">
        <div className="container legal-layout">
          <nav className="legal-toc" aria-label="Terms sections">
            <a href="#use">Using this website</a>
            <a href="#chat">AI chat assistant</a>
            <a href="#ip">Content and trademarks</a>
            <a href="#liability">Disclaimers</a>
            <a href="#data-protection">Data protection</a>
            <a href="#law">Governing law</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="legal-body">
            <p className="legal-meta"><LegalReview note="Entire Terms are draft wording pending legal review" /> These terms are a draft pending legal review.</p>

            <section id="use">
              <h2>Using this website</h2>
              <p>
                This website is operated by {LEGAL_ENTITY.name} (CIN {LEGAL_ENTITY.cin}), registered office: {LEGAL_ENTITY.registeredAddress} (&ldquo;Corevolvix&rdquo;). It gives general information about Corevolvix and its services. By using it you agree to these terms.
                Do not misuse the site, attempt to disrupt it, or submit unlawful, harmful or misleading content, or personal
                data about others without their permission.
              </p>
            </section>

            <section id="chat">
              <h2>AI chat assistant</h2>
              <p>
                The chat assistant gives automated, general answers about Corevolvix and may be inaccurate. It is not
                professional advice and does not create any engagement. For anything specific, email{" "}
                <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
              </p>
            </section>

            <section id="ip">
              <h2>Content and trademarks</h2>
              <p>The Corevolvix name, logo and website content belong to Corevolvix. You may not reuse them without permission, except to share links to our pages.</p>
            </section>

            <section id="liability">
              <h2>Disclaimers</h2>
              <p>
                The site is provided &ldquo;as is&rdquo;. To the extent permitted by law, Corevolvix is not liable for losses arising
                from reliance on general website information. <LegalReview note="Review liability wording under Indian law" />
              </p>
            </section>

            <section id="data-protection">
              <h2>Data protection</h2>
              <p><LegalReview note="Data-protection clause: confirm wording with counsel" /></p>
              <p>
                Corevolvix processes personal data collected through this website as a Data Fiduciary under the Digital Personal
                Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025. In particular, we:
              </p>
              <ul>
                <li>process personal data only for the specific purposes described in our <Link href="/privacy/">Privacy Notice</Link>, on the basis of your free, specific, informed and unambiguous consent or another lawful ground permitted by the Act;</li>
                <li>ask for consent through separate, unticked options for each purpose, and let you withdraw consent at any time as easily as you gave it;</li>
                <li>collect only the personal data needed for each purpose and keep it no longer than necessary;</li>
                <li>use Data Processors (such as our hosting, email and AI providers) only under contract and with reasonable security safeguards;</li>
                <li>take reasonable security safeguards to prevent personal data breaches, and notify the Data Protection Board of India and affected individuals of any breach as required by law;</li>
                <li>respond to requests to access, correct, complete, update or erase personal data, to nominate another person, and to resolve grievances, through our Grievance Officer; and</li>
                <li>do not knowingly process the personal data of children without verifiable parental consent.</li>
              </ul>
              <p>
                You agree to provide accurate information, not to impersonate anyone, and not to file false or frivolous grievances,
                in line with your duties under section 15 of the Act. Where these terms conflict with our Privacy Notice on how
                personal data is handled, the Privacy Notice applies.
              </p>
            </section>

            <section id="law">
              <h2>Governing law</h2>
              <p>These terms are governed by the laws of India. Courts at {LEGAL_ENTITY.jurisdictionCity}, India have exclusive jurisdiction. <LegalReview note="Confirm jurisdiction (registered office is in Hyderabad, Telangana)" /></p>
            </section>

            <section id="contact">
              <h2>Contact</h2>
              <p>Questions about these terms: <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. Privacy grievances:</p>
              <GrievanceContact />
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
