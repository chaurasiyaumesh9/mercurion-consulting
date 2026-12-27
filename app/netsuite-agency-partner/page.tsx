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
  "https://mercurionconsulting.com/netsuite-agency-partner";
const PAGE_TITLE = "White-Label SuiteCommerce & SuiteScript Agency | Mercurion";
const PAGE_DESCRIPTION =
  "White-label SuiteCommerce and SuiteScript agency for US NetSuite agencies. We build under your brand, hourly: one project, weekly hours or ongoing support.";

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
    images: [
      {
        url: "https://mercurionconsulting.com/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: "https://mercurionconsulting.com/og-image.webp",
        alt: "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
      },
    ],
  },
};

const agencyNeeds = [
  "A client project needs SuiteCommerce or SuiteScript skills your team does not have free",
  "A client's store has problems that need a specialist",
  "A client has older scripts to move to SuiteScript 2.1",
  "A client needs ongoing support after go-live",
];

const capabilities = [
  "SuiteCommerce and SuiteCommerce Advanced: customization, themes, extensions and checkout",
  "SuiteScript 2.x, including 2.1 migration, Suitelets and RESTlets",
  "Integrations, including live ShipHawk shipping rates in checkout",
  "Order splitting, preorders and backorders",
];

const suiteScriptWork = [
  "New scripts: user event, client, scheduled and map/reduce",
  "Suitelets for custom pages, and RESTlets for connections to other systems",
  "Scripts that stop with usage or time limit errors",
  "Code from a developer who is no longer available",
  "SuiteScript 1.0 and 2.0 scripts that need to move to 2.1",
];

const hireOptions = [
  {
    title: "For one project",
    description:
      "A new extension, a checkout change, a set of scripts or a migration. We agree the scope and starting hours first.",
  },
  {
    title: "For a few hours a week",
    description:
      "Regular help for your team when SuiteCommerce or SuiteScript work comes in, without a full project each time.",
  },
  {
    title: "For ongoing support",
    description:
      "Fixes and small changes for a client's store or scripts after go-live.",
  },
];

const engagementSteps = [
  {
    title: "1. Send the brief",
    description: "What the client needs, and any deadline.",
  },
  {
    title: "2. Agree the scope",
    description: "Hours, communication and release steps, before work starts.",
  },
  {
    title: "3. Build and test",
    description:
      "We work in the sandbox first and report progress as we go.",
  },
  {
    title: "4. Release",
    description: "We support the go-live with your team.",
  },
];

const handover = [
  "Code goes into your repository or your client's NetSuite account, not ours.",
  "Every change is tested in the sandbox before it goes to production.",
  "You get notes on what changed and how to test it, so your team can support it later.",
  "Your agency stays the point of contact. We speak to your client only if you want us to.",
];

const agencyGuides = [
  { href: "/blogs/netsuite-error-codes", label: "NetSuite error codes: what each one means" },
  { href: "/blogs/find-scripts-not-on-suitescript-2-1", label: "Find scripts that are not on SuiteScript 2.1" },
  { href: "/blogs/netsuite-sss-usage-limit-exceeded", label: "SSS_USAGE_LIMIT_EXCEEDED: how to fix it" },
  { href: "/blogs/suitecommerce-advanced-upgrade", label: "SuiteCommerce Advanced upgrade and migration" },
  { href: "/blogs/suitecommerce-gulp-deploy-errors", label: "SuiteCommerce gulp deploy errors" },
  { href: "/blogs/suitecommerce-extension-not-showing", label: "SuiteCommerce extension not showing" },
];

const relatedWork = [
  {
    industry: "Global Logistics & Freight",
    title: "Order splitting at scale",
    summary:
      "Oversized marketplace-channel sales orders needed to be broken into fulfillable child orders at scale. We automated a multi-order workflow that splits large sales orders into child orders for downstream fulfillment using SuiteScript, Map/Reduce, and Order Management.",
  },
  {
    industry: "High-Volume Specialty Retail",
    title: "Live ShipHawk rates in checkout",
    summary:
      "A high-volume specialty retail storefront needed accurate carrier rates during checkout. We integrated ShipHawk through a Scriptable Cart implementation and a SuiteCommerce extension for real-time shipping calculation.",
  },
  {
    industry: "Retail eCommerce",
    title: "Preorders and backorders",
    summary:
      "Mixed carts containing preorder and in-stock products needed to fulfill accurately without manual order intervention. We built configurable preorder and backorder logic using SuiteCommerce Advanced and SuiteScript to separate preordered items from in-stock items at checkout.",
  },
];

const faqs = [
  {
    question: "What is a white-label SuiteScript agency?",
    answer:
      "A team that writes SuiteScript for another NetSuite partner. Your agency sells the project and manages the client, and we build the scripts under your brand.",
  },
  {
    question: "Will our client know you are involved?",
    answer:
      "Only if you want them to. Your agency stays the point of contact, and we speak to the client only when you ask us to.",
  },
  {
    question: "Do you work white label?",
    answer: "Yes. We do the development under your agency's brand.",
  },
  {
    question: "Who does the work?",
    answer:
      "Umesh Chaurasiya, our founder and lead consultant, works on every project himself.",
  },
  {
    question: "How are you priced?",
    answer:
      "Hourly. We agree the scope and starting hours before work begins.",
  },
  {
    question: "Can we start with one small project?",
    answer: "Yes. You can hire us for a single project.",
  },
  {
    question: "Do you take SuiteScript work without SuiteCommerce?",
    answer:
      "Yes. We write, fix and migrate SuiteScript for NetSuite accounts that do not use SuiteCommerce at all.",
  },
  {
    question: "Can a brand hire your SuiteCommerce developers directly?",
    answer:
      "Yes. We also work directly with brands that run SuiteCommerce. The hourly model is the same.",
  },
  {
    question: "What do you need to start?",
    answer:
      "A short brief, sandbox access with the right roles, the code repository if there is one, and a list of integrations.",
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
          Discuss a client project
        </Link>
        <Link
          href="/case-studies"
          className="border border-[#99F6E4] text-white hover:bg-white/10 font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
        >
          See case studies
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

export default function NetSuiteAgencyPartnerPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "White-Label NetSuite Developers for US Agencies",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "White-Label NetSuite Development",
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
              SuiteCommerce · SuiteScript · White label
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              White-Label NetSuite Developers for US Agencies
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              When your agency needs more SuiteCommerce or SuiteScript capacity, we do the development and you keep the client relationship. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="agency_partner_hero" />
            </div>
          </div>
        </section>

        <section className="bg-white pt-16 md:pt-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-4">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What is a white-label SuiteCommerce and SuiteScript agency?
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              <strong>Short answer:</strong> it is a development team that works behind a NetSuite partner. Your agency wins the project and owns the client relationship. We write the SuiteCommerce extensions, themes and SuiteScript, test them in the sandbox and hand them back under your brand. You pay by the hour, only for the work you send.
            </p>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              It suits agencies that sell NetSuite work but do not have a SuiteCommerce or SuiteScript developer free for every project.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              When agencies bring us in
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {agencyNeeds.map((item) => (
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

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we can take on
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {capabilities.map((item) => (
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

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-4">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              White-label SuiteCommerce developers
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              SuiteCommerce work needs two skills together: storefront development and NetSuite. If your team is strong in NetSuite but does not build storefronts every day, we can take the SuiteCommerce part of a client project and work under your brand.
            </p>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              That can be a new extension, a checkout change, theme work, a slow store, or customizations that break on upgrade. We move changes into extensions where we can, so your team can maintain the store after we finish. See what we cover in{" "}
              <Link
                href="/services/suitecommerce-development"
                className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
              >
                SuiteCommerce development
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-5">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              A SuiteScript agency behind your team
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Your consultants know the client and the process. We write the code. Send us the SuiteScript part of a project and we build it, test it in the sandbox and hand it over under your brand. We can take on:
            </p>
            <ul className="max-w-[820px] list-disc pl-6 space-y-2 text-lg text-[#12201F] leading-relaxed">
              {suiteScriptWork.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              See which script type fits which job on our{" "}
              <Link
                href="/services/suitescript-development"
                className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
              >
                SuiteScript development
              </Link>{" "}
              page.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Ways to hire a SuiteCommerce or SuiteScript developer
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {hireOptions.map((option) => (
                <div
                  key={option.title}
                  className="border border-[#D5E5E3] rounded-xl p-6 bg-white"
                >
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    {option.title}
                  </h3>
                  <p className="text-[#12201F] text-[16px] md:text-[17px] leading-relaxed">
                    {option.description}
                  </p>
                </div>
              ))}
            </div>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Still comparing? Our guide on{" "}
              <Link
                href="/blogs/hire-suitecommerce-developer"
                className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
              >
                how to hire a SuiteCommerce developer
              </Link>{" "}
              has questions you can ask anyone, including us.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              How an engagement starts
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {engagementSteps.map((step) => (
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

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              How we hand the work back
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {handover.map((item) => (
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

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-3">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              How we work with you
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              We work on an hourly basis. Use us for one project, a few hours a week, or ongoing support. We are an India-based consultancy, and we agree working hours with you at the start.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Related work
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {relatedWork.map((item) => (
                <article
                  key={item.title}
                  className="bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-medium text-[#4B5F5D]">
                      {item.industry}
                    </p>
                    <h3 className="font-heading text-[21px] font-bold text-[#12201F] mt-2 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-[#12201F] text-[16px] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div>
                    <Link
                      href="/case-studies"
                      className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                    >
                      View case studies
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-5">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Guides your team can use
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Free to share with your developers or your client. They show how we approach common SuiteCommerce and SuiteScript problems.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 max-w-[900px]">
              {agencyGuides.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">
                    <span className="min-h-11 inline-flex items-center">{g.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20 border-b border-[#EEF7F6]">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Related services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <article className="bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    SuiteScript 2.1 Migration Services
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    Audit existing SuiteScript 1.0 and 2.0 scripts, migrate to SuiteScript 2.1, test in a sandbox, and release safely.
                  </p>
                </div>
                <div>
                  <Link
                    href="/services/suitescript-2-1-migration"
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    Explore SuiteScript 2.1 migration
                  </Link>
                </div>
              </article>

              <article className="bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    SuiteCommerce Development
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    Custom SuiteCommerce Advanced storefronts, checkout customization, live shipping rates, and NetSuite integrations.
                  </p>
                </div>
                <div>
                  <Link
                    href="/services/suitecommerce-development"
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    Explore SuiteCommerce development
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
              Have a client project to discuss?
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Send us your requirements through the contact form, or reach out directly by phone or email.
            </p>
            <ContactCtaLinks location="agency_partner_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
