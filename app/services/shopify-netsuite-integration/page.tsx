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
  "https://mercurionconsulting.com/services/shopify-netsuite-integration";
const PAGE_TITLE = "Shopify NetSuite Integration Services | Mercurion";
const PAGE_DESCRIPTION =
  "We connect Shopify and NetSuite with Celigo, NetSuite Connector or custom code, and fix syncs that drop orders, refunds, inventory or tracking numbers.";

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

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const linkClass =
  "font-bold text-[#0F766E] underline underline-offset-4 hover:text-[#0F3D3E] transition-colors";

const services = [
  "New Shopify and NetSuite integrations",
  "Fixes for orders, refunds or fulfillments that stop syncing",
  "Inventory and prices that do not match between the two",
  "Duplicate customers or orders in NetSuite",
  "Moving from one connector to another",
  "NetSuite scripts and workflows that break the sync",
];

const syncs = [
  ["Orders and customers", "Shopify to NetSuite"],
  ["Products, prices and inventory", "NetSuite to Shopify"],
  ["Fulfillments and tracking numbers", "NetSuite to Shopify"],
  ["Refunds", "One direction only, chosen per store"],
];

const choices = [
  [
    "You already use Celigo for other flows",
    "Celigo, so all flows and errors sit in one place",
  ],
  [
    "Standard orders, products and fulfillments",
    "A ready-made connector: Celigo or Oracle's NetSuite Connector",
  ],
  [
    "Unusual rules, records or volumes",
    "A connector plus NetSuite scripts, or a custom integration",
  ],
];

const processSteps = [
  {
    title: "1. Map",
    description:
      "Which records move, in which direction, how often, and which system owns each one.",
  },
  {
    title: "2. Plan",
    description:
      "Connector, mappings, tax, discounts and refunds, with the hours agreed before work starts.",
  },
  {
    title: "3. Build and test",
    description:
      "In a sandbox, with real orders, refunds and partial fulfillments.",
  },
  {
    title: "4. Release",
    description: "Go-live, then a check of the first syncs and their errors.",
  },
];

const faqs = [
  {
    question: "How does Shopify connect to NetSuite?",
    answer:
      "Through a connector or custom code. Orders and customers usually move from Shopify to NetSuite, and inventory, fulfillments and tracking numbers move back to Shopify.",
  },
  {
    question: "Celigo or NetSuite Connector: which is better for Shopify?",
    answer:
      "Both offer a Shopify connector. If you already use Celigo for other systems, it keeps every flow in one place. Otherwise we compare what each one syncs against your orders, refunds and stores before you choose.",
  },
  {
    question: "Can you fix a Shopify integration someone else set up?",
    answer:
      "Yes. We read the sync errors, the mappings and the NetSuite records they touch before we change anything.",
  },
  {
    question: "Can refunds sync both ways between Shopify and NetSuite?",
    answer:
      "Not with NetSuite Connector. Oracle says refunds sync in one direction per account, and for carts like Shopify it recommends refunding in NetSuite and syncing the refund to Shopify.",
  },
  {
    question: "Can one connector handle several Shopify stores?",
    answer:
      "Not with NetSuite Connector. Oracle says each Shopify store needs its own connector, including stores under one Shopify Plus account.",
  },
  {
    question: "Are you a Shopify, Celigo or Oracle partner?",
    answer:
      "No. We are an independent NetSuite consultancy, and we work in your own accounts.",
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
          Discuss your Shopify integration
        </Link>
        <Link
          href="/blogs/shopify-refund-not-syncing-netsuite"
          className="border border-[#99F6E4] text-white hover:bg-white/10 font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
        >
          Read the Shopify refunds guide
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

export default function ShopifyNetSuiteIntegrationPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "Shopify NetSuite Integration Services",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "Shopify NetSuite Integration",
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
              Shopify · NetSuite · Celigo · SuiteScript
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              Shopify NetSuite Integration Services
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              We connect Shopify and NetSuite, and we fix integrations that drop orders, refunds, inventory or tracking numbers. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of NetSuite experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="service_shopify_hero" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What does a Shopify NetSuite integration do?
            </h2>
            <p className="max-w-[820px] bg-[#EEF7F6] rounded-xl p-6 text-lg text-[#12201F] leading-relaxed">
              <strong>Short answer:</strong> it keeps both systems in step. Orders and customers move from Shopify into NetSuite. Products, prices, inventory, fulfillments and tracking numbers move from NetSuite back to Shopify. Refunds sync in one direction, which you choose.
            </p>
            <div className="border border-[#D5E5E3] rounded-xl overflow-hidden max-w-[820px]">
              <table className="w-full text-left text-[16px] md:text-[17px] text-[#12201F]">
                <thead className="bg-[#EEF7F6]">
                  <tr>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      What syncs
                    </th>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      Usual direction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {syncs.map(([what, direction]) => (
                    <tr key={what} className="border-t border-[#D5E5E3] align-top">
                      <th scope="row" className="p-4 font-medium">
                        {what}
                      </th>
                      <td className="p-4">{direction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Oracle lists these flows in its <a href={`${ORACLE}/section_162886247923.html`} className={linkClass}>best practices for order sync</a> and its <a href={`${ORACLE}/section_1018024034.html`} className={linkClass}>default Shopify mappings</a>. Your setup may differ.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we do for Shopify and NetSuite
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((item) => (
                <li
                  key={item}
                  className="border border-[#D5E5E3] rounded-xl p-6 bg-white flex items-start gap-3"
                >
                  <Check
                    className="w-5 h-5 shrink-0 mt-1 text-[#0F766E]"
                    aria-hidden="true"
                  />
                  <span className="text-[17px] font-medium text-[#12201F] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Which connector should you use?
            </h2>
            <div className="border border-[#D5E5E3] rounded-xl overflow-hidden">
              <table className="w-full text-left text-[16px] md:text-[17px] text-[#12201F]">
                <thead className="bg-[#EEF7F6]">
                  <tr>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      Your situation
                    </th>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      Usual starting point
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {choices.map(([situation, start]) => (
                    <tr
                      key={situation}
                      className="border-t border-[#D5E5E3] align-top"
                    >
                      <th scope="row" className="p-4 font-medium">
                        {situation}
                      </th>
                      <td className="p-4">{start}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              If a connector already runs your store, we start by fixing it. We only suggest a switch or custom code when it is clearly simpler to run. Our guide{" "}
              <Link href="/blogs/celigo-vs-netsuite-connector-shopify" className={linkClass}>
                Celigo vs NetSuite Connector for Shopify
              </Link>{" "}
              compares the two in detail. Still choosing a platform? See{" "}
              <Link href="/blogs/suitecommerce-vs-shopify-netsuite" className={linkClass}>
                SuiteCommerce vs Shopify
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What usually needs attention
            </h2>
            <ul className="max-w-[820px] flex flex-col gap-4 text-lg text-[#12201F] leading-relaxed list-disc pl-6">
              <li>
                <strong>Refunds.</strong> With NetSuite Connector, refunds sync one way per store. For Shopify, Oracle recommends refunding in NetSuite and syncing to Shopify (<a href={`${ORACLE}/section_163890046080.html`} className={linkClass}>refunds and exchanges</a>). Our <Link href="/blogs/shopify-refund-not-syncing-netsuite" className={linkClass}>Shopify refunds guide</Link> covers the common errors.
              </li>
              <li>
                <strong>Duplicate customers.</strong> NetSuite Connector matches customers by name or company and email. When several records match, it uses the oldest one, so duplicates in NetSuite cause wrong matches.
              </li>
              <li>
                <strong>Tax and discounts.</strong> Oracle&apos;s advice is to let NetSuite calculate tax and then update the rate to the one the store charged, and to post discounts to one discount item, so the order totals match.
              </li>
              <li>
                <strong>Several stores.</strong> Each Shopify store needs its own NetSuite Connector, even under one Shopify Plus account (<a href={`${ORACLE}/section_163300701450.html`} className={linkClass}>Shopify Connector FAQ</a>).
              </li>
              <li>
                <strong>Wholesale prices.</strong> NetSuite Connector syncs Shopify wholesale prices as the regular price with a discount, not as a lower price.
              </li>
              <li>
                <strong>Extra rules.</strong> NetSuite Connector does not add items to orders. Rules like that need a workflow or a script in NetSuite.
              </li>
              <li>
                <strong>Item groups.</strong> Orders with item groups can reach NetSuite with the wrong prices. See our <Link href="/blogs/netsuite-item-group-wrong-prices" className={linkClass}>item group prices guide</Link>.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-4">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              Why the NetSuite side matters
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              A Shopify order does not stop at the connector. When it becomes a sales order, every script and workflow on that record runs too. If one of them is slow or fails, the order fails, even though the connector looks fine. We work in SuiteScript every day, so we check both sides.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              How we work
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {processSteps.map((step) => (
                <li
                  key={step.title}
                  className="border-t-[3px] border-[#0D9488] pt-4"
                >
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
              We work on an hourly basis, for one fix or for ongoing support. We are an India-based consultancy that works with US brands and US NetSuite agencies. We usually reply within 24 to 48 hours.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 border-b border-[#EEF7F6]">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Related services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <article className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    Celigo NetSuite Integration
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    New Celigo flows, and fixes for flows that fail or create duplicates.
                  </p>
                </div>
                <div>
                  <Link
                    href="/services/celigo-netsuite-integration"
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    Explore Celigo integration
                  </Link>
                </div>
              </article>

              <article className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    NetSuite Integrations
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    Shipping, marketing, payment and custom REST integrations with NetSuite.
                  </p>
                </div>
                <div>
                  <Link
                    href="/services/netsuite-integrations"
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    Explore NetSuite integrations
                  </Link>
                </div>
              </article>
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
                  <p className="text-[17px] text-[#12201F] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0F3D3E] text-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6 items-start">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-white">
              Discuss your Shopify integration
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Tell us what should sync, or paste the error you see, in the contact form. You can also reach us directly by phone or email.
            </p>
            <ContactCtaLinks location="service_shopify_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
