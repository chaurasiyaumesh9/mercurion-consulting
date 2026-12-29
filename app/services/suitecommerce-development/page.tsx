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
  "https://mercurionconsulting.com/services/suitecommerce-development";
const PAGE_TITLE = "SuiteCommerce & SuiteCommerce Advanced Developer | Mercurion";
const PAGE_DESCRIPTION =
  "SuiteCommerce and SuiteCommerce Advanced developer for eCommerce brands: custom checkout, shipping rates, order logic and NetSuite integrations.";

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

const deliverables = [
  "Custom development on SuiteCommerce and SuiteCommerce Advanced",
  "Checkout customization",
  "Live shipping rates inside checkout (for example ShipHawk)",
  "Order splitting, preorders and backorders",
  "Theme development",
  "Integrations between SuiteCommerce, NetSuite and third-party systems",
  "Fixing problems on an existing store",
  "Support after go-live",
];

const storeProblems = [
  {
    lead: "Slow pages:",
    detail:
      "Oversized images, a CDN that is not set up correctly, Item Search API calls that ask for more fields than the page needs, and third-party or blocking scripts are the usual causes. We find which ones affect your store and fix them.",
  },
  {
    lead: "Customizations that break on upgrade:",
    detail:
      "When core files are edited directly, or whole files are copied to change one method, every upgrade becomes risky. We move changes into extensions and extend only what needs to change, so upgrades stay manageable.",
  },
  {
    lead: "Slow checkout scripts:",
    detail:
      "Scriptable Cart and user event scripts that run on the website when they only need to run in the back office can slow checkout. We review them and move the work to where it belongs.",
  },
  {
    lead: "SEO page generator problems:",
    detail:
      "A broken SEO page generator can go unnoticed until search traffic drops. We check what search engines actually receive.",
  },
  {
    lead: "Landing pages that need a developer for every change:",
    detail:
      "Hard-coded promotional pages can be rebuilt with CMS page types, so your marketing team can edit them.",
  },
  {
    lead: "Messy category structure:",
    detail:
      "Very deep category trees, products assigned to many categories and saved searches used for navigation slow a store down. We simplify them.",
  },
];

const processSteps = [
  {
    title: "1. Understand",
    description: "Your workflow, store and NetSuite setup.",
  },
  {
    title: "2. Plan",
    description: "Scope, estimate and timeline, agreed before work starts.",
  },
  {
    title: "3. Build",
    description: "Development and testing, with regular updates.",
  },
  {
    title: "4. Release",
    description: "Go-live and production support.",
  },
];

const onboardingChecklist = [
  "Access to your NetSuite sandbox and the right roles",
  "Access to the code repository if there is one",
  "A short description of what you want changed",
  "A list of the integrations the store uses",
];

const relatedWork = [
  {
    industry: "Global Logistics & Freight",
    title: "Order splitting at scale",
    summary:
      "Oversized marketplace-channel sales orders needed to be broken into fulfillable child orders at scale. We automated a multi-order workflow that splits large sales orders into child orders for downstream fulfillment using SuiteScript, Map/Reduce, and Order Management.",
    href: "/#professional-projects",
    linkLabel: "View case studies",
  },
  {
    industry: "High-Volume Specialty Retail",
    title: "Live ShipHawk rates in checkout",
    summary:
      "A high-volume specialty retail storefront needed accurate carrier rates during checkout. We integrated ShipHawk through a Scriptable Cart implementation and a SuiteCommerce extension for real-time shipping calculation.",
    href: "/blogs/shiphawk-live-rates-suitecommerce-checkout",
    linkLabel: "Read the ShipHawk rates guide",
  },
  {
    industry: "Retail eCommerce",
    title: "Preorders and backorders",
    summary:
      "Mixed carts containing preorder and in-stock products needed to fulfill accurately without manual order intervention. We built configurable preorder and backorder logic using SuiteCommerce Advanced and SuiteScript to separate preordered items from in-stock items at checkout.",
    href: "/blogs/suitecommerce-preorders-backorders",
    linkLabel: "Read the preorder guide",
  },
];

const ORACLE_SCA_BUNDLE =
  "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/subsect_1559073362.html";

const platformTable = [
  {
    product: "SuiteCommerce",
    how: "Managed by Oracle and updated automatically.",
    changes: "Themes and extensions only. There is no access to the core source code.",
  },
  {
    product: "SuiteCommerce Advanced",
    how: "An unmanaged bundle in your account. You install new releases yourself.",
    changes: "Themes, extensions and the source code. Core edits must be carried over by hand at each upgrade.",
  },
  {
    product: "SuiteCommerce MyAccount",
    how: "Managed by Oracle and updated automatically.",
    changes: "Themes and extensions for the customer account area.",
  },
];

const developerQuestions = [
  {
    question: "Will this be a theme, an extension or a change to core files?",
    why: "Themes and extensions can be activated again after an upgrade. Core file edits have to be redone by hand.",
  },
  {
    question: "What happens to this change when we upgrade?",
    why: "A clear answer now saves a surprise at the next SuiteCommerce Advanced release.",
  },
  {
    question: "Will it be tested in a sandbox or on a development domain first?",
    why: "Checkout and order changes should never be tried out on the live store.",
  },
  {
    question: "Can you handle the NetSuite side too?",
    why: "Many store problems start in SuiteScript, workflows or the integration, not in the storefront.",
  },
  {
    question: "What do we get at handover?",
    why: "Code in your account, a short note on what changed and how to switch it off, and where each setting lives.",
  },
];

const guides = [
  { href: "/blogs/hire-suitecommerce-developer", label: "How to hire a SuiteCommerce developer", text: "What to check and what to ask before you hire." },
  { href: "/blogs/common-suitecommerce-mistakes", label: "Common SuiteCommerce mistakes", text: "Ten mistakes we see on SuiteCommerce stores, what they cause and how to fix them." },
  { href: "/blogs/suitecommerce-angular-hybrid-frontend", label: "SuiteCommerce with Angular", text: "A hybrid frontend: Angular, React or Vue on SuiteCommerce, with NetSuite as the backend." },
  { href: "/blogs/suitecommerce-vs-shopify-netsuite", label: "SuiteCommerce vs Shopify", text: "Which store platform fits a NetSuite business, and when fixing the sync beats replatforming." },
  { href: "/blogs/suitecommerce-theme-development", label: "SuiteCommerce theme development", text: "How a theme is built from the Base Theme, deployed and activated." },
  { href: "/blogs/suitecommerce-extensions", label: "SuiteCommerce extensions", text: "What is inside an extension, and how to build, deploy and activate one." },
  { href: "/blogs/suitecommerce-item-not-showing", label: "Item not showing on the website", text: "The item, category, stock and search index checks, in order." },
  { href: "/blogs/suitecommerce-customization", label: "SuiteCommerce customization", text: "What you can change without code, and when to use a theme or an extension." },
  { href: "/blogs/suitecommerce-advanced-to-suitecommerce", label: "SCA to SuiteCommerce", text: "Whether to move from SuiteCommerce Advanced, and what happens to your customizations." },
  { href: "/blogs/suitecommerce-gulp-deploy-errors", label: "Gulp deploy errors", text: "The right Node.js version for each release and fixes for common deploy errors." },
  { href: "/blogs/suitecommerce-seo-page-generator", label: "SEO page generator", text: "How Google sees your store, and how to fix partial pages." },
  { href: "/blogs/suitecommerce-checkout-errors", label: "Checkout errors", text: "Known checkout bugs by release and Oracle's patches." },
  { href: "/blogs/suitecommerce-structured-data", label: "Structured data (JSON-LD)", text: "Turn on product schema and check what Google reads." },
  { href: "/blogs/suitecommerce-google-analytics-4", label: "GA4 and Google Tag Manager", text: "Set up GA4 by release and fix wrong ecommerce events." },
  { href: "/blogs/suitecommerce-site-slow", label: "SuiteCommerce site slow", text: "Nine checks to find where a slow store loses time." },
  { href: "/blogs/suitecommerce-advanced-upgrade", label: "SuiteCommerce Advanced upgrade and migration", text: "Every SCA version, what breaks in an upgrade, and how to test it." },
  { href: "/blogs/suitecommerce-extension-not-showing", label: "Extension not showing on the site", text: "Five checks, in order, when an activated extension does not appear." },
  { href: "/blogs/suitecommerce-suitescript-2-1", label: "SuiteCommerce and SuiteScript 2.1", text: "Why Commerce scripts are exempt from the 2.1 deadline, and what still has to move." },
  { href: "/blogs/suitecommerce-preorders-backorders", label: "Preorders and backorders", text: "Selling items before they are in stock without manual order fixes." },
  { href: "/blogs/suitecommerce-out-of-stock-overselling", label: "Out-of-stock and overselling", text: "Why a store sells stock it does not have, and how to stop it." },
  { href: "/blogs/shiphawk-live-rates-suitecommerce-checkout", label: "Live ShipHawk rates in checkout", text: "When the ready-made integration is enough, and when you need a developer." },
  { href: "/blogs/suitecommerce-free-shipping-rules", label: "Free shipping rules", text: "Free shipping by order value, item, location, customer group or coupon." },
  { href: "/blogs/suitecommerce-gift-with-purchase", label: "Gift with purchase", text: "Free gift promotions in SuiteCommerce." },
  { href: "/blogs/suitecommerce-back-in-stock-notifications", label: "Back-in-stock notifications", text: "Setting up the Stock Notifications extension and its email." },
  { href: "/blogs/suitecommerce-cancel-order", label: "Letting customers cancel orders", text: "Why the Cancel Purchase button is missing, and when you need a custom option." },
];

const faqs = [
  {
    question: "What is SuiteCommerce Advanced?",
    answer:
      "NetSuite's eCommerce platform. The storefront reads products, prices, inventory and orders directly from NetSuite.",
  },
  {
    question: "Can you build SuiteCommerce extensions?",
    answer:
      "Yes. We build SuiteCommerce extensions and themes, and we work on SuiteCommerce Advanced source code where an extension cannot reach.",
  },
  {
    question: "Can you customize checkout?",
    answer:
      "Yes. We customize checkout steps, validation, shipping options and order logic.",
  },
  {
    question: "Do you provide support after launch?",
    answer: "Yes. We support the store after go-live.",
  },
  {
    question: "Do you work with agencies?",
    answer:
      "Yes. We can work as a white-label SuiteCommerce developer for a US NetSuite agency.",
  },
  {
    question: "Do you work with US clients from India?",
    answer:
      "Yes. We are based in India and work with US eCommerce brands and US NetSuite agencies. We agree communication, working hours and release steps with you before the work starts.",
  },
  {
    question: "How long does a SuiteCommerce project take?",
    answer:
      "Many projects take around two weeks. It depends on the scope, and we tell you what to expect before we start.",
  },
  {
    question: "How are you priced?",
    answer:
      "We work on an hourly basis. We agree the scope and the hours to start with before work begins.",
  },
  {
    question: "Can you make my slow SuiteCommerce store faster?",
    answer:
      "Yes. We check images, the CDN setup, Item Search API calls, checkout scripts and third-party scripts, and fix what is slowing the store down.",
  },
  {
    question: "Can you fix customizations that break when we upgrade?",
    answer:
      "Yes. We move changes into extensions and extend only what needs to change, so upgrades are easier.",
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
          Book a consultation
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

export default function SuiteCommerceDevelopmentPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "SuiteCommerce Developer for eCommerce Brands",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "SuiteCommerce Advanced Development",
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
              SuiteCommerce Advanced · NetSuite eCommerce
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              SuiteCommerce Advanced Developer for eCommerce Brands
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              We are SuiteCommerce and SuiteCommerce Advanced developers. We build and customize storefronts that run on NetSuite, so checkout, shipping, inventory rules and integrations work the way your business sells. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="service_suitecommerce_hero" />
            </div>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-3">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              What does a SuiteCommerce developer do?
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              <strong>Short answer:</strong> a SuiteCommerce developer changes how a NetSuite web store looks and works. On the storefront that means extensions and themes written in JavaScript, Backbone.js views, Handlebars templates and Sass. On the NetSuite side it means SuiteScript that the store calls for cart, checkout and order logic. The work is deployed with Oracle&apos;s SuiteCommerce developer tools and tested before it reaches the live store.
            </p>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              If you first need help deciding what to build, see our{" "}
              <Link href="/services/suitecommerce-consultant" className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">
                SuiteCommerce consultant
              </Link>{" "}
              page. We do both, so the person who plans the work also writes the code.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we do
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deliverables.map((item) => (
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
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
                Problems we look for on SuiteCommerce stores
              </h2>
              <p className="text-lg text-[#12201F] leading-relaxed">
                Most stores that come to us have one or more of these problems.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {storeProblems.map((problem) => (
                <p
                  key={problem.lead}
                  className="bg-white border border-[#D5E5E3] rounded-xl p-6 text-[16px] md:text-[17px] text-[#12201F] leading-relaxed"
                >
                  <strong className="font-bold text-[#12201F]">
                    {problem.lead}
                  </strong>{" "}
                  {problem.detail}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
                Who it is for
              </h2>
              <p className="max-w-[780px] text-lg text-[#12201F] leading-relaxed">
                eCommerce brands already on NetSuite, and US NetSuite agencies that need a SuiteCommerce developer for a client project. Agencies can read more about our{" "}
                <Link
                  href="/netsuite-agency-partner"
                  className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
                >
                  white-label SuiteCommerce developers
                </Link>
                .
              </p>
            </div>

            <div className="border-t border-[#D5E5E3] pt-8 flex flex-col gap-3">
              <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
                India-based SuiteCommerce developers for US clients
              </h2>
              <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
                We are an India-based SuiteCommerce consultancy that works with US eCommerce brands and US NetSuite agencies. You can hire a SuiteCommerce developer from India for a single project, an ongoing retainer, or as an offshore extension of your agency team. We agree the working hours, communication and release process with you at the start.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-14">
            <div className="flex flex-col gap-8">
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

            <div className="border-t border-[#D5E5E3] pt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="flex flex-col gap-3">
                <h2 className="font-heading text-2xl md:text-[28px] font-bold leading-[1.2] text-[#12201F]">
                  What a project looks like
                </h2>
                <p className="text-[17px] text-[#12201F] leading-relaxed">
                  Many SuiteCommerce projects take around two weeks. The time depends on the scope, and we tell you what we expect before we start. We work in a sandbox first, so nothing changes on your live store until it has been tested. After release we check that checkout, search and key pages work as expected.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="font-heading text-2xl md:text-[28px] font-bold leading-[1.2] text-[#12201F]">
                  Technology we work with
                </h2>
                <p className="text-[17px] text-[#12201F] leading-relaxed">
                  SuiteCommerce and SuiteCommerce Advanced, SuiteCommerce extensions and themes, JavaScript with Backbone.js, Handlebars and Sass, the SuiteCommerce developer tools, Scriptable Cart, SuiteScript 2.x including 2.1, and Suitelets and RESTlets for integrations. The full technology list is on our{" "}
                  <Link
                    href="/#professional-projects"
                    className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
                  >
                    homepage
                  </Link>
                  .
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="font-heading text-2xl md:text-[28px] font-bold leading-[1.2] text-[#12201F]">
                  How we work with you
                </h2>
                <p className="text-[17px] text-[#12201F] leading-relaxed">
                  We work on an hourly basis. We agree the scope and the number of hours to start with, and we report progress as we go. You can hire us for one project, a few hours a week, or ongoing support.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="font-heading text-2xl md:text-[28px] font-bold leading-[1.2] text-[#12201F]">
                  What we need to get started
                </h2>
                <ul className="space-y-2.5 text-[17px] text-[#12201F]">
                  {onboardingChecklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-5 h-5 shrink-0 mt-1 text-[#0F766E]"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 border-b border-[#EEF7F6]">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              SuiteCommerce or SuiteCommerce Advanced: which developer do you need?
            </h2>
            <p className="max-w-[800px] text-[17px] text-[#12201F] leading-relaxed">
              NetSuite sells three storefront products. What a developer can change, and what happens at upgrade time, depends on which one you run. Oracle explains that SuiteCommerce Advanced ships as an{" "}
              <a href={ORACLE_SCA_BUNDLE} className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">
                unmanaged bundle
              </a>
              {" "}so your customizations are not changed by surprise.
            </p>
            <div role="region" aria-label="SuiteCommerce products compared" tabIndex={0} className="hidden sm:block overflow-x-auto border border-[#D5E5E3] rounded-xl">
              <table className="w-full text-left text-[16px]">
                <thead className="bg-[#EEF7F6]">
                  <tr>
                    <th scope="col" className="p-4 font-bold">Product</th>
                    <th scope="col" className="p-4 font-bold">How it is updated</th>
                    <th scope="col" className="p-4 font-bold">What a developer can change</th>
                  </tr>
                </thead>
                <tbody>
                  {platformTable.map((row) => (
                    <tr key={row.product} className="border-t border-[#D5E5E3] align-top">
                      <th scope="row" className="p-4 font-bold">{row.product}</th>
                      <td className="p-4">{row.how}</td>
                      <td className="p-4">{row.changes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="sm:hidden flex flex-col gap-4">
              {platformTable.map((row) => (
                <div key={row.product} className="border border-[#D5E5E3] rounded-xl p-5 flex flex-col gap-2 text-[16px] text-[#12201F] leading-relaxed">
                  <h3 className="font-heading text-[19px] font-bold">{row.product}</h3>
                  <p><strong>How it is updated:</strong> {row.how}</p>
                  <p><strong>What a developer can change:</strong> {row.changes}</p>
                </div>
              ))}
            </div>
            <p className="max-w-[800px] text-[17px] text-[#12201F] leading-relaxed">
              We work on SuiteCommerce and SuiteCommerce Advanced. If you run SuiteCommerce Advanced and plan to move to a newer release, see our guide to{" "}
              <Link href="/blogs/suitecommerce-advanced-upgrade" className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">
                what breaks in a SuiteCommerce Advanced upgrade
              </Link>
              .
            </p>
            <h3 className="font-heading text-[22px] font-bold text-[#12201F] pt-2">
              What we do as SuiteCommerce Advanced developers
            </h3>
            <ul className="max-w-[800px] list-disc pl-6 flex flex-col gap-2 text-[17px] text-[#12201F] leading-relaxed">
              <li>Customize the SuiteCommerce Advanced source code where an extension cannot do the job.</li>
              <li>Build extensions and themes, so more of your changes stay separate from the core code.</li>
              <li>Customize checkout, including live shipping rates. See how we approach{" "}<Link href="/blogs/shiphawk-live-rates-suitecommerce-checkout" className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">ShipHawk rates in checkout</Link>.</li>
              <li>Add order logic such as order splitting,{" "}<Link href="/blogs/suitecommerce-preorders-backorders" className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">preorders and backorders</Link>.</li>
              <li>Fix problems on an existing store and support go-live.</li>
              <li>Connect the store to NetSuite and third-party tools with SuiteScript, Suitelets and RESTlets.</li>
            </ul>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What to ask any SuiteCommerce developer
            </h2>
            <p className="max-w-[800px] text-[17px] text-[#12201F] leading-relaxed">
              Whoever you hire, these five questions show quickly how they will treat your store:
            </p>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {developerQuestions.map((item, index) => (
                <li key={item.question} className="bg-white rounded-xl border border-[#D5E5E3] p-6">
                  <h3 className="font-heading text-[19px] font-bold text-[#12201F] mb-2">
                    {index + 1}. {item.question}
                  </h3>
                  <p className="text-[16px] md:text-[17px] text-[#12201F] leading-relaxed">{item.why}</p>
                </li>
              ))}
            </ol>
            <p className="max-w-[800px] text-[17px] text-[#12201F] leading-relaxed">
              More on this in{" "}
              <Link href="/blogs/hire-suitecommerce-developer" className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">
                how to hire a SuiteCommerce developer
              </Link>
              .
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
                      href={item.href}
                      className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                    >
                      {item.linkLabel}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 border-b border-[#EEF7F6]">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              SuiteCommerce guides from our team
            </h2>
            <p className="max-w-[800px] text-[17px] text-[#12201F] leading-relaxed">
              Practical guides written by Umesh Chaurasiya, our founder, on problems we see on SuiteCommerce stores.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
              {guides.map((guide) => (
                <li key={guide.href}>
                  <Link href={guide.href} className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">
                    {guide.label}
                  </Link>
                  <p className="text-[16px] text-[#12201F] leading-relaxed">{guide.text}</p>
                </li>
              ))}
            </ul>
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

              <article className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    All NetSuite Consulting Services
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    SuiteCommerce Advanced, SuiteScript automation, NetSuite integrations, and Angular frontend engineering.
                  </p>
                </div>
                <div>
                  <Link
                    href="/#services"
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    View all services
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
              Discuss your SuiteCommerce project
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Send us your requirements through the contact form, or reach out directly by phone or email.
            </p>
            <ContactCtaLinks location="service_suitecommerce_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
