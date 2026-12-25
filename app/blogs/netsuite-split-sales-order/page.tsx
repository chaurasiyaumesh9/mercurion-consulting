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

const post = getBlogPost("netsuite-split-sales-order");

export const metadata = getPostMetadata(post);

const DOCS = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";

const splitOrShip = [
  [
    "Some items ship now and others later",
    "Keep one order and create several fulfillments",
  ],
  [
    "The order is too large to open, edit or process reliably",
    "Split it into child orders",
  ],
  [
    "Different teams or warehouses handle different lines",
    "Try separate fulfillments first. Split if your process needs separate orders",
  ],
  [
    "Each part needs its own approval, terms or billing",
    "Split it into child orders",
  ],
];

const splitRules = [
  ["Number of lines", "Very large orders from a marketplace or EDI"],
  ["Ship-from location", "Each warehouse works on its own order"],
  ["Ship date or stock status", "Preorder items should not hold in-stock items"],
  ["Item type or vendor", "Drop-ship items follow a different process"],
];

const carryOver = [
  ["Customer, addresses and PO number", "Copy to every child order"],
  [
    "Item, quantity, unit and rate",
    "Copy exactly. Do not let NetSuite look up a new price",
  ],
  [
    "Order-level discount",
    "Decide how to divide it, and where the rounding cents go",
  ],
  ["Shipping charge", "Put it on one child order, or divide it"],
  ["Tax", "Compare the total of the children with the original"],
  [
    "Deposit or card authorization",
    "Agree the rule with finance before you build",
  ],
  [
    "Marketplace order number",
    "Store it on every child, so updates can find their way back",
  ],
];

const faqs = [
  {
    question: "Can NetSuite split a sales order automatically?",
    answer:
      "NetSuite can create several fulfillments from one sales order as standard. We are not aware of a standard button that divides one sales order into several separate sales orders, so that part is usually done with SuiteScript.",
  },
  {
    question: "How many lines can a NetSuite sales order have?",
    answer:
      "Oracle's help lists a limit of 500 lines for a sales order, and up to 1,000 lines for sales orders created by SOAP web services. It also warns that transactions with more than 1,000 lines can slow down or time out.",
  },
  {
    question: "Should the split run when the order is saved?",
    answer:
      "For small orders it can. For large orders, it is safer to mark the order when it is saved and let a map/reduce script do the split in the background.",
  },
  {
    question: "What happens to the original order after the split?",
    answer:
      "Keep it for reference, but make sure it cannot be fulfilled or billed as well. A common approach is to close it after the child orders are created and the totals have been checked.",
  },
];

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed";

export default function SplitSalesOrderPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Are large orders slowing your team down?"
      ctaText="We build SuiteScript automation that splits large sales orders into child orders your team can fulfill."
      ctaButton="Tell us about your orders"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> If you only need to ship items at different times, do not split the sales order. Create several fulfillments from it. If you need separate orders, use a SuiteScript map/reduce script that groups the lines, creates one child order per group, checks the totals, and only then closes the original.
      </p>

      <Diagram
        name="netsuite-split-order-or-fulfillment"
        alt="Split the order or the fulfillment? Some items ship now and others later: keep one order and create several fulfillments. The order syncs through NetSuite Connector: split the fulfillments with Pick, Pack, and Ship, not the order. Each part needs its own approval, terms or billing: split it into child orders. The order is too large to save reliably: split it with a map/reduce script, in groups your forms can save. Children are ready and totals match: only then close the original order."
        caption="Start with the simplest option that works. Based on Oracle's sales order and NetSuite Connector pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1165 }}
      />

      <H2>First, do you really need to split the order?</H2>
      <p>
        Splitting creates more records to bill, track and explain. Check the simpler option first.
      </p>
      <DataTable
        label="When to split an order and when to split the fulfillment"
        headers={["Your situation", "Where to start"]}
        rows={splitOrShip}
      />
      <p>
        Be careful if your web store or marketplace syncs through NetSuite Connector. Oracle says that if you split the sales order in NetSuite, <a href={`${DOCS}/section_164077219733.html`} className={linkClass}>posting the fulfillment back to the storefront gives an error</a>. It recommends splitting the fulfillments with Pick, Pack, and Ship instead. With any other connector, ask the vendor the same question before you build.
      </p>

      <H2>How large is too large?</H2>
      <p>
        Oracle lists <a href={`${DOCS}/article_159361107074.html`} className={linkClass}>500 lines as the limit for a sales order</a>, and warns that transactions with more than 1,000 lines can affect performance or time out. Orders created by SOAP web services <a href={`${DOCS}/chapter_N1215966.html`} className={linkClass}>can have up to 1,000 lines</a>.
      </p>
      <p>
        Your practical limit may be lower. Scripts, workflows and tax calculation can all add time to each save. Test with your own forms and choose a size that saves comfortably.
      </p>

      <H2>Choose the rule for the split</H2>
      <DataTable
        label="Common rules for splitting a sales order"
        headers={["Split by", "When it fits"]}
        rows={splitRules}
      />
      <p>
        Write the rule in one sentence that your warehouse team agrees with. If it needs a long explanation, the script will be hard to support too.
      </p>

      <H2>Why a map/reduce script fits</H2>
      <p>
        NetSuite designed <a href={`${DOCS}/section_4387799161.html`} className={linkClass}>map/reduce scripts</a> for large amounts of data that can be divided into small, independent parts. Each child order is one such part. A typical design looks like this:
      </p>
      <ol>
        <li><strong>Mark the order.</strong> When an order meets the rule, set a &quot;ready to split&quot; field on it.</li>
        <li><strong>Get the lines.</strong> The script searches for marked orders and returns their lines.</li>
        <li><strong>Group the lines.</strong> The map stage gives each line a key, such as the original order ID plus a part number.</li>
        <li><strong>Create the child orders.</strong> The reduce stage runs once for each key and creates one child order.</li>
        <li><strong>Check and close.</strong> When every child exists and the totals match, close the original and record the result.</li>
      </ol>
      <p>
        Keep each step small. One run of the reduce function can use <a href={`${DOCS}/section_4480364878.html`} className={linkClass}>5,000 usage units and 15 minutes</a>, and the map function has only 1,000 units and 5 minutes.
      </p>

      <H2>The most important part: no duplicate orders</H2>
      <p>
        A map/reduce script can be interrupted and started again, for example during NetSuite maintenance. NetSuite cleans up its own temporary data, but <a href={`${DOCS}/section_1490987232.html`} className={linkClass}>it does not delete the records your script created</a>. Without a check, the same child order can be created twice.
      </p>
      <p>
        Give every child order a key that is always the same for the same part, and look for that key before you create anything:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Simplified example of a reduce function that avoids duplicate orders"><code>{`const reduce = (context) => {
  // Example key: "84512-3" = original order 84512, part 3
  const splitKey = context.key;

  const existing = search.create({
    type: search.Type.SALES_ORDER,
    filters: [
      ['mainline', 'is', 'T'], 'and',
      ['custbody_split_key', 'is', splitKey]
    ]
  }).run().getRange({ start: 0, end: 1 });

  if (existing.length > 0) return; // already created

  const lines = context.values.map((value) => JSON.parse(value));
  createChildOrder(splitKey, lines);
};`}</code></pre>
      <p>
        This is a simplified example. The custom field and the createChildOrder function are placeholders for your own. Test any version in a sandbox before you use it.
      </p>

      <H2>What every child order must carry</H2>
      <DataTable
        label="Information to carry to child orders"
        headers={["Information", "What to decide"]}
        rows={carryOver}
      />
      <p>
        Also add a link from each child to the original order. Your support team will need it when a customer calls with the original number.
      </p>

      <H2>When to close the original order</H2>
      <p>
        While the original and the children are both open, the same demand can be counted twice. Keep the original away from the warehouse from the start, for example with a status or a field that your fulfillment searches exclude.
      </p>
      <p>
        Close it only after all the children are created and checked. If one child fails, the original should stay marked, so that someone can see it and run it again.
      </p>

      <H2>How we approached it for a logistics business</H2>
      <p>
        A global logistics and freight business had oversized sales orders from a marketplace channel. They had to be broken into child orders that could be fulfilled, at scale. We automated a multi-order workflow with SuiteScript and map/reduce that splits large sales orders into child orders for downstream fulfillment. See <Link href="/case-studies#order-splitting" className={linkClass}>the order-splitting case study</Link>.
      </p>

      <H2>What to test before launch</H2>
      <ol>
        <li>An order just below and just above your limit</li>
        <li>Your largest real order</li>
        <li>An order with a discount, shipping charge and tax</li>
        <li>Kits, and items sold in different units</li>
        <li>Stopping the script halfway and running it again</li>
        <li>One line that fails, such as an inactive item</li>
        <li>An order that someone edits while it is being split</li>
        <li>Tracking numbers going back to the marketplace</li>
        <li>The total of the children against the original, to the cent</li>
      </ol>
      <p>
        If you are splitting orders because of preorder items, read our guide to <Link href="/blogs/suitecommerce-preorders-backorders" className={linkClass}>preorders and backorders in SuiteCommerce</Link>. If your current split script is written in SuiteScript 1.0 or 2.0, see <Link href="/services/suitescript-2-1-migration" className={linkClass}>how we move scripts to SuiteScript 2.1</Link>.
      </p>
    </ArticleLayout>
  );
}
