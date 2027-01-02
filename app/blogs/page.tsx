import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/app/components/layout/Footer";
import { Navigation } from "@/app/components/layout/Navigation";
import { blogPosts, formatPostDate } from "@/app/lib/blogPosts";

const PAGE_URL = "https://mercurionconsulting.com/blogs";
const PAGE_TITLE = "NetSuite & SuiteCommerce Blog | Mercurion";
const PAGE_DESCRIPTION =
  "Practical articles on SuiteCommerce, SuiteScript and NetSuite integrations from Mercurion Consulting, for store managers and NetSuite admins.";
const IMAGE = {
  url: "https://mercurionconsulting.com/og-image.webp",
  width: 1200,
  height: 630,
  alt: "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
};

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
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

const topics = [
  {
    id: "suitecommerce",
    name: "SuiteCommerce",
    intro: "Store setup, customization, upgrades, checkout and performance.",
    service: { href: "/services/suitecommerce-development", label: "SuiteCommerce development services" },
    slugs: [
      "suitecommerce-cookie-consent",
      "suitecommerce-vs-shopify-netsuite",
      "suitecommerce-angular-hybrid-frontend",
      "common-suitecommerce-mistakes",
      "suitecommerce-theme-development",
      "suitecommerce-extensions",
      "suitecommerce-item-not-showing",
      "suitecommerce-pages-not-indexed",
      "suitecommerce-secure-domain-https",
      "suitecommerce-login-to-see-prices",
      "suitecommerce-google-analytics-4",
      "suitecommerce-checkout-errors",
      "suitecommerce-guest-checkout-not-allowed",
      "suitecommerce-structured-data",
      "suitecommerce-item-urls",
      "suitecommerce-sitemap-generator",
      "suitecommerce-robots-txt",
      "suitecommerce-seo-page-generator",
      "suitecommerce-gulp-deploy-errors",
      "suitecommerce-site-slow",
      "suitecommerce-advanced-to-suitecommerce",
      "suitecommerce-customization",
      "suitecommerce-advanced-upgrade",
      "suitecommerce-extension-not-showing",
      "hire-suitecommerce-developer",
      "suitecommerce-suitescript-2-1",
      "suitecommerce-gift-with-purchase",
      "suitecommerce-back-in-stock-notifications",
      "suitecommerce-out-of-stock-overselling",
      "suitecommerce-free-shipping-rules",
      "suitecommerce-cancel-order",
      "shiphawk-live-rates-suitecommerce-checkout",
      "suitecommerce-preorders-backorders",
    ],
  },
  {
    id: "suitescript",
    name: "SuiteScript and NetSuite development",
    intro: "SuiteScript 2.1, script errors and governance limits, and NetSuite customization.",
    service: { href: "/services/suitescript-development", label: "SuiteScript development services" },
    slugs: [
      "hire-suitescript-developer",
      "suitescript-1-0-upgrade-same-file",
      "suitescript-1-0-to-2-1-api-map",
      "suitescript-governance-calculator",
      "suitescript-2-0-vs-2-1",
      "suitescript-map-reduce-vs-scheduled-script",
      "suitescript-client-vs-user-event-script",
      "netsuite-workflow-vs-suitescript",
      "netsuite-saved-search-vs-suiteql",
      "netsuite-suiteql-pagination",
      "find-scripts-not-on-suitescript-2-1",
      "netsuite-error-codes",
      "netsuite-csv-import-errors",
      "netsuite-invalid-initialize-ref",
      "netsuite-invalid-rcrd-transfrm",
      "netsuite-sss-invalid-api-usage",
      "netsuite-wrong-parameter-type",
      "netsuite-sss-invalid-scriptlet-id",
      "netsuite-invalid-search",
      "netsuite-sss-invalid-type-arg",
      "netsuite-missing-reqd-fld",
      "netsuite-cant-modify-sub",
      "netsuite-transaction-subsidiary-not-valid",
      "netsuite-invalid-sub",
      "netsuite-trans-unbalncd",
      "netsuite-closed-tran-prd",
      "netsuite-invalid-amt",
      "netsuite-cant-create-ship-label",
      "netsuite-dup-rcrd",
      "netsuite-exceeded-max-field-length",
      "netsuite-bin-item-unavailbl",
      "netsuite-session-timed-out",
      "netsuite-feature-disabled",
      "netsuite-invalid-acct-typ",
      "netsuite-sss-invalid-url",
      "netsuite-invalid-rcrd-initialize",
      "netsuite-ws-concur-session-disallwd",
      "netsuite-sss-invalid-form-element-name",
      "netsuite-sss-invalid-ui-object-type",
      "netsuite-sss-stack-frame-depth-exceeded",
      "netsuite-unexpected-error",
      "netsuite-user-error",
      "netsuite-rcrd-has-been-changed",
      "netsuite-please-enter-values-for",
      "netsuite-dup-entity",
      "netsuite-unique-cust-id-reqd",
      "netsuite-sss-connection-time-out",
      "netsuite-sss-request-time-exceeded",
      "netsuite-sss-request-loop-detected",
      "netsuite-invalid-script-deployment-id",
      "netsuite-sss-authorization-header-not-allowed",
      "netsuite-sss-invalid-header",
      "netsuite-sss-invalid-host-cert",
      "netsuite-sss-unknown-host",
      "netsuite-invalid-fld-value",
      "netsuite-invalid-fld-range",
      "netsuite-invalid-rcrd-type",
      "netsuite-invalid-key-or-ref",
      "netsuite-sss-record-type-mismatch",
      "netsuite-rcrd-dsnt-exist",
      "netsuite-rcrd-locked-by-wf",
      "netsuite-record-cannot-be-deleted",
      "netsuite-sss-time-limit-exceeded",
      "netsuite-sss-invalid-srch-col",
      "netsuite-sss-invalid-srch-filter",
      "netsuite-sss-invalid-srch-operator",
      "netsuite-sss-invalid-srch-filter-join",
      "netsuite-sss-invalid-srch-column-sum",
      "netsuite-sss-invalid-srch-column-join",
      "netsuite-sss-search-timeout",
      "netsuite-sss-instruction-count-exceeded",
      "netsuite-sss-memory-usage-exceeded",
      "netsuite-sss-file-content-size-exceeded",
      "netsuite-sss-invalid-sublist-operation",
      "netsuite-insufficient-permission",
      "netsuite-sss-usage-limit-exceeded",
      "netsuite-sss-request-limit-exceeded",
      "netsuite-sss-missing-reqd-argument",
      "netsuite-sss-author-must-be-employee",
      "netsuite-failed-to-submit-job-request-1",
      "netsuite-split-sales-order",
      "netsuite-ai-connector-permissions",
    ],
  },
  {
    id: "integrations",
    name: "Celigo and NetSuite integrations",
    intro: "Celigo errors, and connecting Shopify, WooCommerce and Stripe to NetSuite.",
    service: { href: "/services/netsuite-integrations", label: "NetSuite integration services" },
    slugs: [
      "hire-netsuite-integration-developer",
      "shopify-2027-deadlines-netsuite",
      "celigo-vs-netsuite-connector-shopify",
      "shopify-refund-not-syncing-netsuite",
      "netsuite-item-group-wrong-prices",
      "stripe-netsuite-integration",
      "celigo-woocommerce-netsuite-integration",
      "celigo-netsuite-errors",
      "celigo-permission-violation",
      "celigo-invalid-field-value",
      "celigo-invalid-login-attempt",
      "netsuite-invalid-login-attempt",
      "celigo-record-has-been-changed",
    ],
  },
  {
    id: "release-changes",
    name: "NetSuite login and release changes",
    intro: "SOAP removal, TBA to OAuth 2.0, and what changes in upcoming NetSuite releases.",
    service: { href: "/netsuite-consultant", label: "NetSuite consultant services" },
    slugs: [
      "netsuite-next-customizations",
      "netsuite-2027-1-changes",
      "netsuite-oauth-2-invalid-grant",
      "netsuite-tba-to-oauth-2",
      "netsuite-soap-to-rest-migration",
      "netsuite-restlet-vs-rest-web-services",
    ],
  },
  {
    id: "angular",
    name: "Angular",
    intro: "Upgrading and maintaining Angular applications.",
    service: { href: "/services/angular-consultant", label: "Angular consulting services" },
    slugs: ["angular-karma-to-vitest-migration", "suitecommerce-angular-hybrid-frontend", "angular-20-to-22-upgrade"],
  },
];

// Posts keep the newest-first order of blogPosts. Any post not listed above still shows, under "More articles".
const assigned = new Set(topics.flatMap((topic) => topic.slugs));
const groups = [
  ...topics.map((topic) => ({
    ...topic,
    posts: blogPosts.filter((post) => topic.slugs.includes(post.slug)),
  })),
  {
    id: "more",
    name: "More articles",
    intro: "",
    service: null,
    posts: blogPosts.filter((post) => !assigned.has(post.slug)),
  },
].filter((group) => group.posts.length > 0);

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <section className="bg-[#0F3D3E] text-white">
          <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-[80px] flex flex-col gap-6">
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              NetSuite &amp; SuiteCommerce Insights
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              Practical articles on SuiteCommerce, SuiteScript and NetSuite integrations, for store managers and NetSuite admins.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-16">
            <nav aria-label="Blog topics" className="flex flex-col gap-3">
              <p className="font-heading text-lg font-bold text-[#12201F]">Browse by topic</p>
              <ul className="flex flex-wrap gap-3">
                {groups.map((group) => (
                  <li key={group.id}>
                    <a
                      href={`#${group.id}`}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-[#0D9488] bg-white px-5 py-2 text-[16px] font-semibold text-[#0F3D3E] hover:bg-[#EEF7F6] transition-colors"
                    >
                      {group.name} ({group.posts.length})
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {groups.map((group) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="flex flex-col gap-6 scroll-mt-24">
                <div className="flex flex-col gap-2">
                  <h2 id={`${group.id}-heading`} className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
                    {group.name}
                  </h2>
                  {group.intro ? (
                    <p className="text-[17px] text-[#12201F] leading-relaxed">
                      {group.intro}
                      {group.service ? (
                        <>
                          {" "}Need help with it? See our{" "}
                          <Link
                            href={group.service.href}
                            className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
                          >
                            {group.service.label}
                          </Link>
                          .
                        </>
                      ) : null}
                    </p>
                  ) : null}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {group.posts.map((post) => (
                    <article
                      key={post.slug}
                      className="bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col gap-3"
                    >
                      <p className="text-sm font-medium text-[#4B5F5D]">
                        <time dateTime={post.publishedAt}>
                          {formatPostDate(post.publishedAt)}
                        </time>{" "}
                        · Umesh Chaurasiya
                      </p>
                      <h3 className="font-heading text-[22px] font-bold leading-[1.3] text-[#12201F] [overflow-wrap:anywhere]">
                        <Link
                          href={`/blogs/${post.slug}`}
                          className="hover:text-[#0F766E] transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-[#12201F] text-[16px] leading-relaxed [overflow-wrap:anywhere]">
                        {post.description}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
