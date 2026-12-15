import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("celigo-woocommerce-netsuite-integration");

export const metadata = getPostMetadata(post);

const TEMPLATE_DOC =
  "https://docs.celigo.com/hc/en-us/articles/4411200383515-Understand-the-WooCommerce-NetSuite-quickstart-integration-template";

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
    question: "Does Celigo have a WooCommerce NetSuite integration?",
    answer:
      "Yes. Celigo has a WooCommerce – NetSuite quickstart integration template that syncs customers, products and orders to NetSuite, and order status and cash refunds back to WooCommerce.",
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
        href: "/services/celigo-netsuite-integration",
        label: "Celigo integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Celigo has a ready-made WooCommerce – NetSuite template. Install it, connect both systems, decide which system owns each type of data, map the fields, and test in a NetSuite sandbox. Check early how stock levels will reach WooCommerce, because inventory is not in the template&apos;s list of flows.
      </p>

      <H2>What the Celigo template syncs</H2>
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
