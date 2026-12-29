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

const post = getBlogPost("celigo-woocommerce-netsuite-integration");

export const metadata = getPostMetadata(post);

const TEMPLATE_DOC =
  "https://docs.celigo.com/hc/en-us/articles/4411200383515-Understand-the-WooCommerce-NetSuite-quickstart-integration-template";

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const PLUGIN_LISTING =
  "https://woocommerce.com/products/netsuite-integration-for-woocommerce/";

const options = [
  [
    "NetSuite Connector (Oracle)",
    "Oracle's own connector has a WooCommerce connector with default product and order sync mappings. Good when the standard flows fit your store",
  ],
  [
    "Celigo template",
    "Ready-made flows for customers, products, orders, order status and cash refunds, with room to add your own flows and logic. Inventory is not in the template",
  ],
  [
    "WooCommerce plugin",
    "Installed in WordPress and connects straight to NetSuite. Check which NetSuite API and login method it uses",
  ],
  [
    "Custom build",
    "WooCommerce REST API on one side, NetSuite REST web services or RESTlets on the other. For rules no ready-made option handles",
  ],
];

const connectorMappings = [
  ["WooCommerce SKU", "Item Name/Number (itemid) in NetSuite"],
  ["Parent product (parent_id)", "The parent item, for products with variations"],
  ["Title, descriptions, categories, attributes", "Connector custom item fields, such as custitem_fa_wc_title"],
  ["In stock", "A connector custom item field (custitem_fa_wc_instock)"],
  ["Images", "The item's store display image"],
  ["Weight", "Weight"],
  ["Order billing and shipping details", "The billing and shipping addresses on the order"],
  ["WooCommerce order ID", "A custom body field on the order (custbody_gokeyless_storefrontorder)"],
];

const flows = [
  ["Customers", "WooCommerce to NetSuite"],
  ["Products", "WooCommerce to NetSuite items"],
  ["Orders", "WooCommerce to NetSuite sales orders"],
  ["Order status", "NetSuite to WooCommerce, in real time"],
  ["Cash refunds", "NetSuite to WooCommerce, in real time"],
];

const decisions = [
  ["Products", "Which system is the master for names, prices and SKUs?"],
  ["Stock", "How does WooCommerce get NetSuite stock levels?"],
  ["Customers", "How do you match a returning customer? Guests too?"],
  ["Shipping", "Which WooCommerce method maps to which NetSuite shipping item?"],
  ["Tax", "Which system calculates tax, and which one only records it?"],
  ["Payments", "How does each payment method appear on the sales order?"],
  ["Order number", "Where is the WooCommerce order number stored in NetSuite?"],
];

const tests = [
  "A guest order and an order from a returning customer",
  "Two different customers with the same name",
  "A product with variations, such as size and color",
  "An order with a coupon, shipping and tax",
  "A SKU that exists in WooCommerce but not in NetSuite",
  "A status change in NetSuite reaching WooCommerce",
  "A cash refund in NetSuite reaching WooCommerce",
  "A cancelled order",
  "The same order sent twice, which must not create two sales orders",
];

const faqs = [
  {
    question: "What are the options for a WooCommerce NetSuite integration?",
    answer:
      "Four main ones: Oracle's NetSuite Connector, an iPaaS template such as Celigo's, a WooCommerce plugin that connects straight to NetSuite, or a custom build on the WooCommerce REST API and NetSuite REST web services or RESTlets.",
  },
  {
    question: "Does NetSuite have its own WooCommerce connector?",
    answer:
      "Yes. NetSuite Connector, Oracle's connector product, includes a WooCommerce connector with default mappings for product sync and order sync.",
  },
  {
    question: "Does Celigo have a WooCommerce NetSuite integration?",
    answer:
      "Yes. Celigo has a WooCommerce – NetSuite quickstart integration template that syncs customers, products and orders to NetSuite, and order status and cash refunds back to WooCommerce.",
  },
  {
    question: "How does Oracle's connector match WooCommerce products to NetSuite items?",
    answer:
      "In Oracle's default product mappings, the WooCommerce SKU maps to the NetSuite item's Item Name/Number (itemid), and the WooCommerce parent_id maps to the parent item. So SKUs and item names must match exactly.",
  },
  {
    question: "Does the template sync inventory to WooCommerce?",
    answer:
      "Inventory is not in the template's list of supported flows. If WooCommerce must show NetSuite stock levels, plan and build a flow for it.",
  },
  {
    question: "What WooCommerce permissions does Celigo need?",
    answer:
      "Create a WooCommerce REST API key with Read/Write permission. A read-only key cannot create or update records in WooCommerce.",
  },
  {
    question: "Can the integration be changed after go-live?",
    answer:
      "Yes. Mappings can be changed, and flows can be added or extended, for example with JavaScript hooks in Celigo or scripts in NetSuite. Test each change in a sandbox first.",
  },
];

export default function CeligoWooCommercePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Planning a WooCommerce and NetSuite integration?"
      ctaText="We build and fix Celigo flows between WooCommerce and NetSuite, including the mappings and the NetSuite side."
      ctaButton="Discuss your integration"
      service={{
        href: "/services/woocommerce-netsuite-integration",
        label: "WooCommerce NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> You can connect WooCommerce and NetSuite with Oracle&apos;s NetSuite Connector, a Celigo template, a WooCommerce plugin or a custom build. Pick by how standard your order, stock and product rules are. If you choose Celigo, there is a ready-made WooCommerce – NetSuite template. Install it, connect both systems, decide which system owns each type of data, map the fields, and test in a NetSuite sandbox. Check early how stock levels will reach WooCommerce, because inventory is not in the template&apos;s list of flows.
      </p>

      <H2>Ways to connect WooCommerce and NetSuite</H2>
      <DataTable
        label="WooCommerce NetSuite integration options"
        headers={["Option", "What to know"]}
        rows={options}
      />
      <p>
        Whichever you choose, the planning and testing below are the same. Most of the work is deciding which system owns each type of data, not installing the tool.
      </p>

      <Diagram
        name="woocommerce-netsuite-options"
        alt="WooCommerce NetSuite integration: which option fits. The standard product and order flows fit your store: choose Oracle's NetSuite Connector. You want ready-made flows you can extend: a Celigo template, plus your own flows. A small store with simple orders: a WooCommerce plugin, after checking its login and API. Rules no ready-made option handles: a custom build on the REST APIs. Stock must come from NetSuite locations: plan an inventory flow, whichever you pick."
        caption="A starting point, not a rule. Based on Oracle's and Celigo's documentation."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1158 }}
      />

      <H2>Check how it connects to NetSuite</H2>
      <p>
        NetSuite is changing how integrations log in and talk to it. Ask any vendor, or check any plugin, before you commit:
      </p>
      <ul>
        <li><strong>Does it use SOAP?</strong> NetSuite plans to remove SOAP web services in 2028.2, and some plugin listings, such as <a href={PLUGIN_LISTING} className={linkClass}>this one on the WooCommerce Marketplace</a>, still mention SOAP next to REST. See our <Link href="/blogs/netsuite-soap-to-rest-migration" className={linkClass}>SOAP to REST guide</Link> for the dates.</li>
        <li><strong>Does it support OAuth 2.0?</strong> From NetSuite 2027.1, <a href={`${ORACLE}/section_158921905537.html`} className={linkClass}>new integrations can no longer use token-based authentication</a>. Our guide on <Link href="/blogs/netsuite-tba-to-oauth-2" className={linkClass}>moving from TBA to OAuth 2.0</Link> explains the change.</li>
        <li><strong>Can it sync stock from the locations you sell from?</strong> This is the most common gap.</li>
      </ul>
      <p>
        Using Oracle&apos;s connector? If saving the WooCommerce credentials fails with an Invalid signature error, <a href={`${ORACLE}/section_163889217363.html`} className={linkClass}>Oracle says</a> to check that the WooCommerce endpoint starts with https://.
      </p>

      <H2>Using Oracle&apos;s NetSuite Connector for WooCommerce</H2>
      <p>
        Oracle publishes the <a href={`${ORACLE}/section_1018024455.html`} className={linkClass}>default mappings</a> for the WooCommerce connector. These are the ones that shape most projects:
      </p>
      <DataTable
        label="NetSuite Connector default mappings for WooCommerce"
        headers={["WooCommerce", "NetSuite"]}
        rows={connectorMappings}
      />
      <p>What this means in practice:</p>
      <ul>
        <li><strong>SKUs must equal NetSuite item names.</strong> The SKU maps to Item Name/Number, so a product whose SKU does not match any item cannot be matched. Clean this up before the first sync.</li>
        <li><strong>Variations need parent items.</strong> A WooCommerce product with variations maps to a parent item in NetSuite, with the variations under it. Check your matrix or parent items are set up this way.</li>
        <li><strong>Store content lives in connector fields.</strong> Title, descriptions, categories and attributes go to the connector&apos;s own custom item fields, not to the standard NetSuite fields. Decide who edits them.</li>
        <li><strong>Images can use a different field.</strong> If your images are in another NetSuite field, <a href={`${ORACLE}/section_164500127548.html`} className={linkClass}>Oracle&apos;s steps</a> are: in app.farapp.com, open the WooCommerce connector, go to Mappings &gt; Products &gt; Full Product, add the images mapping, set it to Item Field and enter the NetSuite field ID.</li>
        <li><strong>The WooCommerce order ID is kept on the order.</strong> Use it to find an order and to check for duplicates.</li>
      </ul>
      <p>
        Payment methods, shipping methods and tax still need their own decisions. The questions in the planning table below apply to Oracle&apos;s connector too.
      </p>

      <H2>Setting it up with Celigo: what the template syncs</H2>
      <p>
        According to Celigo&apos;s <a href={TEMPLATE_DOC} className={linkClass}>template documentation</a>, it includes these flows:
      </p>
      <DataTable
        label="Flows in the Celigo WooCommerce NetSuite template"
        headers={["Data", "Direction"]}
        rows={flows}
      />
      <p>
        The flows are built for version 2 of the WooCommerce API. Check this matches your store before you install.
      </p>

      <H2>What to plan before you install</H2>
      <p>
        Most integration problems start with a question nobody answered. Agree these with your team first:
      </p>
      <DataTable
        label="Decisions to make before installing"
        headers={["Area", "Question to answer"]}
        rows={decisions}
      />
      <p>
        Pay attention to products. In the template, products flow from WooCommerce to NetSuite. Many businesses keep their catalog in NetSuite instead. Choose one master, or both systems will keep changing each other&apos;s data.
      </p>

      <H2>Step 1: Connect WooCommerce</H2>
      <ol>
        <li>In WordPress, go to WooCommerce &gt; Settings &gt; Advanced &gt; REST API and add a key.</li>
        <li>Give it <strong>Read/Write</strong> permission. A read-only key cannot update orders or refunds.</li>
        <li>Copy the consumer key and secret straight away. WooCommerce does not show them again.</li>
        <li>In Celigo, create the WooCommerce connection with your shop name, the key and the secret. Celigo also does not show the secret again after you save.</li>
      </ol>
      <p>
        Store the key safely. Anyone who has it can change your store data.
      </p>

      <H2>Step 2: Connect NetSuite</H2>
      <p>
        Create the NetSuite connection in Celigo with a role made for the integration. Give the role only the records the flows need, such as customers, items and sales orders. This makes it clear what the integration can change, and it keeps working when staff accounts change.
      </p>

      <H2>Step 3: Map the fields</H2>
      <ul>
        <li><strong>SKUs</strong> must match exactly. A hidden space is enough to fail an order.</li>
        <li><strong>Shipping methods</strong> map to NetSuite shipping items.</li>
        <li><strong>Payment methods</strong> need a clear match on the sales order.</li>
        <li><strong>Discounts and tax</strong> should give the same total in both systems, to the cent.</li>
        <li><strong>The WooCommerce order number</strong> should be saved on the sales order, so you can find it and avoid duplicates.</li>
      </ul>

      <H2>Step 4: Test in a sandbox</H2>
      <p>
        Connect Celigo to a NetSuite sandbox first, and run each case below:
      </p>
      <ol>
        {tests.map((test) => (
          <li key={test}>{test}</li>
        ))}
      </ol>

      <H2>Step 5: Go live in order</H2>
      <ol>
        <li>Customers and products first, so orders can find them.</li>
        <li>Then orders.</li>
        <li>Then order status and refunds back to WooCommerce.</li>
      </ol>
      <p>
        Watch the error table closely for the first few days. Fix the cause of each new error, not only the record. Our guide to <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>common Celigo NetSuite errors</Link> covers the ones you are most likely to see.
      </p>

      <H2>When the template is not enough</H2>
      <ul>
        <li>WooCommerce must show stock from one or more NetSuite locations.</li>
        <li>Orders need special rules, such as splitting or holding some items.</li>
        <li>Products come from NetSuite, not WooCommerce.</li>
        <li>NetSuite scripts or workflows on sales orders slow the flow down.</li>
      </ul>
      <p>
        Celigo supports JavaScript hooks for extra logic, and some rules are better placed in a NetSuite script. Decide where each rule lives, and write it down for the next person.
      </p>

      <H2>How we approached it</H2>
      <p>
        One business needed WooCommerce and NetSuite data to stay dependable across connected commerce operations. We implemented WooCommerce and NetSuite data synchronization through Celigo.
      </p>
    </ArticleLayout>
  );
}
