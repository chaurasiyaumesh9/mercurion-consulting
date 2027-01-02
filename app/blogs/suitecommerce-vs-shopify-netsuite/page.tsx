import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("suitecommerce-vs-shopify-netsuite");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const NS_UNIFIED =
  "https://netsuite.com/portal/resource/articles/ecommerce/unified-commerce-netsuite%E2%80%99s-approach-to-ecommerce.shtml";
const NS_SCA = "https://www.netsuite.com/portal/assets/public-pdf/ds-suitecommerce-advanced.pdf";
const NSC_FLOW = `${ORACLE}/section_164723284504.html`;
const SHOPIFY_FAQ = `${ORACLE}/section_163300701450.html`;
const REFUNDS = `${ORACLE}/section_163890046080.html`;
const SHOPIFY_B2B = `${ORACLE}/section_0217123750.html`;

const compareRows = [
  ["Where the store runs", "On NetSuite itself", "On Shopify, connected to NetSuite"],
  ["Customers, orders and stock", "The same records as NetSuite; no sync", "Synced by a connector on a schedule or by events"],
  ["What can go out of step", "Little: one database", "Orders, refunds, stock and prices, if a sync fails"],
  ["Customization", "Themes and extensions; SuiteCommerce Advanced also gives code access", "Shopify themes and apps, plus connector mappings"],
  ["B2B selling", "Supported by SuiteCommerce", "Shopify B2B, with Oracle's Shopify B2B connector or another tool"],
  ["Several stores", "Several sites on one NetSuite account", "With NetSuite Connector, one connector per Shopify store"],
  ["Skills you need", "SuiteCommerce and SuiteScript", "Shopify, plus the connector and the NetSuite side"],
];

const faqs = [
  {
    question: "Is SuiteCommerce or Shopify better for a NetSuite business?",
    answer:
      "Neither is better for every business. SuiteCommerce runs on NetSuite data, so there is no sync to manage. Shopify brings its own themes and apps, but needs a connector that has to be set up and watched.",
  },
  {
    question: "Does SuiteCommerce need an integration with NetSuite?",
    answer:
      "No. Oracle says SuiteCommerce runs on the same data as NetSuite, so there is no separate integration or reconciliation for customers, orders and inventory.",
  },
  {
    question: "How does Shopify connect to NetSuite?",
    answer:
      "Through a connector such as Oracle's NetSuite Connector or Celigo, or a custom build. Orders usually go into NetSuite, and fulfillments, stock and prices come back to Shopify.",
  },
  {
    question: "Should we move from Shopify to SuiteCommerce?",
    answer:
      "Only for a clear reason, such as sync problems you cannot fix or B2B needs Shopify does not meet. If Shopify works and only the sync fails, fixing the sync is usually far less work than a new store.",
  },
  {
    question: "What does each one cost?",
    answer:
      "We do not publish vendor prices. Ask Oracle for SuiteCommerce and Shopify for its plans, and add the connector, its setup and the time to watch it on the Shopify side.",
  },
];

export default function SuiteCommerceVsShopifyPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Choosing between SuiteCommerce and Shopify?"
      ctaText="We work on SuiteCommerce stores and on Shopify and NetSuite integrations. Tell us how you sell, and we will walk through both options with you."
      ctaButton="Talk it through"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> choose <strong>SuiteCommerce</strong> when you want the store to run on NetSuite data with nothing to sync, especially for B2B. Choose <strong>Shopify</strong> when you need its themes, apps or features and accept a NetSuite connector that must be set up and watched. If you already run Shopify and only the sync fails, fix the sync before you think about replatforming.
      </p>

      <H2>What is the main difference?</H2>
      <p>
        <strong>SuiteCommerce</strong> is NetSuite&apos;s own ecommerce platform. Oracle says it <a href={NS_UNIFIED} className={linkClass}>runs on the same data as NetSuite</a>, so the store, customers, orders and inventory share one database and there is no integration to reconcile. SuiteCommerce Advanced adds <a href={NS_SCA} className={linkClass}>code-level access</a> for developers.
      </p>
      <p>
        <strong>Shopify</strong> is a separate platform. It connects to NetSuite through a connector: Oracle&apos;s <a href={NSC_FLOW} className={linkClass}>NetSuite Connector</a> exports orders into NetSuite and sends fulfillments and product data back, and tools such as Celigo do the same with their own flows.
      </p>

      <H2>Side by side</H2>
      <DataTable
        label="SuiteCommerce and Shopify compared for NetSuite businesses"
        headers={["", "SuiteCommerce", "Shopify with NetSuite"]}
        rows={compareRows}
        cardsOnPhone
      />
      <p>
        Sources: Oracle&apos;s SuiteCommerce pages, and Oracle&apos;s <a href={SHOPIFY_FAQ} className={linkClass}>Shopify Connector FAQ</a> and <a href={SHOPIFY_B2B} className={linkClass}>Shopify B2B connector</a> pages for the Shopify column. We do not compare prices.
      </p>

      <H2>How to choose</H2>
      <Diagram
        name="suitecommerce-vs-shopify-netsuite-choice"
        alt="SuiteCommerce or Shopify with NetSuite? If you want no sync between store and NetSuite, start with SuiteCommerce: it runs on NetSuite data. If B2B buyers need their own prices and terms, start with SuiteCommerce, or Shopify B2B with a connector. If you need Shopify apps or a Shopify-only feature, start with Shopify, with a planned NetSuite connector. If you already run Shopify and it works, keep it: fix the sync before you replatform. If you have several brands or stores, count connectors and sites on both sides."
        caption="How to choose. Based on Oracle's SuiteCommerce and NetSuite Connector pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1187 }}
      />

      <H2>When does SuiteCommerce fit better?</H2>
      <ul>
        <li><strong>You want one system.</strong> Stock, prices and customers are NetSuite records, so the store shows what NetSuite holds.</li>
        <li><strong>You sell B2B.</strong> Account-specific prices, terms and reorders work on the same customer records your team uses.</li>
        <li><strong>Your team already knows NetSuite.</strong> Customization uses SuiteCommerce themes and extensions, and SuiteScript for the NetSuite side.</li>
      </ul>

      <H2>When does Shopify fit better?</H2>
      <ul>
        <li><strong>You rely on Shopify apps or features</strong> that SuiteCommerce does not offer the way you need.</li>
        <li><strong>Your marketing team works in Shopify</strong> and wants to keep its tools.</li>
        <li><strong>The order flow is standard,</strong> so a ready-made connector covers most of it.</li>
      </ul>

      <H2>What Shopify adds on the NetSuite side</H2>
      <p>A Shopify store on NetSuite is two systems plus a connector. Plan for:</p>
      <ul>
        <li><strong>Refunds:</strong> with NetSuite Connector they <a href={REFUNDS} className={linkClass}>sync in one direction</a>, and Oracle recommends refunding in NetSuite for Shopify.</li>
        <li><strong>Several stores:</strong> one NetSuite Connector per Shopify store, even under Shopify Plus.</li>
        <li><strong>Watching errors:</strong> someone must check failed syncs, or orders and stock drift apart.</li>
      </ul>
      <p>
        Our <Link href="/blogs/celigo-vs-netsuite-connector-shopify" className={linkClass}>Celigo vs NetSuite Connector</Link> guide compares the two main connectors.
      </p>

      <H2>Already on one of them?</H2>
      <p>
        Replatforming is a large project. If the store works and the pain is the sync, fix the connector first: see our <Link href="/blogs/shopify-refund-not-syncing-netsuite" className={linkClass}>Shopify refunds guide</Link>. If you are on SuiteCommerce and the pain is an old SCA version or slow pages, see our <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>SCA upgrade guide</Link> or the <Link href="/blogs/suitecommerce-angular-hybrid-frontend" className={linkClass}>hybrid frontend guide</Link> before you move.
      </p>

      <H2>Related reading</H2>
      <ul>
        <li><Link href="/services/shopify-netsuite-integration" className={linkClass}>Shopify NetSuite integration services</Link></li>
        <li><Link href="/blogs/suitecommerce-advanced-to-suitecommerce" className={linkClass}>SuiteCommerce migration: SCA to SuiteCommerce and back</Link></li>
        <li><Link href="/blogs/common-suitecommerce-mistakes" className={linkClass}>Common SuiteCommerce mistakes</Link></li>
        <li><Link href="/blogs/suitecommerce-cookie-consent" className={linkClass}>SuiteCommerce cookie consent setup</Link></li>
        <li><Link href="/suitecommerce-checkout-customization" className={linkClass}>SuiteCommerce checkout customization services</Link></li>
      </ul>
    </ArticleLayout>
  );
}
