import Link from "next/link";
import { PageHero } from "../../components/page-hero";
import { LegalReview } from "../../components/legal-review";
import { GrievanceContact } from "../../components/grievance-contact";
import { ConsentSettingsButton } from "../../components/consent-banner";
import { ConsentCentre } from "../../components/consent-centre";
import { siteUrl } from "../../lib/site-config";
import { DPB_URL, LEGAL_ENTITY, MINIMUM_AGE, NOTICE_EFFECTIVE_DATE, NOTICE_VERSION, PRIVACY_EMAIL } from "../../lib/privacy-config";
import "../../components/consent.css";

export const metadata = {
  alternates: { canonical: siteUrl("/privacy/") },
  title: "Privacy Notice",
  description: "How Corevolvix collects, uses, shares and protects personal data under India's Digital Personal Data Protection Act, 2023.",
};

const sections = [
  ["who-we-are", "Who we are"],
  ["data-we-collect", "Data we collect and why"],
  ["chatbot", "AI chat assistant"],
  ["cookies", "Cookies and similar technologies"],
  ["third-parties", "Processors and third parties"],
  ["cross-border", "Transfers outside India"],
  ["retention", "How long we keep data"],
  ["rights", "Your rights"],
  ["consent", "Consent and withdrawal"],
  ["consent-centre", "Your consent settings"],
  ["purpose", "Purpose limitation"],
  ["consent-managers", "Consent Managers"],
  ["security", "Security"],
  ["children", "Children"],
  ["grievance", "Grievance officer"],
  ["board", "Data Protection Board of India"],
  ["changes", "Changes to this notice"],
];

const dataRows = [
  ["Contact / enquiry form", "Name, work email, company, role (optional), area of interest, message", "To respond to your enquiry", "Your consent (tick-box)"],
  ["Service updates (optional)", "Name and email", "To send occasional updates about our services", "Your separate, optional consent"],
  ["AI chat assistant", "The text you type into the chat", "To answer your questions about Corevolvix", "Your consent before the chat starts"],
  ["Data-rights request form", "Name, email, request type, relationship, details you provide", "To verify and act on your request", "Legal obligation under the DPDP Act and your consent"],
  ["Privacy choices", "A random identifier, the purposes you accepted or refused, notice version and time", "To remember and prove your consent choices", "Necessary to comply with the DPDP Act"],
  ["Emails you send us", "Your email address and the content of your email", "To reply and keep a record of our correspondence", "Your voluntary provision of data / consent"],
  ["Hosting logs", "IP address, browser type, pages requested, time", "To deliver the website securely and prevent abuse", "Legitimate use for security and service delivery"],
];

const processorRows = [
  ["Vercel Inc.", "Website hosting, serverless functions, request logs", "USA and global edge network"],
  ["Google LLC (Gemini API)", "Generates AI chat replies from your chat messages", "USA and other Google locations"],
  ["Zoho Corporation (Zoho Mail)", "Business email for info@corevolvix.com", "India / as configured"],
  ["Your email provider", "Sends the email that the contact form prepares on your device", "Chosen by you"],
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        label="Privacy Notice"
        title="How we handle"
        accent="your personal data."
        description="This notice explains what personal data Corevolvix collects through this website, why, who we share it with, how long we keep it and how you can exercise your rights under the Digital Personal Data Protection Act, 2023 (DPDP Act)."
        aside={`Version ${NOTICE_VERSION} · Effective ${NOTICE_EFFECTIVE_DATE}`}
      />

      <section className="section">
        <div className="container legal-layout">
          <nav className="legal-toc" aria-label="Privacy Notice sections">
            {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>

          <div className="legal-body">
            <p className="legal-meta">
              <LegalReview note="Entire notice is draft wording pending review by Indian privacy counsel" /> This notice is a draft pending legal review.
            </p>

            <section id="who-we-are">
              <h2>Who we are</h2>
              <p>
                Corevolvix is operated by <strong>{LEGAL_ENTITY.name}</strong> (CIN {LEGAL_ENTITY.cin}; {LEGAL_ENTITY.roc}),
                registered office: {LEGAL_ENTITY.registeredAddress}. We (&ldquo;Corevolvix&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;)
                are the Data Fiduciary for personal data collected through corevolvix.com.{" "}
                <LegalReview note="Verify entity details against MCA master data / certificate of incorporation" />
              </p>
              <p>Contact for privacy questions: <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.</p>
            </section>

            <section id="data-we-collect">
              <h2>Data we collect and why</h2>
              <p>We only collect personal data you choose to give us, plus the minimum technical data needed to run the site.</p>
              <div className="legal-table-wrap">
                <table className="legal-table">
                  <thead><tr><th>Where</th><th>Personal data</th><th>Purpose</th><th>Basis</th></tr></thead>
                  <tbody>{dataRows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
                </table>
              </div>
              <p>
                The contact form does not send your data to our servers. It prepares an email in your own email app, which you
                review and send to {PRIVACY_EMAIL}. <LegalReview note="Confirm bases: s.6 consent vs s.7(a) voluntary provision" />
              </p>
            </section>

            <section id="chatbot">
              <h2>AI chat assistant</h2>
              <p>
                The chat assistant only starts after you tick the consent box in the chat window. Your messages (up to the
                last ten in a conversation) are sent through our server to Google&apos;s Gemini API to generate a reply.
                We do not store chat transcripts. Google processes them under its Gemini API terms and may retain them for a
                limited period for abuse monitoring. <LegalReview note="Confirm Gemini API tier (paid vs free), Google retention period and whether data may be used to improve Google products" />
              </p>
              <p>Please do not enter sensitive personal data in the chat. You can withdraw chat consent at any time from the chat window or <ConsentSettingsLinkInline />.</p>
            </section>

            <section id="cookies">
              <h2>Cookies and similar technologies</h2>
              <p>
                We do not set advertising or analytics cookies. We store your privacy choices and a random consent identifier in
                your browser&apos;s local storage so we can respect and evidence your choices. Our fonts are hosted on our own
                domain, so no font requests go to third parties.
              </p>
              <p>
                If we add analytics or marketing tools in future, they will load only after you opt in through the privacy
                banner. You can change your choices at any time: <ConsentSettingsButton className="legal-inline-button" />.
              </p>
            </section>

            <section id="third-parties">
              <h2>Processors and third parties</h2>
              <p>We use the following service providers (Data Processors) under contract. We do not sell personal data.</p>
              <div className="legal-table-wrap">
                <table className="legal-table">
                  <thead><tr><th>Provider</th><th>What they do</th><th>Location</th></tr></thead>
                  <tbody>{processorRows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
                </table>
              </div>
              <p><LegalReview note="Confirm processor list, data processing agreements and Zoho data-centre region" /></p>
            </section>

            <section id="cross-border">
              <h2>Transfers outside India</h2>
              <p>
                Chat messages are processed by Google, and website requests by Vercel, on servers that may be outside India,
                including in the United States. We transfer data only to countries not restricted by the Government of India
                under section 16 of the DPDP Act. <LegalReview note="Verify no notified restriction applies; confirm transfer safeguards" />
              </p>
            </section>

            <section id="retention">
              <h2>How long we keep data</h2>
              <ul>
                <li>Enquiry emails: up to 24 months after our last interaction, unless a contract requires longer.</li>
                <li>Service-update list: until you withdraw consent, then removed within 30 days.</li>
                <li>Chat messages: not stored by us. Google&apos;s retention is set by its Gemini API terms.</li>
                <li>Consent records: for as long as we rely on the consent and at least one year after it ends, to evidence compliance.</li>
                <li>Data-rights requests and responses: 3 years from closure.</li>
                <li>Hosting logs: kept by Vercel for a short period under its plan settings; security logs for at least one year where required.</li>
              </ul>
              <p>
                When a purpose is no longer served, we erase the data unless the law requires us to keep it.{" "}
                <LegalReview note="Confirm retention periods against DPDP Rules (incl. one-year log retention and 48-hour pre-erasure notice where applicable)" />
              </p>
            </section>

            <section id="rights">
              <h2>Your rights</h2>
              <p>Under the DPDP Act you have the right to:</p>
              <ul>
                <li><strong>Access</strong> a summary of your personal data we process and the processing activities, and the identities of those we have shared it with (section 11).</li>
                <li><strong>Correction, completion, updating and erasure</strong> of your personal data (section 12).</li>
                <li><strong>Withdraw consent</strong> at any time, as easily as you gave it (section 6(4)). This does not affect processing already carried out.</li>
                <li><strong>Nominate</strong> another person to exercise your rights in the event of your death or incapacity (section 14).</li>
                <li><strong>Grievance redressal</strong> by contacting our Grievance Officer (section 13).</li>
              </ul>
              <p>
                Use our <Link href="/data-rights/">data-rights request form</Link> or email{" "}
                <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. We may ask you to verify your identity. We aim to respond
                within 30 days. <LegalReview note="Confirm response timelines and identity verification process" />
              </p>
            </section>

            <section id="consent">
              <h2>Consent and withdrawal</h2>
              <p>
                Every consent box on this site is unticked by default and covers one purpose only. You can withdraw consent at
                any time: through <ConsentSettingsButton className="legal-inline-button" /> (analytics and marketing), the
                &ldquo;Withdraw chat consent&rdquo; link in the chat window, the unsubscribe link in any update email, or by
                emailing <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
              </p>
              <p>
                Consent is never a condition for using the parts of this website that do not need your data. Refusing optional
                purposes (analytics, marketing, service updates) has no effect on your access to the site. Withdrawing consent
                stops the related processing going forward; processing already done remains lawful, and we will erase the data
                collected under that consent unless the law requires us to keep it. Chat consent is needed to use the chat assistant,
                and enquiry consent to answer your enquiry; if you withdraw them we can no longer provide that specific service.{" "}
                <LegalReview note="s.6(4)-(6): confirm wording on consequences of withdrawal" />
              </p>
            </section>

            <section id="consent-centre">
              <h2>Your consent settings</h2>
              <p>These are the choices recorded in this browser. You can withdraw any of them here with one click.</p>
              <ConsentCentre />
              <p>
                Consent for service updates or an enquiry that you gave by email is not stored in your browser; to withdraw it,
                use the <Link href="/data-rights/">data-rights form</Link> and choose &ldquo;Withdraw my consent&rdquo;.
              </p>
            </section>

            <section id="purpose">
              <h2>Purpose limitation</h2>
              <p>
                We use your personal data only for the purpose stated when we asked for it. We do not use chat messages, enquiries
                or rights requests for advertising, profiling or any other purpose, and we do not track or monitor children
                or target advertising at them. If we need to use data for a new purpose, we will ask for fresh consent first.
              </p>
            </section>

            <section id="consent-managers">
              <h2>Consent Managers</h2>
              <p>
                The DPDP Act allows you to give, manage, review and withdraw consent through a Consent Manager registered with the
                Data Protection Board of India. Corevolvix will accept and act on consent decisions communicated through a
                registered Consent Manager once such services are available to us. Until then, use the settings above.{" "}
                <LegalReview note="Rule 4 / First Schedule: confirm approach to Consent Manager integration" />
              </p>
            </section>

            <section id="security">
              <h2>Security</h2>
              <p>
                The site is served only over HTTPS with modern security headers. Our server functions accept requests only from
                our own website, apply rate limits, and do not log the content of your messages. We will notify you and the
                Data Protection Board of India of any personal data breach as the DPDP Act requires.
              </p>
            </section>

            <section id="children">
              <h2>Children</h2>
              <p>
                This website is intended for business users and is not directed at anyone under {MINIMUM_AGE}. The chat assistant and
                contact form ask you to confirm that you are {MINIMUM_AGE} or older, and we do not knowingly collect children&apos;s
                personal data. We do not track or monitor children or direct advertising at them. We do not offer a
                verifiable-parental-consent process because the services are not for children; if we learn that a child has
                provided data, we will delete it. A parent or lawful guardian can contact us through the{" "}
                <Link href="/data-rights/">data-rights form</Link>.{" "}
                <LegalReview note="s.9: self-declaration is not verification. Confirm this 'not for children' position is acceptable, or add verifiable parental consent" />
              </p>
            </section>

            <section id="grievance">
              <h2>Grievance officer</h2>
              <p>For any question or complaint about how we handle your personal data, contact:</p>
              <GrievanceContact />
            </section>

            <section id="board">
              <h2>Data Protection Board of India</h2>
              <p>
                If you are not satisfied with our response to your grievance, you may complain to the Data Protection Board of
                India (<a href={DPB_URL} rel="noopener noreferrer">{DPB_URL.replace("https://", "")}</a>) after first using our
                grievance process, as provided in section 13(3) of the DPDP Act.{" "}
                <LegalReview note="Verify Board complaint route and commencement date of s.13 / s.27" />
              </p>
            </section>

            <section id="changes">
              <h2>Changes to this notice</h2>
              <p>
                We will update the version and effective date above when this notice changes. If a change affects a purpose you
                consented to, we will ask for your consent again. This notice is available in English; you may request it in any
                language listed in the Eighth Schedule to the Constitution by emailing us.{" "}
                <LegalReview note="s.5(3): confirm language-availability approach" />
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}

function ConsentSettingsLinkInline() {
  return <ConsentSettingsButton className="legal-inline-button" />;
}
