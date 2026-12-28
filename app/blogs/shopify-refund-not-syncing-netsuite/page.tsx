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

const post = getBlogPost("shopify-refund-not-syncing-netsuite");

export const metadata = getPostMetadata(post);

const DOCS = "https://docs.celigo.com/hc/en-us/articles";
const FORUM = "https://connective.celigo.com/t";
const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed";

const errorTable = [
  ["No invoice/cash sale found in NetSuite", "The order is not billed yet, or the refund cannot be matched to it"],
  ["Please enter value(s) for: Tax Code", "The refund has an amount but no items"],
  ["MLI_LOCATION_REQUIRED", "The refunded items have no location"],
  ["Please configure the inventory detail for this line", "The item uses lot or serial numbers"],
  ["The total can not be negative", "Often an exchange, with tax-inclusive prices"],
];

const faqs = [
  {
    question: "Does a Shopify refund create a credit memo or a cash refund in NetSuite?",
    answer:
      "It depends on how the order was billed. An order billed as a cash sale gets a cash refund. An order billed with an invoice gets a credit memo.",
  },
  {
    question: "Why is there a Shopify Refund Adjustment line on my refund?",
    answer:
      "Celigo adds it when the amount refunded in Shopify does not equal the lines plus tax. It is normal for shipping-only or partial amounts. If it equals the VAT on the order, check your tax settings.",
  },
  {
    question: "Can I refund an amount without returning stock?",
    answer:
      "Yes. In Shopify, refund the amount without a quantity and do not restock. In Celigo, choose a non-inventory item in the setting that tracks order refund adjustments as a line item.",
  },
  {
    question: "Will retrying a failed refund create it twice?",
    answer:
      "Celigo marks refunds that have synced, so the same refund is not sent again. If someone entered the refund in NetSuite by hand, that mark is missing. Check NetSuite before you retry.",
  },
];

export default function ShopifyRefundNotSyncingPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Refunds still not matching?"
      ctaText="We follow a failed refund from Shopify to NetSuite, fix the setting, mapping or script behind it, and help you clear the ones that are stuck."
      ctaButton="Send us the error"
      service={{
        href: "/services/shopify-netsuite-integration",
        label: "Shopify NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> A Shopify refund needs a billed order in NetSuite to attach to. If the order has no cash sale or paid invoice yet, the refund fails. Check that first. If the order is billed, the usual causes are a refund without items, a missing location, lot or serial numbers, or tax settings. Fix the cause, then retry the refund.
      </p>
      <p>
        This guide is for stores that connect Shopify and NetSuite with Celigo&apos;s integration app. The NetSuite rules are the same with other connectors, but the setting names differ.
      </p>

      <H2>What a refund needs in NetSuite</H2>
      <p>
        In Shopify, you refund the order itself. In NetSuite, a refund is a separate transaction, and its type depends on how the order was billed:
      </p>
      <Diagram
        name="shopify-refund-netsuite-diagram"
        alt="Diagram showing how a Shopify refund is recorded in NetSuite. A cash sale gets a cash refund, a paid invoice gets a credit memo, and an order that is not billed or not paid has nothing to attach the refund to."
        caption="How the order was billed in NetSuite decides what the refund becomes."
        desktop={{ width: 800, height: 373 }}
        mobile={{ width: 360, height: 553 }}
      />
      <p>
        Oracle describes both routes: a <a href={`${ORACLE}/section_N1247359.html`} className={linkClass}>refund of a cash sale</a> and a <a href={`${ORACLE}/section_N1312244.html`} className={linkClass}>credit memo for a customer return</a>. Celigo&apos;s <a href={`${DOCS}/228224387-Sync-order-refunds-between-Shopify-and-NetSuite`} className={linkClass}>refund sync article</a> says a refund that uses a credit memo needs a paid invoice.
      </p>

      <H2>Match your error to the cause</H2>
      <DataTable
        label="Shopify to NetSuite refund errors and their causes"
        headers={["Error", "Likely cause"]}
        rows={errorTable}
      />

      <H2>No invoice or cash sale found</H2>
      <p>
        Open the sales order in NetSuite. If it is not billed, that is the reason. It can happen when a customer cancels soon after ordering: Shopify refunds at once, but many companies bill in NetSuite only after fulfillment.
      </p>
      <ol>
        <li>Check that the flow that bills orders has run, and that the invoice is paid.</li>
        <li>If the order was cancelled before it shipped, ask your finance team how to record it. There is no invoice to refund, so the sales order and the customer&apos;s payment need their own treatment.</li>
        <li>Once the order is billed and paid, retry the refund.</li>
      </ol>
      <p>
        If the order is billed and you still see this error, check the refund flow&apos;s mappings. Celigo&apos;s <a href={`${DOCS}/360056374252-Resolve-Shopify-refund-errors`} className={linkClass}>refund error article</a> points to the import that posts order refunds to NetSuite. Also check whether the order has more than one invoice, which is harder for the app to match.
      </p>

      <H2>Refunds with an amount but no items</H2>
      <p>
        Say you refund $10 for a late delivery. Shopify can store that as an adjustment, with no items in it. NetSuite needs a line to record it on, so the refund can fail with a tax code error.
      </p>
      <p>
        The fix is a Celigo setting: <strong>NetSuite item to track order refund adjustments as a line item</strong>. Choose a non-inventory item made for this purpose. In a <a href={`${FORUM}/syncing-refunds-from-shopify-to-netsuite-without-refund-line-items/852`} className={linkClass}>Celigo community thread</a>, a user with the same problem said this setting helped.
      </p>

      <H2>Location and inventory detail errors</H2>
      <p>
        If you use several locations, NetSuite wants to know where the returned item goes. An item that never shipped may have no location yet. A <a href={`${FORUM}/how-does-celigo-handle-refunds-for-unfilled-items/470`} className={linkClass}>reply in Celigo&apos;s community</a> suggests setting a default refund location, or mapping one in the flow.
      </p>
      <p>
        For items with lot or serial numbers, NetSuite asks which lot came back, and the Shopify refund may not say. Celigo has a setting for a <a href={`${FORUM}/regarding-shopify-netsuite-refund-sync/5777`} className={linkClass}>substitute item</a> for kits, lot-numbered and serialized items. The refund then records the money, and your warehouse handles the stock separately.
      </p>

      <H2>The refund syncs, but the amount is wrong</H2>
      <p>
        This one is easy to miss because nothing fails. It affects stores with tax-inclusive prices, such as those selling to the UK or EU. In a <a href={`${FORUM}/celigo-shopify-refund-to-netsuite-refund-flow-ia-flows/6171`} className={linkClass}>thread that was still open in November 2026</a>, a reply explains that the app adds a balancing line:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Example of the refund adjustment calculation">
        <code>{`Adjustment = amount refunded - (line subtotal + line tax)

Example, 100.00 plus 20% VAT, so 120.00 refunded:
120.00 - (120.00 + 20.00) = -20.00

NetSuite refund total: 100.00
Shopify refund total:  120.00`}</code>
      </pre>
      <p>
        The subtotal from Shopify already contains the VAT, so the VAT is counted twice and then taken off again. The signs are a <strong>Shopify Refund Adjustment</strong> line equal to the VAT, and a NetSuite refund that is too small.
      </p>
      <p>
        The replies suggest checking <strong>Settings &gt; Order &gt; Tax</strong>:
      </p>
      <ul>
        <li><strong>Sync GST/VAT for the customer country</strong> is the preferred option, but one user did not have it in their edition of the app.</li>
        <li><strong>Deduct GST/VAT from the order total</strong> can work for a store where every price includes VAT. The advice is not to use it if the same store also sells to the US without tax in the price.</li>
      </ul>
      <p>
        One reply also says a related defect was fixed in release 2026.10.1, so make sure your app is up to date. These settings change future orders, and they do not repair refunds that are already in NetSuite. Test them in a sandbox first, and ask Celigo support if the thread does not match your case.
      </p>

      <H2>Exchanges and negative totals</H2>
      <p>
        When a customer swaps one item for another, the refund and the new item meet in one transaction. With tax-inclusive prices, the tax can push the total below zero, and NetSuite rejects it. Celigo called this a <a href={`${FORUM}/netsuite-shopify-ia-refund-graphql-the-total-can-not-be-negative/6088`} className={linkClass}>known issue in 2026</a> and announced a fix for May, but the last post there says the error was still happening in testing. If you see it, update the app, test one exchange in a sandbox, and send Celigo support the result.
      </p>

      <H2>How to clear refunds that are stuck</H2>
      <ol>
        <li>List the failed refunds and group them by error.</li>
        <li>Look in NetSuite for refunds someone already entered by hand. Mark those errors as resolved in Celigo instead of retrying them.</li>
        <li>Fix one cause, then retry two or three refunds of that type.</li>
        <li>Compare amount, tax and items with Shopify. If they match, retry the rest.</li>
        <li>Check that the accounting period is still open. If it is closed, ask finance which date to use.</li>
      </ol>

      <H2>How to catch refund gaps early</H2>
      <p>
        Once a week, compare the total refunded in Shopify with the cash refunds and credit memos in NetSuite for the same dates. Errors show you the refunds that failed. Only a comparison shows you the ones that synced with the wrong amount.
      </p>

      <H2>When you need a developer</H2>
      <ul>
        <li>Refunds need rules the app does not have, such as store credit or restocking fees.</li>
        <li>A NetSuite script or workflow stops the refund from saving.</li>
        <li>You sell with and without tax in the price from one store.</li>
        <li>Months of refunds have the wrong amount and need a bulk correction.</li>
      </ul>

      <H2>Related reading</H2>
      <p>
        If order totals are wrong as well, see <Link href="/blogs/netsuite-item-group-wrong-prices" className={linkClass}>why NetSuite item group prices go wrong</Link>. For other errors, see <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>Common Celigo NetSuite Errors and How to Fix Them</Link>.
      </p>
    </ArticleLayout>
  );
}
