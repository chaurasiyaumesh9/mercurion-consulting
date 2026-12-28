import { Check, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { TrackedLink } from "@/app/components/analytics/TrackedLink";
import { Footer } from "@/app/components/layout/Footer";
import { Navigation } from "@/app/components/layout/Navigation";
import {
  getFaqPageSchema,
  getOrganizationServiceSchema,
} from "@/app/lib/structuredData";

const PAGE_URL =
  "https://mercurionconsulting.com/services/suitescript-development";
const PAGE_TITLE = "SuiteScript Development Agency & Services | Mercurion";
const PAGE_DESCRIPTION =
  "SuiteScript development agency for US NetSuite users and partners: new scripts, fixes for slow or failing scripts, Suitelets and RESTlets. Billed hourly.";

const IMAGE = {
  url: "https://mercurionconsulting.com/og-image.webp",
  width: 1200,
  height: 630,
  alt: "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
};

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    siteName: "Mercurion Consulting",
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [{ url: IMAGE.url, alt: IMAGE.alt }],
  },
};

const scriptTypes = [
  ["Something must happen when a record is saved", "User event script"],
  ["A form should check or fill fields while someone types", "Client script"],
  ["Thousands of records need processing", "Map/reduce script"],
  ["A smaller job should run every night", "Scheduled script"],
  ["Staff need a custom page or tool in NetSuite", "Suitelet"],
  ["Another system needs to read or write NetSuite data", "RESTlet"],
];

const fixes = [
  "Scripts that stop with usage or time limit errors",
  "Records that take too long to save",
  "Scripts that create duplicates or skip records",
  "Code from a developer who is no longer available",
  "Integrations that fail because of a script on the record",
  "Scripts that broke after a change to a form, field or role",
];

const work = [
  {
    title: "Large order splitting",
    description:
      "Automated a multi-order workflow that splits large sales orders into child orders for downstream fulfillment, using map/reduce.",
    href: "/blogs/netsuite-split-sales-order",
    link: "Read how to split a sales order",
  },
  {
    title: "Stock checks in the cart",
    description:
      "Inventory validation for the product page, cart and checkout, using SuiteScript and Scriptable Cart.",
    href: "/blogs/suitecommerce-out-of-stock-overselling",
    link: "Read how to stop overselling",
  },
  {
    title: "Gift with purchase",
    description:
      "Built gift-with-purchase logic that adds a promotional item when qualifying cart conditions are met.",
    href: "/blogs/suitecommerce-gift-with-purchase",
    link: "Read the gift with purchase guide",
  },
  {
    title: "Address synchronization",
    description:
      "Automated address synchronization between customer and project records in NetSuite.",
    href: "/#professional-projects",
    link: "See all case studies",
  },
];

const processSteps = [
  {
    title: "1. Understand",
    description:
      "What should happen, on which records, how many of them, and who uses the result.",
  },
  {
    title: "2. Check",
    description:
      "We look for a standard setting, a workflow or an existing script that already does part of it.",
  },
  {
    title: "3. Build and test",
    description:
      "We write in SuiteScript 2.1 and test in your sandbox, including the records that should fail.",
  },
  {
    title: "4. Release",
    description:
      "We deploy to production, watch the first runs and the script log, and hand over the code.",
  },
];

const faqs = [
  {
    question: "What does a SuiteScript development agency do?",
    answer:
      "It writes, fixes and maintains the custom code that runs inside NetSuite: user event, client, scheduled and Map/Reduce scripts, Suitelets and RESTlets. A good one also tests in a sandbox, hands over the code and explains what changed.",
  },
  {
    question: "Do you write scripts in SuiteScript 2.1?",
    answer:
      "Yes. New scripts are written in SuiteScript 2.1. We also maintain older 1.0 and 2.0 scripts and can migrate them.",
  },
  {
    question: "Can you fix a script that another developer wrote?",
    answer:
      "Yes. We read the script, its deployments and its execution log first, then explain the cause before we change anything.",
  },
  {
    question: "Do we need a script or a workflow?",
    answer:
      "If a NetSuite setting or a simple workflow does the job, use that. A script makes sense for complex rules, many records, custom pages or connections to other systems.",
  },
  {
    question: "Can you work as a SuiteScript developer for our agency?",
    answer:
      "Yes. We work with US NetSuite agencies as a white-label SuiteScript team, under your brand.",
  },
  {
    question: "How are you priced?",
    answer:
      "Hourly. We agree the scope and the starting hours before work begins.",
  },
];

function ContactCtaLinks({ location }: { location: string }) {
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex flex-wrap gap-4">
        <Link
          href="/#contact"
          className="bg-[#2DD4BF] text-[#06201F] hover:bg-[#5EEAD4] font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
        >
          Discuss your script
        </Link>
        <Link
          href="/#professional-projects"
          className="border border-[#99F6E4] text-white hover:bg-white/10 font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
        >
          See our case studies
        </Link>
      </div>
      <div className="flex flex-wrap gap-6">
        <TrackedLink
          href="tel:+918407907092"
          eventName="phone_click"
          eventParams={{ link_location: location }}
          className="text-[#99F6E4] hover:text-white transition-colors inline-flex items-center gap-2 min-h-11 py-2 font-medium"
        >
          <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>+91-8407907092</span>
        </TrackedLink>
        <TrackedLink
          href="mailto:contact@mercurionconsulting.com"
          eventName="email_click"
          eventParams={{ link_location: location }}
          className="text-[#99F6E4] hover:text-white transition-colors inline-flex items-center gap-2 min-h-11 py-2 font-medium"
        >
          <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>contact@mercurionconsulting.com</span>
        </TrackedLink>
      </div>
    </div>
  );
}

export default function SuiteScriptDevelopmentPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "SuiteScript Development Agency and Services",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "SuiteScript Development",
  );
  const faqSchema = getFaqPageSchema(faqs);

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Navigation />

      <main>
        <section className="bg-[#0F3D3E] text-white">
          <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-[80px] flex flex-col gap-6">
            <p className="text-[#99F6E4] font-bold text-base md:text-[17px]">
              SuiteScript 2.1 · Suitelets · RESTlets · Map/Reduce
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              SuiteScript Development Agency and Services
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              We write new SuiteScript, and we fix scripts that are slow, fail or no longer match how your business works. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of NetSuite experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="service_suitescript_dev_hero" />
            </div>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What does a SuiteScript development agency do?
            </h2>
            <p className="bg-white border border-[#D5E5E3] rounded-xl p-6 text-[17px] md:text-[18px] text-[#12201F] leading-relaxed">
              <strong>Short answer:</strong> a SuiteScript development agency writes, fixes and maintains the custom code that runs inside NetSuite: scripts that react when a record is saved, scheduled and Map/Reduce jobs, Suitelet pages and RESTlet endpoints for other systems. You get the work done without hiring an in-house NetSuite developer.
            </p>
            <p className="text-[17px] md:text-[18px] text-[#12201F] leading-relaxed">With us, every piece of work comes with:</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "New code written in SuiteScript 2.1",
                "Testing in your sandbox before anything reaches production",
                "The code and short notes on what changed, handed over to you",
                "One person you talk to: Umesh, who also writes the code",
              ].map((item) => (
                <li
                  key={item}
                  className="border border-[#D5E5E3] rounded-xl p-5 bg-white flex items-start gap-3"
                >
                  <Check className="w-5 h-5 shrink-0 mt-1 text-[#0F766E]" aria-hidden="true" />
                  <span className="text-[17px] font-medium text-[#12201F] leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-[17px] md:text-[18px] text-[#12201F] leading-relaxed">
              Are you a NetSuite partner looking for extra SuiteScript hands? See our{" "}
              <Link href="/netsuite-agency-partner" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E]">
                white-label SuiteScript agency
              </Link>{" "}
              page.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we build in SuiteScript
            </h2>
            <div className="border border-[#D5E5E3] rounded-xl overflow-hidden">
              <table className="w-full text-left text-[16px] md:text-[17px] text-[#12201F]">
                <thead className="bg-[#EEF7F6]">
                  <tr>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      What you need
                    </th>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      What we usually build
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {scriptTypes.map(([need, build]) => (
                    <tr key={need} className="border-t border-[#D5E5E3] align-top">
                      <th scope="row" className="p-4 font-medium">
                        {need}
                      </th>
                      <td className="p-4">{build}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Script problems we fix
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fixes.map((item) => (
                <li
                  key={item}
                  className="border border-[#D5E5E3] rounded-xl p-6 bg-white flex items-start gap-3"
                >
                  <Check className="w-5 h-5 shrink-0 mt-1 text-[#0F766E]" aria-hidden="true" />
                  <span className="text-[17px] font-medium text-[#12201F] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Errors we explain in detail:{" "}
              <Link href="/blogs/netsuite-error-codes" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                All NetSuite error codes
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-csv-import-errors" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                CSV import errors
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-unexpected-error" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                UNEXPECTED_ERROR
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-rcrd-has-been-changed" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                RCRD_HAS_BEEN_CHANGED
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-please-enter-values-for" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                Please enter value(s) for
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-dup-entity" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                DUP_ENTITY
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-connection-time-out" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_CONNECTION_TIME_OUT
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-invalid-host-cert" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_INVALID_HOST_CERT
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-invalid-fld-value" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                INVALID_FLD_VALUE
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-invalid-rcrd-type" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                INVALID_RCRD_TYPE
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-invalid-key-or-ref" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                INVALID_KEY_OR_REF
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-record-type-mismatch" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_RECORD_TYPE_MISMATCH
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-rcrd-dsnt-exist" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                RCRD_DSNT_EXIST
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-rcrd-locked-by-wf" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                RCRD_LOCKED_BY_WF
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-usage-limit-exceeded" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_USAGE_LIMIT_EXCEEDED
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-time-limit-exceeded" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_TIME_LIMIT_EXCEEDED
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-request-limit-exceeded" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_REQUEST_LIMIT_EXCEEDED
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-invalid-srch-col" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_INVALID_SRCH_COL
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-invalid-srch-filter" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_INVALID_SRCH_FILTER
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-invalid-srch-column-join" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_INVALID_SRCH_COLUMN_JOIN
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-search-timeout" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_SEARCH_TIMEOUT
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-instruction-count-exceeded" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_INSTRUCTION_COUNT_EXCEEDED
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-sss-invalid-sublist-operation" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_INVALID_SUBLIST_OPERATION
              </Link>
              ,{" "}
              <Link href="/blogs/netsuite-insufficient-permission" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                INSUFFICIENT_PERMISSION
              </Link>{" "}
              and{" "}
              <Link href="/blogs/netsuite-sss-missing-reqd-argument" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_MISSING_REQD_ARGUMENT
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              SuiteScript work we have done
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {work.map((item) => (
                <article
                  key={item.title}
                  className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4"
                >
                  <div>
                    <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[#12201F] text-[16px] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div>
                    <Link href={item.href} className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors">
                      {item.link}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              How we work
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {processSteps.map((step) => (
                <li key={step.title} className="border-t-[3px] border-[#0D9488] pt-4">
                  <strong className="block font-heading text-lg text-[#12201F] mb-1">
                    {step.title}
                  </strong>
                  <p className="text-[#12201F] text-[16px] md:text-[17px] leading-relaxed">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-3">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              How we work with you
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              We work on an hourly basis, for one script or for ongoing support. We are an India-based consultancy that works with US brands and US NetSuite agencies, and we usually reply within 24 to 48 hours.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-4">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Related services
            </h2>
            <div className="flex flex-col items-start">
              <Link href="/services/suitescript-2-1-migration" className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors">
                SuiteScript 2.1 migration
              </Link>
              <Link href="/services/netsuite-integrations" className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors">
                NetSuite integrations
              </Link>
              <Link href="/services/celigo-netsuite-integration" className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors">
                Celigo NetSuite integration
              </Link>
              <Link href="/netsuite-agency-partner" className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors">
                White-label SuiteScript developers for agencies
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[800px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Questions
            </h2>
            <div className="flex flex-col gap-6">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-heading text-[19px] font-bold text-[#12201F] mb-1">
                    {faq.question}
                  </h3>
                  <p className="text-[17px] text-[#12201F] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0F3D3E] text-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6 items-start">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-white">
              Discuss your script
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Tell us what the script should do, or paste the error you see, in the contact form. You can also reach us directly by phone or email.
            </p>
            <ContactCtaLinks location="service_suitescript_dev_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
