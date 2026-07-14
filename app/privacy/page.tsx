import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";
import { CONSENT_POLICY_VERSION } from "@/lib/consent";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Privacy & Cookie Policy",
  description:
    "How Collections Cloud collects, uses and protects personal data, your rights under UK GDPR, and how cookies are used on this site — including how to change your consent at any time.",
  path: "/privacy",
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-brand-900">{title}</h2>
      <div className="mt-3 space-y-3 text-base leading-7 text-brand-800">{children}</div>
    </section>
  );
}

const cookieCategories = [
  {
    name: "Functional",
    always: true,
    purpose:
      "Strictly necessary for a service you explicitly request — remembering your cookie choices (cc_consent) and submitting forms. Cannot be switched off.",
  },
  {
    name: "Preferences",
    always: false,
    purpose:
      "Stores choices that are not strictly necessary but improve your experience, such as display preferences.",
  },
  {
    name: "Statistics",
    always: false,
    purpose:
      "Aggregated analytics that help us understand how the site is used so we can improve it. Only set after you opt in.",
  },
  {
    name: "Marketing",
    always: false,
    purpose:
      "Used to build interest profiles and measure advertising across websites. Only set after you opt in.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy & Cookie Policy"
        intro={`How ${site.legalName} collects, uses and protects your data — and how you stay in control. Policy version ${CONSENT_POLICY_VERSION}.`}
      />
      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 lg:px-8">
        <Section title="Who we are">
          <p>
            {site.legalName} (Company Number {site.companyNumber}) is the data
            controller for personal data collected through this website. We are
            registered with the Information Commissioner&apos;s Office (ICO),
            reference {site.icoReference}. You can contact us at{" "}
            <a href={`mailto:${site.email}`} className="underline hover:text-brand-500">
              {site.email}
            </a>{" "}
            or by post at {site.address.street}, {site.address.locality},{" "}
            {site.address.region}, {site.address.postalCode}.
          </p>
        </Section>

        <Section title="What we collect and why">
          <p>
            <strong>Free trial and contact requests.</strong> When you request
            a free trial we collect your name, business email address and
            company name, together with the page you converted from and, where
            present, campaign parameters (UTM). We use this data to set up and
            deliver the service you requested — the lawful basis is taking
            steps at your request prior to entering into a contract (UK GDPR
            Art. 6(1)(b)). We only send you marketing if you have separately
            consented to it.
          </p>
          <p>
            <strong>Consent records.</strong> When you make a choice in the
            cookie banner we record that decision (which categories, when, and
            which policy version you saw) to meet our accountability
            obligations. This record uses an anonymous visitor identifier, not
            your name.
          </p>
          <p>
            <strong>Rate-limiting data.</strong> To protect our forms from
            abuse we process a salted, one-way hash of your IP address. The raw
            IP address is never stored.
          </p>
          <p>
            <strong>Service delivery data.</strong> Where we provide debt
            recovery services, we process personal data as described in our{" "}
            <a href="/terms" className="underline hover:text-brand-500">
              Terms &amp; Conditions
            </a>
            , including tracing, verification and credit reporting, in
            accordance with UK GDPR.
          </p>
        </Section>

        <Section title="Data protection principles">
          <p>In line with data protection legislation, we ensure that:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Personal data is used lawfully, fairly and transparently.</li>
            <li>Data is collected only for specific purposes.</li>
            <li>We keep only the necessary amount of data.</li>
            <li>Data is accurate and up to date.</li>
            <li>Personal information is securely stored and protected.</li>
            <li>Data is disposed of securely when no longer needed.</li>
          </ul>
        </Section>

        <Section title="Who we share data with">
          <p>
            We share personal data with third parties only when legally
            required, or when necessary to deliver a service you have requested
            (for example, our payment processor Stripe, or enforcement partners
            where you instruct a case). We never sell personal data.
          </p>
        </Section>

        <Section title="How long we keep your information">
          <p>
            We will not retain your data longer than necessary for the purposes
            described above, and we securely dispose of outdated records.
          </p>
        </Section>

        <Section title="Cookies on this site">
          <p>
            We use a consent-first model: no tracking scripts load until you
            explicitly opt in via the cookie banner. Your choice is stored in a
            first-party cookie (<code>cc_consent</code>) for up to 12 months.
            The categories are:
          </p>
          <div className="overflow-x-auto rounded-2xl border border-brand-100">
            <table className="w-full min-w-[560px] bg-white text-sm">
              <thead>
                <tr className="bg-brand-50 text-left">
                  <th scope="col" className="p-3 font-semibold text-brand-900">Category</th>
                  <th scope="col" className="p-3 font-semibold text-brand-900">Status</th>
                  <th scope="col" className="p-3 font-semibold text-brand-900">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {cookieCategories.map((c) => (
                  <tr key={c.name} className="border-t border-brand-50 align-top">
                    <th scope="row" className="p-3 text-left font-medium text-brand-900">
                      {c.name}
                    </th>
                    <td className="p-3 text-brand-800">
                      {c.always ? "Always active" : "Opt-in only"}
                    </td>
                    <td className="p-3 text-brand-800">{c.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            You can change or withdraw your consent at any time using the
            &quot;Cookie settings&quot; link in the footer of every page.
            Withdrawing consent is as easy as giving it.
          </p>
        </Section>

        <Section title="Your rights under UK GDPR">
          <ul className="list-disc space-y-1 pl-6">
            <li>Access the information we hold about you.</li>
            <li>Request corrections to inaccurate data.</li>
            <li>Request deletion of your records.</li>
            <li>Restrict processing while objections are reviewed.</li>
            <li>Request data transfer to another service provider.</li>
            <li>Object to data usage, including profiling.</li>
          </ul>
          <p>
            To exercise any of these rights, email{" "}
            <a href={`mailto:${site.email}`} className="underline hover:text-brand-500">
              {site.email}
            </a>
            . You also have the right to lodge a complaint with the ICO
            (ico.org.uk).
          </p>
        </Section>

        <Section title="CCTV and body-worn cameras">
          <p>
            For security and crime prevention, Collections Cloud&apos;s
            enforcement partners may use CCTV and body-worn cameras. Footage is
            only disclosed when required by law.
          </p>
        </Section>
      </div>
    </>
  );
}
