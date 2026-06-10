import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy · BHI" },
      { name: "description", content: "How BHI collects, processes, stores and protects your personal data, including biometric and facial data, under the GDPR." },
      { property: "og:title", content: "Privacy Policy · BHI" },
      { property: "og:description", content: "How BHI collects, processes, stores and protects your personal data, including biometric and facial data, under the GDPR." },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <div className="space-y-3 text-foreground/75 leading-relaxed">{children}</div>
    </section>
  );
}

function Sub({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2 mt-4">
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <div className="space-y-2 text-foreground/75 leading-relaxed">{children}</div>
    </div>
  );
}

function PrivacyPage() {
  return (
    <SiteShell>
      <article className="px-6 pt-20 pb-24 max-w-3xl mx-auto">
        <p className="uppercase tracking-[0.18em] text-xs text-foreground/55">Legal</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-2 text-sm text-foreground/55">Beauty Health Index (BHI). Last updated: 2026.</p>

        <div className="mt-10 space-y-8">
          <Section title="1. Introduction and Legal Scope">
            <p>Beauty Health Index (“BHI”, “we”, “us”, “our”) is committed to protecting the privacy, confidentiality, integrity as well as security of personal data processed through the Beauty Health Index mobile application, website or any related digital services (collectively, the “Services”).</p>
            <p>This Privacy Policy sets out in a comprehensive legally binding manner how BHI collects, processes, stores, uses, discloses, safeguards or retains personal data, including biometric or facial data, in accordance with the General Data Protection Regulation (EU) 2016/679 (“GDPR”), applicable Greek data protection law, as well as applicable international data protection standards where relevant.</p>
            <p>BHI operates as a biometric wellness or informational platform intended to measure or track facial aesthetic health. The Services are provided strictly for informational, wellness or self monitoring purposes. BHI does not provide medical advice, diagnosis, prognosis, treatment or clinical recommendations. BHI is not a medical device under Regulation (EU) 2017/745 (MDR), U.S. FDA regulations or any equivalent regulatory framework.</p>
            <p>The primary data controller is currently established in Greece (European Union). As BHI expands its operations, certain processing activities may involve infrastructure, affiliates, contractors or service providers located outside the European Union, including in the United States, subject at all times to appropriate lawful transfer mechanisms or safeguards.</p>
          </Section>

          <Section title="2. Eligibility and Age Restriction">
            <p>The Services are strictly limited to individuals who are at least eighteen (18) years of age. By accessing or using the Services, you represent or warrant that you are at least eighteen (18) years old with full legal capacity to enter into binding agreements.</p>
            <p>BHI does not knowingly collect, process or store personal data relating to minors. Any account identified as belonging to a person under the age of eighteen (18) may be immediately suspended or permanently deleted without notice. Any associated data may be erased, subject to legal retention obligations.</p>
          </Section>

          <Section title="3. Definitions">
            <p>For the purposes of this Privacy Policy, the following definitions apply.</p>
            <p><strong>Personal Data</strong> means any information relating to an identified or identifiable natural person, as defined under Article 4 GDPR.</p>
            <p><strong>Biometric Data</strong> means personal data resulting from specific technical processing relating to physical or physiological characteristics of a natural person, including facial features, enabling or confirming biometric analysis.</p>
            <p><strong>Facial Scan Data</strong> means images, video frames or derived representations of a user’s face captured through the Services solely for biometric measurement or aesthetic health analysis.</p>
            <p><strong>Health Related Data</strong> means wellness, lifestyle, behavioral or environmental information that may influence facial aesthetic health but does not constitute medical records, clinical data or protected health information.</p>
            <p><strong>Anonymized Data</strong> means data processed in such a manner that the data subject is no longer identifiable. Re identification is not reasonably possible.</p>
            <p><strong>Processing</strong> means any operation performed on personal data, whether or not by automated means, including collection, recording, organization, storage, analysis, transmission, disclosure or deletion.</p>
          </Section>

          <Section title="4. Categories of Personal Data Collected">
            <Sub title="4.1 Account and Registration Data">
              <p>BHI collects limited information necessary to create, authenticate, administer or maintain user accounts, including email address, unique account identifiers, subscription status, billing status, authentication credentials or account preferences.</p>
            </Sub>
            <Sub title="4.2 Facial Scan and Biometric Data (Special Category Data)">
              <p>Users may voluntarily capture facial scans through the Services using their device camera. Facial scan data or derived biometric data are processed exclusively for the purpose of calculating the Beauty Health Index or its associated subsystems.</p>
              <p>BHI does not use facial data for facial recognition, identity verification, identity matching, authentication, surveillance or any form of personal identification. BHI does not attempt to determine the identity of users based on facial characteristics.</p>
              <p>Facial scan data or biometric outputs are encrypted during transmission as well as storage. They are accessible only to authorized systems or personnel under strict access controls. Facial images or biometric data are not sold, rented, licensed, transferred or disclosed to third parties except as expressly described in this Privacy Policy or with explicit user authorization.</p>
              <p>Raw facial images are not incorporated into external datasets, facial recognition databases or third party AI training systems.</p>
            </Sub>
            <Sub title="4.3 Self Reported Personal, Lifestyle or Environmental Data">
              <p>Users may voluntarily provide non medical information such as age range confirmation, skin characteristics, geographic or climate context, environmental exposure factors, cosmetic preferences or self reported lifestyle behaviors. Provision of such information is optional. Users may modify or delete this data at any time.</p>
            </Sub>
            <Sub title="4.4 Connected Health, Wearable or Platform Data">
              <p>With explicit, granular authorization, users may connect the Services to third party platforms such as Apple Health or other wearable or wellness services. Data accessed may include sleep metrics, physical activity indicators, recovery signals or similar wellness related data. BHI does not write data back to connected platforms without separate user authorization.</p>
            </Sub>
            <Sub title="4.5 Manually Logged Wellness Data">
              <p>Users may manually log wellness related information including nutrition habits, hydration, alcohol consumption, caffeine intake, skincare routines, sun exposure, stress indicators or other lifestyle factors relevant to facial aesthetic health.</p>
            </Sub>
            <Sub title="4.6 Technical, Usage or Diagnostic Data">
              <p>BHI may automatically collect technical or diagnostic data such as device type, operating system, app version, usage patterns, interaction logs, error reports or performance metrics for purposes of security, fraud prevention, system integrity, troubleshooting or service optimization.</p>
            </Sub>
          </Section>

          <Section title="5. Purpose Limitation and Use of Personal Data">
            <p>Personal data is collected or processed solely for explicit, specified or legitimate purposes, including calculation or display of the Beauty Health Index, generation of personalized insights or reports, longitudinal tracking of aesthetic health metrics, user initiated data sharing, service operation or security, anonymized statistical analysis, research validation as well as compliance with legal obligations.</p>
            <p>Personal data is not processed for purposes incompatible with those described in this Privacy Policy.</p>
          </Section>

          <Section title="6. Legal Basis for Processing">
            <p>Under the GDPR, BHI processes personal data on the following legal bases.</p>
            <p>Explicit consent pursuant to Article 9(2)(a) GDPR for processing biometric or health related data.</p>
            <p>Performance of a contract pursuant to Article 6(1)(b) GDPR where processing is necessary to provide subscribed Services.</p>
            <p>Compliance with legal obligations pursuant to Article 6(1)(c) GDPR.</p>
            <p>Legitimate interests pursuant to Article 6(1)(f) GDPR, strictly limited to platform security, fraud prevention or service integrity, only where such interests do not override user rights.</p>
          </Section>

          <Section title="7. Explicit Consent and Withdrawal">
            <p>Prior to any facial scan or biometric processing, users must provide explicit, informed or affirmative consent. Consent is purpose specific. It may be withdrawn at any time through account settings or by contacting BHI. Withdrawal of consent does not affect the lawfulness of processing carried out prior to withdrawal. It may result in loss of access to biometric dependent features.</p>
          </Section>

          <Section title="8. Artificial Intelligence, Model Improvement or Scientific Research">
            <p>With separate explicit opt in consent, anonymized or aggregated data may be used to validate algorithms, improve model accuracy, conduct internal research or support scientific publications. Such processing excludes identifiable personal data or raw facial images. Re identification of anonymized datasets is strictly prohibited.</p>
            <p>Participation in research or model improvement is voluntary. It may be withdrawn at any time without affecting core Service access.</p>
          </Section>

          <Section title="9. Data Sharing and Disclosure">
            <p>BHI does not sell personal data.</p>
            <p>Personal data may be disclosed only to service providers acting as data processors under binding contractual obligations, to competent authorities where required by law or to clinics or professionals solely upon explicit user request or authorization. All disclosures are limited to the minimum data necessary.</p>
          </Section>

          <Section title="10. Clinics and Professional Access">
            <p>Where users elect to share data with clinics or professionals, such sharing is initiated by the user. It is limited to the scope of consent granted. Clinics act as independent data controllers with respect to any data received. BHI does not control, supervise or assume responsibility for third party processing activities.</p>
            <p>Users may revoke professional access at any time.</p>
          </Section>

          <Section title="11. International Data Transfers">
            <p>Where personal data is transferred outside the European Union, appropriate safeguards are implemented, including Standard Contractual Clauses approved by the European Commission or equivalent lawful mechanisms.</p>
          </Section>

          <Section title="12. Data Retention and Erasure">
            <p>Personal data is retained only for as long as necessary to fulfill the purposes described in this Privacy Policy, provide the Services, comply with legal obligations or resolve disputes.</p>
            <p>Users may request deletion of their account or associated data, subject to mandatory legal retention requirements.</p>
          </Section>

          <Section title="13. Data Security and Risk Acknowledgement">
            <p>BHI implements technical or organizational measures designed to protect personal data, including encryption, access controls, monitoring or periodic security reviews. While BHI employs reasonable safeguards, no system can be guaranteed to be completely secure. Users acknowledge or accept residual risk.</p>
          </Section>

          <Section title="14. Data Subject Rights">
            <p>Users may exercise rights of access, rectification, erasure, restriction, portability or objection in accordance with applicable law. Requests may be submitted using the contact information below.</p>
          </Section>

          <Section title="15. Changes to This Privacy Policy">
            <p>BHI reserves the right to amend this Privacy Policy at any time. Material changes will be communicated through the Services. Continued use following changes constitutes acceptance of the updated Policy.</p>
          </Section>

          <Section title="16. Contact Information">
            <p>Privacy related inquiries, requests or complaints may be submitted to <a className="underline" href="mailto:info@beautyhealthindex.com">info@beautyhealthindex.com</a>.</p>
          </Section>
        </div>
      </article>
    </SiteShell>
  );
}
