import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("suitecommerce-cancel-order");

export const metadata = getPostMetadata(post);

const DOCS = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";

const statuses = [
  ["Pending Approval", "Yes, with the standard button", "Cancel Order"],
  [
    "Pending Fulfillment",
    "No. Needs a request or custom work",
    "Close Order",
  ],
  [
    "Partially Fulfilled",
    "No. Handle it case by case",
    "Invoice what has shipped, then close the rest",
  ],
  ["Fully shipped", "No. This is a return", "Return process"],
];

const customRules = [
  ["Time", "Within a set time after the order is placed"],
  ["Warehouse progress", "Only if picking has not started"],
  ["Item type", "Not for custom-made or drop-ship items"],
  ["Payment", "Only for payment methods your team can reverse"],
  ["Customer type", "Wholesale orders go to the account manager"],
];

const faqs = [
  {
    question: "Why can't my customers see the Cancel Purchase button?",
    answer:
      "The most likely reason is the order status. Oracle says the button does not appear when the sales order is in any status other than Pending Approval. If your orders go straight to Pending Fulfillment, customers will not see it.",
  },
  {
    question: "Can a canceled sales order be reopened in NetSuite?",
    answer:
      "No. Canceled is a final status, so you need to copy the order or create it again. An order that was closed, not canceled, can be reopened.",
  },
  {
    question: "Does canceling an order refund the customer?",
    answer:
      "Not always. Canceling can release a card authorization if your payment gateway supports it. If the money has already been captured, the customer needs a refund.",
  },
  {
    question: "Can customers cancel only one item from an order?",
    answer:
      "The standard button is for the whole purchase. Canceling one line needs custom work, and you must decide what happens to discounts, shipping and free gifts.",
  },
];

export default function CancelOrderPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Want customers to cancel without calling you?"
      ctaText="We build controlled order cancellation for SuiteCommerce stores, with rules that protect your warehouse."
      ctaButton="Tell us your cancellation rules"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> SuiteCommerce Advanced already has a Cancel Purchase button in My Account. It appears only while the sales order is in Pending Approval status. If your orders are approved right away, customers will not see it, and you need a custom option with your own rules.
      </p>

      <H2>What SuiteCommerce gives you as standard</H2>
      <p>
        Oracle added the button in the <a href={`${DOCS}/section_4472605271.html`} className={linkClass}>Mont Blanc release of SuiteCommerce Advanced</a>. The customer opens the order in My Account and clicks Cancel Purchase on the Purchase Details page. It does not need any setup or code.
      </p>
      <p>
        The limit is the order status. If it is anything other than Pending Approval, the order cannot be canceled there and the button does not appear. If you use SuiteCommerce and not SuiteCommerce Advanced, place a test order and check what your own version shows.
      </p>

      <H2>Why the button is often missing</H2>
      <p>
        NetSuite has a <a href={`${DOCS}/section_N1388149.html`} className={linkClass}>Default Sales Order Status preference</a>. Oracle tells companies without an approval process to choose Pending Fulfillment. An order that starts in that status has already passed the only stage where the standard button works.
      </p>
      <p>
        To check your store, place a test order, open it in NetSuite and look at the status. Then open the same order in My Account.
      </p>
      <p>
        Do not change the default status just to make the button appear. It also means that someone, or a workflow, must approve every order before it ships.
      </p>

      <H2>What can be canceled at each stage</H2>
      <DataTable
        label="Order cancellation by sales order status"
        headers={[
          "Order status",
          "Can the customer cancel it?",
          "What your team uses in NetSuite",
        ]}
        rows={statuses}
      />
      <p>
        Cancel and close are not the same. <a href={`${DOCS}/section_N1220604.html`} className={linkClass}>Canceled is a final status</a> that cannot be undone. A <a href={`${DOCS}/section_4698204292.html`} className={linkClass}>closed order</a> can be reopened later, and it keeps the record of what was already completed.
      </p>

      <H2>What happens to the payment</H2>
      <p>
        If the card was only authorized, NetSuite <a href={`${DOCS}/bridgehead_N1570067.html`} className={linkClass}>sends a void request to the payment gateway</a> when the order is canceled or closed. Three things to check:
      </p>
      <ul>
        <li>Oracle says voiding from within NetSuite is supported only for the CyberSource and MerchantE gateways. If your gateway does not support it, you void the authorization in your merchant account.</li>
        <li>The gateway can reject the request. The order is then canceled in NetSuite, but the hold stays on the customer&apos;s card.</li>
        <li>If the payment was already captured, a void is not enough. The customer needs a refund.</li>
      </ul>
      <p>
        Tell the customer when to expect the money back. Otherwise, you replace &quot;please cancel my order&quot; calls with &quot;where is my refund&quot; calls.
      </p>

      <H2>Rules for a custom cancel option</H2>
      <p>
        If customers need to cancel after approval, decide the rules before anyone writes code:
      </p>
      <DataTable
        label="Common rules for self-service cancellation"
        headers={["Rule", "Example"]}
        rows={customRules}
      />

      <H2>Cancel at once, or send a request?</H2>
      <ul>
        <li><strong>Cancel at once.</strong> Best when the order is still untouched. The customer gets a clear answer, and your team does nothing.</li>
        <li><strong>Send a request.</strong> Best when the warehouse may have started. The order is put on hold, and a person decides.</li>
      </ul>
      <p>
        You can also use both: cancel at once in the first stage, and send a request after that.
      </p>

      <H2>How a custom option works</H2>
      <ol>
        <li>An extension shows the button in My Account only when the order qualifies.</li>
        <li>The customer confirms and can choose a reason.</li>
        <li>A script in NetSuite <strong>checks the rules again</strong>. The page may have been open for an hour, and the order may have shipped.</li>
        <li>The script also checks that the order belongs to the customer who is logged in.</li>
        <li>The order is closed or put on hold, and the payment step starts.</li>
        <li>The customer and your team get an email, and the reason is saved on the order.</li>
      </ol>
      <p>
        If orders are sent to an outside warehouse or a 3PL, add one more step. The cancellation must reach them too, or the order can still ship.
      </p>

      <H2>How we approached it</H2>
      <p>
        A SuiteCommerce store wanted to give eligible customers a way to cancel orders without creating unnecessary work for its service team. We added a controlled self-service cancellation option to the storefront, using SuiteCommerce Advanced and SuiteScript.
      </p>

      <p>
        If you want a developer to build cancellation rules like this for your store, our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> page explains how we work.
      </p>

      <H2>What to test before launch</H2>
      <ol>
        <li>An order in each status</li>
        <li>An order that is approved while the customer has the page open</li>
        <li>Clicking the button twice</li>
        <li>One customer trying to open another customer&apos;s order</li>
        <li>Each payment method, including gift cards</li>
        <li>An order with a coupon or a free gift</li>
        <li>An order that was already sent to the warehouse</li>
        <li>The emails to the customer and to your team</li>
        <li>Stock becoming available again</li>
      </ol>
      <p>
        If you sell preorders, plan both together, because a customer may want to cancel when a release date moves. See our guide to <Link href="/blogs/suitecommerce-preorders-backorders" className={linkClass}>preorders and backorders in SuiteCommerce</Link>.
      </p>
    </ArticleLayout>
  );
}
