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

const post = getBlogPost("celigo-vs-netsuite-connector-shopify");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const NSC_FLOW = `${ORACLE}/section_164723284504.html`;
const NSC_STOREFRONTS = `${ORACLE}/section_164723289789.html`;
const NSC_FAQ = `${ORACLE}/section_164025511298.html`;
const SHOPIFY_FAQ = `${ORACLE}/section_163300701450.html`;
const REFUNDS = `${ORACLE}/section_163890046080.html`;
const SHOPIFY_B2B = `${ORACLE}/section_0217123750.html`;
const SWITCHING = `${ORACLE}/section_163004656755.html`;
const CELIGO_TEMPLATE = "https://www.celigo.com/integrations/shopify-netsuite/";

const compareRows = [
  ["Made by", "Celigo, an integration platform (iPaaS)", "Oracle NetSuite, as a SuiteApp"],
  ["Connects", "Shopify and many other apps, in one platform", "Carts, marketplaces, POS and 3PLs, including Shopify and Shopify POS"],
  ["Shopify flows", "A template with flows for customers, orders, fulfillments, refunds, cancellations, products, promotions and quotes", "Order, refund and fulfillment syncs; price, quantity and full product syncs"],
  ["Refunds", "The template lists refund flows in both directions", "One direction per Shopify account, chosen by you"],
  ["Several stores", "Not covered here; ask Celigo", "One connector per Shopify store, even under Shopify Plus"],
  ["Custom logic", "JavaScript hooks inside the flow", "No adding items to orders; Oracle points to a NetSuite workflow or script"],
  ["Subscriptions", "Not covered here; ask Celigo", "Not supported: each interval must arrive as its own order"],
];

const faqs = [
  {
    question: "Is Celigo or NetSuite Connector better for Shopify?",
    answer:
      "Neither is better for every store. Celigo fits when NetSuite already connects to other apps through Celigo, or when the sync needs custom logic. NetSuite Connector fits standard order, product and fulfillment syncs, as long as its documented limits do not affect you.",
  },
  {
    question: "Can NetSuite Connector sync refunds both ways?",
    answer:
      "No. Oracle says refunds sync in one direction per account. For carts like Shopify, it recommends refunding in NetSuite and syncing the refund to Shopify.",
  },
  {
    question: "Does NetSuite Connector support several Shopify stores?",
    answer:
      "Yes, but each store needs its own connector. Oracle says this applies even to stores under one Shopify Plus account.",
  },
  {
    question: "How do I switch from Celigo to NetSuite Connector without duplicate orders?",
    answer:
      "Oracle says to keep the old integration running, note the time of the last order it posted, and set Import Orders Created After to that time plus one minute. NetSuite Connector imports only open orders.",
  },
  {
    question: "Do both options need NetSuite scripts?",
    answer:
      "Not always. But both create records in NetSuite, and the scripts and workflows on those records run every time. Slow or failing scripts make either option fail.",
  },
];

export default function CeligoVsNetSuiteConnectorPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Not sure which one fits your store?"
      ctaText="Tell us what should sync and how many stores you run. We compare both against your orders, refunds and NetSuite setup."
      ctaButton="Ask about your setup"
      service={{
        href: "/services/shopify-netsuite-integration",
        label: "Shopify NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> both connect Shopify to NetSuite. Choose <strong>Celigo</strong> when NetSuite already talks to other apps through Celigo, or when the sync needs custom logic. Choose <strong>NetSuite Connector</strong>, Oracle&apos;s own SuiteApp, for standard orders, products and fulfillments, after checking its limits on refunds, several stores and subscriptions.
      </p>

      <H2>What is the difference between Celigo and NetSuite Connector?</H2>
      <p>
        <strong>Celigo</strong> is an integration platform. For Shopify it offers a <a href={CELIGO_TEMPLATE} className={linkClass}>Shopify–NetSuite template</a>, a set of ready-made flows you install and then adjust. The same platform can connect NetSuite to other apps too.
      </p>
      <p>
        <strong>NetSuite Connector</strong> is Oracle&apos;s SuiteApp for carts, marketplaces, POS and 3PLs. Oracle&apos;s <a href={NSC_FLOW} className={linkClass}>business flow page</a> says it exports orders from the storefront into NetSuite, sends shipping data back after fulfillment, and exports product information from NetSuite to the store. Shopify and Shopify POS are on its <a href={NSC_STOREFRONTS} className={linkClass}>list of supported storefronts</a>.
      </p>

      <H2>Side by side</H2>
      <DataTable
        label="Celigo and NetSuite Connector for Shopify compared"
        headers={["", "Celigo", "NetSuite Connector"]}
        rows={compareRows}
        cardsOnPhone
      />
      <p>
        Sources: Celigo&apos;s template page for the Celigo column, and Oracle&apos;s <a href={SHOPIFY_FAQ} className={linkClass}>Shopify Connector FAQ</a>, <a href={REFUNDS} className={linkClass}>refunds page</a> and <a href={NSC_FAQ} className={linkClass}>general FAQ</a> for NetSuite Connector. &quot;Not covered here&quot; means we did not find it on the page we used, not that it is missing.
      </p>

      <H2>How to choose</H2>
      <Diagram
        name="celigo-vs-netsuite-connector-shopify-choice"
        alt="Celigo or NetSuite Connector? If NetSuite also connects to other apps in Celigo, start with Celigo: one place for every flow. If you sync standard Shopify orders, products and fulfillments, either fits: compare cost and support. If you need custom logic in the sync itself, start with Celigo and its JavaScript hooks. If you have subscriptions or several Shopify stores, read the NetSuite Connector limits first. If you are switching from another tool, keep it running until the order cutoff."
        caption="How to choose. Based on Oracle's NetSuite Connector pages and Celigo's Shopify template page."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>When does Celigo fit better?</H2>
      <ul>
        <li><strong>You already use Celigo.</strong> Shopify flows sit next to your other flows, with one place to watch errors.</li>
        <li><strong>The sync needs its own rules.</strong> Celigo lists JavaScript hooks as a way to add logic inside a flow.</li>
        <li><strong>You want flows NetSuite Connector does not list,</strong> such as Shopify draft orders or abandoned checkouts as NetSuite quotes, which are in Celigo&apos;s template.</li>
      </ul>

      <H2>When does NetSuite Connector fit better?</H2>
      <ul>
        <li><strong>The sync is standard:</strong> orders in, fulfillments and tracking out, products and stock from NetSuite.</li>
        <li><strong>You want Oracle&apos;s own tool</strong> and its documented best practices for tax, discounts and customer matching.</li>
        <li><strong>You sell B2B on Shopify.</strong> Oracle documents a <a href={SHOPIFY_B2B} className={linkClass}>Shopify B2B connector</a> that creates invoices and syncs payment terms such as Net 30.</li>
      </ul>

      <H2>What to check before you choose</H2>
      <ul>
        <li><strong>How many stores?</strong> NetSuite Connector needs one connector per Shopify store.</li>
        <li><strong>Where do you refund?</strong> With NetSuite Connector, refunds go one way. Oracle recommends refunding in NetSuite for Shopify.</li>
        <li><strong>Subscriptions?</strong> Oracle says NetSuite Connector does not support subscription orders.</li>
        <li><strong>Payment gateways?</strong> NetSuite Connector has no direct gateway integrations; Oracle notes Shopify already connects to them.</li>
        <li><strong>Extra rules?</strong> NetSuite Connector does not add items to orders. Oracle says rules like that need a NetSuite workflow or script.</li>
        <li><strong>Cost and support:</strong> compare quotes from Celigo and Oracle for your volume. We do not publish either vendor&apos;s prices.</li>
      </ul>

      <H2>Switching from one to the other</H2>
      <p>
        Oracle&apos;s page on <a href={SWITCHING} className={linkClass}>switching to NetSuite Connector</a> says to keep the existing integration running while you activate the new one, to avoid duplicate or missing orders. Note the time of the last order the old integration posted, and set <strong>Import Orders Created After</strong> to that time plus one minute. NetSuite Connector imports only open orders; older, fulfilled orders go in with a CSV import. The same idea works in the other direction: one cutoff time, and only one tool posting orders after it.
      </p>

      <H2>The NetSuite side matters with both</H2>
      <p>
        Whichever you choose, every Shopify order becomes a NetSuite sales order, and the scripts and workflows on that record run each time. A slow or failing script makes the sync fail, and the error often looks like a connector problem. Our guides to <Link href="/blogs/shopify-refund-not-syncing-netsuite" className={linkClass}>Shopify refunds not syncing</Link> and <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>common Celigo NetSuite errors</Link> cover the usual causes.
      </p>

      <H2>Related reading</H2>
      <ul>
        <li><Link href="/services/shopify-netsuite-integration" className={linkClass}>Shopify NetSuite integration services</Link></li>
        <li><Link href="/services/celigo-netsuite-integration" className={linkClass}>Celigo NetSuite integration services</Link></li>
        <li><Link href="/blogs/netsuite-item-group-wrong-prices" className={linkClass}>Item group prices wrong on Shopify orders</Link></li>
        <li><Link href="/blogs/celigo-woocommerce-netsuite-integration" className={linkClass}>WooCommerce and NetSuite with Celigo</Link></li>
        <li><Link href="/blogs/shopify-2027-deadlines-netsuite" className={linkClass}>Shopify 2027 deadlines for NetSuite integrations</Link></li>
      </ul>
    </ArticleLayout>
  );
}
