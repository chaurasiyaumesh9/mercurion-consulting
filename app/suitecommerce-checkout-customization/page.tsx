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

const PAGE_URL = "https://mercurionconsulting.com/suitecommerce-checkout-customization";
const PAGE_TITLE = "SuiteCommerce Checkout Customization Services | Mercurion";
const PAGE_DESCRIPTION =
  "Hire a developer for SuiteCommerce checkout customization: custom fields, steps and modules, built as extensions for US brands and agencies. Billed hourly.";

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
const CONFIGURE_FIRST = `${ORACLE}/article_163657338975.html`;
const FLOWS = `${ORACLE}/section_4465847415.html`;
const EXPERIENCE = `${ORACLE}/section_0319041636.html`;
const FIELDS = `${ORACLE}/subsect_1532520157.html`;
const FIELD_SETUP = `${ORACLE}/subsect_1532520234.html`;
const COMPONENTS = `${ORACLE}/section_163215257564.html`;
const CUSTOMIZE = `${ORACLE}/section_4461326114.html`;

const linkStyle =
  "font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors";

const settings = [
  {
    want: "A different order for shipping, billing and payment",
    how: "The Checkout Steps setting offers Standard, One Page and Billing First flows, set per domain.",
    href: FLOWS,
    source: "Oracle: checkout flows",
  },
  {
    want: "Shoppers skip the login or register page",
    how: "The Skip Checkout Login setting. Oracle lists limits with One Page Checkout and Multiple Ship To.",
    href: EXPERIENCE,
    source: "Oracle: checkout experience settings",
  },
  {
    want: "The normal site header and footer in checkout",
    how: "The Use Standard Header and Footer setting, on SuiteCommerce and on SCA Aconcagua or later.",
    href: EXPERIENCE,
    source: "Oracle: header and footer setting",
  },
  {
    want: "An extra field such as a PO reference, date or delivery note",
    how: "A custom transaction body field shown by the SC Custom Fields extension, with its position set in configuration.",
    href: FIELD_SETUP,
    source: "Oracle: custom fields in checkout",
  },
];

const builds = [
  {
    title: "Steps and modules",
    description:
      "Adding, removing or reordering checkout steps, and placing your own module inside a step.",
  },
  {
    title: "Rules for who sees what",
    description:
      "Showing a message, field or option only for certain carts, customers or shipping addresses.",
  },
  {
    title: "Order data in NetSuite",
    description:
      "Making what the shopper enters usable on the sales order, with SuiteScript where the back office needs to act on it.",
  },
  {
    title: "Shipping in checkout",
    description:
      "Delivery options that do not appear, and live carrier rates such as ShipHawk.",
  },
  {
    title: "Taking over old checkout code",
    description:
      "Reading customizations left by an earlier developer, then fixing them or moving them into extensions.",
  },
  {
    title: "Checkout look and layout",
    description:
      "Template and Sass changes in your theme, when the flow is right but the pages are hard to use.",
  },
];

const problems = [
  {
    title: "The field type is not supported",
    description:
      "The SC Custom Fields extension handles transaction body fields of type checkbox, date, text area, long text and free-form text. A dropdown, or a field on a line item, needs other work.",
  },
  {
    title: "The field is not set up for the web store",
    description:
      "Oracle requires the Web Store and Sale boxes on the field's Applies To subtab. A field marked Mandatory on the record is required on all your domains.",
  },
  {
    title: "One domain behaves differently",
    description:
      "Checkout flow is set per domain, so a change made on one domain does not have to appear on another. Check each one.",
  },
  {
    title: "Settings that change each other",
    description:
      "Multiple Ship To changes the checkout flow. With Skip Checkout Login and One Page Checkout together, invoice is not available as a payment option.",
  },
  {
    title: "Several extensions touch checkout",
    description:
      "An extension from one developer can move or hide what another expects. We suggest testing with all active extensions on, not one alone.",
  },
  {
    title: "Only one kind of shopper was tested",
    description:
      "Guests, logged-in customers and business accounts on terms can see different steps. Test each one you sell to.",
  },
];

const processSteps = [
  {
    title: "1. Review",
    description:
      "We check your release, checkout settings, active extensions and theme, and say what can be configured without code.",
  },
  {
    title: "2. Plan",
    description:
      "We write down each checkout change, how it will be built, and the starting hours before work begins.",
  },
  {
    title: "3. Build and test",
    description:
      "We build in your sandbox and place test orders, then check the sales orders in NetSuite.",
  },
  {
    title: "4. Release",
    description:
      "We deploy and activate the extension for your domain, then check a live checkout with you.",
  },
];

const needs = [
  "What the shopper should see or do, in your words or as a screenshot",
  "Your product and release: SuiteCommerce, or SuiteCommerce Advanced and its version",
  "The store URL, and a sandbox role that can see website configuration and deploy code",
  "Which shoppers check out: guests, account customers, or both",
  "Where the new information should end up in NetSuite and who uses it",
  "A contact who can place test orders and approve the result",
];

const guides = [
  {
    title: "SuiteCommerce checkout errors and Oracle's patches",
    href: "/blogs/suitecommerce-checkout-errors",
  },
  {
    title: "Guest checkout and the NOT ALLOWED error",
    href: "/blogs/suitecommerce-guest-checkout-not-allowed",
  },
  {
    title: "Live ShipHawk rates in SuiteCommerce checkout",
    href: "/blogs/shiphawk-live-rates-suitecommerce-checkout",
  },
  {
    title: "Free shipping rules in SuiteCommerce",
    href: "/blogs/suitecommerce-free-shipping-rules",
  },
  {
    title: "How SuiteCommerce extensions are built and deployed",
    href: "/blogs/suitecommerce-extensions",
  },
];

const faqs = [
  {
    question: "Can you customize checkout on SuiteCommerce, not only SuiteCommerce Advanced?",
    answer:
      "Yes. Many changes are made through configuration, themes and extensions. Oracle's Checkout extensibility component can add, remove and reorder steps and modules.",
  },
  {
    question: "Can you add a custom field to SuiteCommerce checkout?",
    answer:
      "Yes. For checkbox, date and text fields on the transaction body, the SC Custom Fields extension may be enough with configuration only. Other field types or line-level fields need development.",
  },
  {
    question: "Can SuiteCommerce checkout be a single page?",
    answer:
      "NetSuite includes a One Page flow, which puts shipping, delivery, payment and billing on one page, followed by a review page. A layout beyond that is custom work, and we check what your release supports first.",
  },
  {
    question: "How long does a checkout change take?",
    answer:
      "It depends on the change and on the code already in your store. Many SuiteCommerce projects take about two weeks. We agree the starting hours after reviewing your request.",
  },
  {
    question: "Can our agency hire you for a client's checkout?",
    answer:
      "Yes. We do white-label work for US NetSuite agencies, including SuiteCommerce checkout changes, under your brand.",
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
          Discuss your checkout change
        </Link>
        <Link
          href="/case-studies"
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

export default function SuiteCommerceCheckoutPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "SuiteCommerce Checkout Customization",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "SuiteCommerce Development",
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
              Custom fields · Checkout steps · Extensions · Themes
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              Hire a SuiteCommerce Developer for Checkout Customization
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              We change SuiteCommerce and SuiteCommerce Advanced checkouts: new fields, different steps, your own modules and the order data behind them. We are an India-based consultancy working with US brands and US NetSuite agencies, led by founder Umesh Chaurasiya, who has 8+ years of experience.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="suitecommerce_checkout_hero" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Can you configure it instead of building it?
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Often, part of a checkout request is already a setting. Oracle advises{" "}
              <a href={CONFIGURE_FIRST} className={linkStyle}>configuring before customizing</a>
              , and we check these first.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {settings.map((item) => (
                <article key={item.want} className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col gap-2">
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F]">
                    {item.want}
                  </h3>
                  <p className="text-[#12201F] text-[16px] md:text-[17px] leading-relaxed">
                    {item.how}
                  </p>
                  <a href={item.href} className={`min-h-11 inline-flex items-center self-start ${linkStyle}`}>
                    {item.source}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Checkout work we take on
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              When settings are not enough, Oracle&apos;s{" "}
              <a href={COMPONENTS} className={linkStyle}>Checkout extensibility component</a>
              {" "}lets an extension add, remove and reorder steps, and add or remove modules in a step. This is the work we do around it.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {builds.map((item) => (
                <article key={item.title} className="bg-white rounded-xl border border-[#D5E5E3] p-7">
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#12201F] text-[16px] md:text-[17px] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-5">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              SuiteCommerce or SuiteCommerce Advanced?
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              On SuiteCommerce, checkout changes go into configuration, your theme and extensions. SuiteCommerce Advanced also gives you the source code, which is why older stores often carry checkout changes made in custom modules.
            </p>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Oracle&apos;s{" "}
              <a href={CUSTOMIZE} className={linkStyle}>checkout customization guide</a>
              {" "}says to use the custom module method only on Kilimanjaro or earlier. From Aconcagua on, the best practice is the theme and extension tools. It also says{" "}
              <a href={FLOWS} className={linkStyle}>releases before Vinson</a>
              {" "}need advanced customization to use a different checkout flow. So the release decides a lot about the effort. If yours is old, read about{" "}
              <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkStyle}>what an SCA upgrade can break</Link>
              {" "}before you add more to it.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What usually goes wrong in checkout changes
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Check these before you agree a design. The field rules come from Oracle&apos;s page on{" "}
              <a href={FIELDS} className={linkStyle}>creating custom fields for checkout</a>
              .
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {problems.map((item) => (
                <article key={item.title} className="bg-white rounded-xl border border-[#D5E5E3] p-7">
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#12201F] text-[16px] md:text-[17px] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              How a checkout project runs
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

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we need from you
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {needs.map((item) => (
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
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-3">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              How we work with you
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              We work on an hourly basis, for one checkout change or for ongoing support. We are an India-based consultancy, and we usually reply within 24 to 48 hours. For wider store work, see our{" "}
              <Link href="/services/suitecommerce-development" className={linkStyle}>SuiteCommerce development</Link>
              {" "}service. If checkout is broken today, start with{" "}
              <Link href="/services/suitecommerce-support" className={linkStyle}>SuiteCommerce support</Link>
              . Agencies can read about{" "}
              <Link href="/netsuite-agency-partner" className={linkStyle}>white-label work</Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 border-b border-[#EEF7F6]">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Checkout guides we have written
            </h2>
            <ul className="flex flex-col gap-1">
              {guides.map((guide) => (
                <li key={guide.href}>
                  <Link
                    href={guide.href}
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    {guide.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/blogs"
              className="self-start min-h-11 inline-flex items-center font-medium text-[#12201F] underline hover:text-[#0F3D3E]"
            >
              All guides
            </Link>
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
              Discuss your checkout change
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Tell us what checkout should do in the contact form. You can also reach us directly by phone or email.
            </p>
            <ContactCtaLinks location="suitecommerce_checkout_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
