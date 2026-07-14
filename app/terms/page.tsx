import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Terms and Conditions | User Agreement",
  description:
    "Terms and conditions for use of the Collections Cloud website and services, including billing, refunds, litigation costs and our Modern Slavery Statement.",
  path: "/terms",
});

/* Legal copy carried over from the previous site — content owned by
 * Collections Cloud LTD. Do not reword without sign-off from the company. */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-brand-900">{title}</h2>
      <div className="mt-3 space-y-3 text-base leading-7 text-brand-800">{children}</div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms & Conditions"
        intro="Please read these terms carefully. By accessing and using collectionscloud.org you agree to the Terms & Conditions and Modern Slavery Statement set out below."
      />
      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 lg:px-8">
        <Section title="Terms and conditions for use of this website">
          <p>
            These Terms and Conditions govern your use (&quot;the User&quot;) of the
            Collections Cloud (&quot;Provider&quot;) website located at
            www.collectionscloud.org (&quot;the Website&quot;). By accessing and using
            the Website, the User agrees to be bound by these Terms and
            Conditions.
          </p>
          <p>
            The User may not access, display, use, download and/or otherwise
            copy or distribute content found on the Website for marketing or
            other purposes without the consent of the Provider.
          </p>
          <p>
            Collections Cloud is not a debt collection or enforcement agency,
            but an intermediary platform which provides easy, affordable access
            to invoice recovery solutions via one of our trusted partners, on a
            one-time or subscription basis.
          </p>
        </Section>

        <Section title="Electronic communications">
          <p>
            By using this Website or communicating with the Provider by
            electronic means, the User consents and acknowledges that all
            agreements, notices, disclosures or any other communications
            satisfy any legal requirement, including the requirement that such
            communications should be in writing.
          </p>
        </Section>

        <Section title="E-commerce and privacy">
          <p>
            The Website offers financial collection services online or by
            telephone. The use of any service purchased from this Website is at
            the purchaser&apos;s risk. The buyer/user indemnifies and protects the
            Provider against any loss, injury or damages resulting from the use
            of any services on the Website.
          </p>
          <p>
            The private information required for the execution of services
            ordered through the Website will be stored and used in accordance
            with the General Data Protection Regulations (GDPR). Where
            applicable, only the necessary information will be shared with
            third parties that provide the services. See our{" "}
            <a href="/privacy" className="underline hover:text-brand-500">
              Privacy &amp; Cookie Policy
            </a>{" "}
            for full details.
          </p>
          <p>
            The Provider does not retain payment card details under any
            circumstances.
          </p>
        </Section>

        <Section title="Online payment — Stripe payments gateway">
          <p>
            All online credit and debit card payments are processed by Stripe
            Payments. Cardholders can visit stripe.com to view Stripe&apos;s
            security policies. Payments to Stripe are for Collections Cloud
            platform service fees only, processed in line with all relevant UK
            regulations and legislation.
          </p>
        </Section>

        <Section title="Billing, refund and return policy">
          <p>
            The initial payment made via the Collections Cloud platform is
            exclusive of any fees charged by our partners and covers only the
            use of the Collections Cloud service (platform fees). This payment
            is retained by Collections Cloud and will not be transferred to our
            partners or used as part of any debt recovery activities.
          </p>
          <p>
            Our partners will contact you for approval in the event of any
            additional legal charges being levied, should a case reach that
            stage. You will be invoiced in advance for any associated legal
            costs for CCJ or High Court Writ progression.
          </p>
          <p>
            Services are subject to availability. If a service is unavailable
            or cannot be provided, the Provider will issue a full refund within
            30 days. If the client cancels an order or instruction, a 10%
            administration charge applies.
          </p>
        </Section>

        <Section title="Litigation costs">
          <p>
            Where there are statutory court costs involved in litigation,
            Collections Cloud will notify clients of these costs prior to the
            commencement of any action. Clients are liable for all statutory
            costs and an invoice will be issued — and must be paid in full — in
            advance of the commencement of any action.
          </p>
        </Section>

        <Section title="Tracing and verification of information">
          <p>
            We use your personal information, as well as data from tracing
            providers and publicly available sources, to verify identity and
            ensure current contact information. Any updated contact details or
            other relevant information gathered during tracing may be shared
            with our client who is the original creditor.
          </p>
        </Section>

        <Section title="Credit reporting and propensity-to-pay scoring">
          <p>
            To help manage accounts and make informed decisions, we may obtain
            credit information from credit reporting agencies or other data
            providers. This data is used to create a propensity-to-pay score
            used in automated decision-making regarding payment plans and
            account handling. This information is not shared with third parties
            except as required by law or with a creditor under a prior signed
            agreement, specifically to assist in the collection of monies owed
            to that creditor.
          </p>
        </Section>

        <Section title="Copyright & intellectual property">
          <p>
            The Provider and its affiliates own the copyright and intellectual
            property rights to all content on the Website, including text,
            images and software. No licence or other rights are granted except
            as explicitly stated in these Terms and Conditions.
          </p>
        </Section>

        <Section title="Choice of law">
          <p>
            This Website is operated from the United Kingdom. These Terms and
            Conditions are governed by the laws of England and Wales, and any
            disputes shall be resolved within its courts.
          </p>
        </Section>

        <Section title="Limitation of liability">
          <p>
            The Website and all content are provided &quot;as is&quot; and may contain
            inaccuracies. The Provider does not guarantee availability,
            accuracy or completeness, and is not responsible for any damages
            resulting from the use or inability to use the Website or its
            services.
          </p>
        </Section>

        <Section title="Updates to terms and conditions">
          <p>
            The Provider reserves the right to change, modify, add or delete
            parts of these Terms and Conditions at any time. Updates take
            effect upon being posted on the Website.
          </p>
        </Section>

        <Section title="Modern Slavery Statement">
          <p>
            This statement is made pursuant to Section 54(1) of the Modern
            Slavery Act 2015 and outlines the steps {site.legalName} takes to
            ensure modern slavery or human trafficking is not taking place
            within our business or supply chains.
          </p>
          <p>
            We work with UK-based suppliers who provide IT infrastructure,
            professional services and operational support. We assess the risk
            of modern slavery in our operations as low due to our UK-based
            supplier network, the professional nature of our services and
            direct employment of staff under UK law. Our internal policies
            include a Code of Conduct, supplier vetting against the Modern
            Slavery Act, a whistleblowing policy and fair recruitment
            practices. We review these policies annually and provide awareness
            training for employees and management.
          </p>
        </Section>

        <p className="mt-10 text-sm text-brand-700">
          {site.legalName} — Company Number {site.companyNumber} · VAT{" "}
          {site.vatNumber} · ICO Reference {site.icoReference} ·{" "}
          {site.address.street}, {site.address.locality}, {site.address.region},{" "}
          {site.address.postalCode}
        </p>
      </div>
    </>
  );
}
