import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("shiphawk-live-rates-suitecommerce-checkout");

export const metadata = getPostMetadata(post);

const startingPoints = [
  [
    "Standard checkout and simple rules",
    "ShipHawk's ready-made integration",
  ],
  ["Customized checkout", "Review the checkout code first"],
  [
    "Rules based on customer, item or warehouse",
    "Try ShipHawk's rules, then custom work for the gaps",
  ],
  [
    "Rates are slow, missing or wrong",
    "Find the cause before adding more code",
  ],
];

const faqs = [
  {
    question: "How does ShipHawk connect to NetSuite?",
    answer:
      "ShipHawk describes itself as a Hybrid SuiteApp that connects to NetSuite through its own APIs, without a separate iPaaS tool. Staff can get rates on the item fulfillment record, and shipping data is written back to the item fulfillment.",
  },
  {
    question: "Does ShipHawk work with SuiteCommerce?",
    answer:
      "Yes. ShipHawk lists ready-made integrations for both NetSuite SuiteCommerce and SuiteCommerce Advanced.",
  },
  {
    question: "Do I need a developer to add ShipHawk rates?",
    answer:
      "Not always. You usually need one if your checkout is customized or your rules go beyond ShipHawk's settings.",
  },
  {
    question: "Can SuiteCommerce show freight (LTL) rates at checkout?",
    answer:
      "ShipHawk says its in-cart rating supports parcel, LTL and full-truckload.",
  },
  {
    question:
      "Why are my checkout rates different from my real shipping costs?",
    answer:
      "Common causes are missing item weights or sizes, and orders that are packed differently from the estimate.",
  },
];

export default function ShipHawkRatesPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Need help with checkout rates?"
      ctaText="We connect shipping rates to SuiteCommerce checkout and fix integrations that are slow or wrong."
      ctaButton="Tell us about your checkout"
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> ShipHawk lists ready-made integrations for SuiteCommerce and SuiteCommerce Advanced, so start there. You usually need a developer when your checkout is customized, your shipping rules are unusual, or rates are slow, missing or wrong.
      </p>

      <H2>Why live rates matter</H2>
      <p>
        With flat or weight-based rates, you either charge too much and risk losing the order, or charge too little and pay the difference. This hurts most with heavy, large or multi-box orders. Live rates use the real cart and address, so the price is closer to what the carrier will charge you.
      </p>

      <H2>What NetSuite offers on its own</H2>
      <p>
        NetSuite shipping items can charge a flat rate, a rate by weight or a rate by order total.
      </p>
      <p>
        NetSuite also has an older integration with FedEx, UPS and USPS that can show real-time rates on the website. There are two limits to know:
      </p>
      <ul>
        <li>It is <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1263996.html" className={linkClass}>not available to new customers</a>. Existing customers have limited support until they move to NetSuite Ship Central.</li>
        <li>Its <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1278765.html" className={linkClass}>UPS rates are calculated from weight</a>, shipping method, pickup frequency and zip codes. NetSuite notes that the final cost can vary with package size.</li>
      </ul>
      <p>
        If you plan to use Ship Central, ask NetSuite whether it can show rates in your website checkout before you decide.
      </p>

      <H2>What ShipHawk adds</H2>
      <p>
        According to <a href="https://shiphawk.com/solutions/shopping-cart-shipping/" className={linkClass}>ShipHawk</a>, its in-cart rating offers:
      </p>
      <ul>
        <li>Parcel, LTL and full-truckload rates in one system</li>
        <li>Your own negotiated carrier rates</li>
        <li>Rules to mark rates up or down, offer free shipping or filter carriers</li>
        <li>Packing logic that uses product sizes and weights to choose boxes or pallets</li>
      </ul>

      <H2>How does ShipHawk work with NetSuite?</H2>
      <p>
        Checkout rates are only one part. ShipHawk&apos;s <a href="https://shiphawk.com/solutions/netsuite-shipping-software/" className={linkClass}>NetSuite shipping page</a> describes the wider integration:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>A Hybrid SuiteApp.</strong> ShipHawk connects to NetSuite through its own APIs, without a separate iPaaS tool.</li>
        <li><strong>Rates on the item fulfillment.</strong> Warehouse staff click Get Rates on the item fulfillment record to see parcel and LTL rates.</li>
        <li><strong>Data written back.</strong> Shipping data is written back to the item fulfillment automatically, which partners can use for ASNs.</li>
        <li><strong>A separate web tool for the warehouse.</strong> By default, warehouse users print labels and dispatch shipments in ShipHawk&apos;s own web tool. A fully NetSuite-based process is possible as a custom setup through ShipHawk&apos;s APIs.</li>
        <li><strong>Product sizes and weights.</strong> Smart Packing needs them to choose boxes or pallets. ShipHawk offers a dimensioner that writes them back to the item record.</li>
      </ul>
      <p>
        That last point matters for checkout too: if items in NetSuite have no weights or sizes, the rates shown to shoppers will be wrong. Check this before you connect checkout.
      </p>

      <H2>What to prepare in NetSuite</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Weights and dimensions on every item you ship, including kits and matrix items.</li>
        <li>A clear list of shipping methods (ship items) and how each maps to a ShipHawk service.</li>
        <li>Your warehouse locations, if you ship from more than one.</li>
        <li>Your carrier accounts, so ShipHawk can use your negotiated rates.</li>
        <li>A sandbox, so rates and write-back can be tested without touching live orders.</li>
      </ul>

      <H2>How the connection works</H2>
      <p>
        The exact setup depends on your site, but the flow is usually:
      </p>
      <ol>
        <li>The customer enters a shipping address.</li>
        <li>The cart items, quantities, weights and sizes are sent to ShipHawk.</li>
        <li>ShipHawk applies your rules and returns rates.</li>
        <li>Checkout shows the shipping options.</li>
        <li>The chosen method and cost are saved on the NetSuite sales order.</li>
      </ol>
      <p>
        In a custom build, a SuiteCommerce extension can handle what the customer sees, and Scriptable Cart can apply the shipping cost to the order. Scriptable Cart is NetSuite&apos;s way to run SuiteScript in the web store cart.
      </p>

      <H2>Ready-made integration or custom work?</H2>
      <DataTable
        label="Where to start, by situation"
        headers={["Your situation", "Best starting point"]}
        rows={startingPoints}
      />

      <H2>Common problems</H2>
      <ul>
        <li><strong>Missing weights or sizes.</strong> The rate is only as good as the item data. Check this first.</li>
        <li><strong>Slow checkout.</strong> Scriptable Cart functions <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_63082620519.html" className={linkClass}>run much more often</a> than people expect. Save results and reuse them, so the same rate is not requested again and again.</li>
        <li><strong>No backup rate.</strong> If the rate service does not answer, the customer still needs a way to check out.</li>
        <li><strong>Scripts that trigger each other.</strong> Changing a field can start another recalculation, which can become a loop.</li>
        <li><strong>Different rates later.</strong> The order may be packed differently from the estimate. Compare checkout rates with your real shipping costs.</li>
      </ul>

      <H2>How we approached it</H2>
      <p>
        A high-volume specialty retail storefront needed accurate carrier rates during checkout. We <Link href="/services/netsuite-integrations" className={linkClass}>integrated ShipHawk</Link> through a Scriptable Cart implementation and a SuiteCommerce extension for real-time shipping calculation. See <Link href="/case-studies#shiphawk-checkout-rates" className={linkClass}>the ShipHawk case study</Link>.
      </p>

      <H2>What to test before launch</H2>
      <ol>
        <li>One small item</li>
        <li>An order that needs several boxes</li>
        <li>A heavy or oversized order</li>
        <li>An address in Alaska, Hawaii or Canada, if you ship there</li>
        <li>Changing the address after rates are shown</li>
        <li>Changing the quantity after rates are shown</li>
        <li><Link href="/blogs/suitecommerce-free-shipping-rules" className={linkClass}>Free shipping</Link> and discount codes</li>
        <li>An item with no weight</li>
        <li>The rate service not answering</li>
        <li>The shipping method and cost saved on the sales order</li>
      </ol>
      <p>
        Run these in a sandbox first.
      </p>
      <p>
        If your store sells preorders, also test a cart that mixes preorder and in-stock items, because it may ship in more than one delivery. See our guide to <Link href="/blogs/suitecommerce-preorders-backorders" className={linkClass}>preorders and backorders in SuiteCommerce</Link>.
      </p>
      <p>
        Need live rates set up in your checkout? See how we work as a <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> on checkout and shipping integrations.
      </p>
    </ArticleLayout>
  );
}
