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

const post = getBlogPost("suitecommerce-checkout-errors");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const PATCHES = `${ORACLE}/section_157542784172.html`;
const o = (id: string) => `${ORACLE}/${id}.html`;

const paymentRows: [string, string, string, string][] = [
  ["PayPal order shows “below the minimum order amount of 0”", "Mont Blanc", "The order is created anyway. Extend past() in the PayPal payment module", "section_1491837706"],
  ["“Continue to External Payment” sends the shopper back to the start", "Vinson", "17.1 replaced the HOLD status with PENDING. Extend ExternalPayment.Model", "section_1550857801"],
  ["Cancel on the external payment page gives a 404", "Elbrus, Vinson", "Wrong URL value in the external payment view. Extend its render()", "section_1550799539"],
  ["Shopper must re-enter card details to place the order", "SCA (Oracle names no release)", "Extend the credit card payment module", "section_1524073741"],
  ["No payment review page after a Windcave payment", "Kilimanjaro to 2021.2.3", "Override ExternalPayment.Model to accept the SUCCESS status", "article_4133959411"],
  ["New Mastercard 2-series cards are rejected", "Before Elbrus", "Update the card number pattern (Elbrus and later support it)", "section_1505315777"],
];

const deliveryRows: [string, string, string, string][] = [
  ["Not all delivery methods show in One Page Checkout", "SCA, often after a guest enters a zip code", "Extend mountToApp() in CheckoutSkipLogin.js", "section_1505491372"],
  ["Delivery options vanish after editing the cart", "Site Builder Extensions only", "Oracle patch for that flow", "section_1506626200"],
  ["Edited shipping address not shown on Review Your Order", "Aconcagua, Kilimanjaro", "Override the ShowShipments.js file of the ship method module", "section_1556903308"],
  ["Service or download items cleared from the cart outside the US", "Kilimanjaro, SuiteTax off", "Override LiveOrder.Model.js so a default address is set", "article_164034422892"],
];

const totalsRows: [string, string, string, string][] = [
  ["Wrong discounted subtotal or strike-through prices", "SCA (Oracle names no release)", "Extend getContext() in Transaction.Line.Views", "section_1557259634"],
  ["Percentage inline promotion does not update the amount", "Vinson, Mont Blanc, Denali", "Extend getContext() in ItemViews", "section_156209087157"],
  ["Order confirmation and thank you page is blank", "SCA (Oracle names no release)", "Extend confirmationCreateResult() in LiveOrder.Model", "section_1506018965"],
  ["No confirmation page with one page checkout and external payment", "Vinson, Elbrus", "A preventDefault option should be prevent_default. Override the OPC steps file", "section_1556563519"],
];

const toRows = (rows: [string, string, string, string][]) =>
  rows.map(([what, release, fix]) => [what, release, fix]);

function Sources({ rows }: { rows: [string, string, string, string][] }) {
  return (
    <p className="text-[15px]">
      Oracle patch pages:{" "}
      {rows.map(([what, , , id], i) => (
        <span key={id}>
          <a href={o(id)} className={linkClass}>{what.replace(/[“”]/g, "")}</a>
          {i < rows.length - 1 ? "; " : "."}
        </span>
      ))}
    </p>
  );
}

const faqs = [
  {
    question: "Why does my SuiteCommerce checkout show an error but still create the order?",
    answer:
      "Oracle documents this for PayPal on Mont Blanc: the message “Your order is below the minimum order amount of 0” appears, but the sales order is created. Check NetSuite for the order before the shopper tries again, so you do not get duplicates.",
  },
  {
    question: "Where do I find Oracle's fixes for SuiteCommerce Advanced checkout bugs?",
    answer:
      "In the SCA Patches section of the NetSuite help, under Patch Instructions. Most pages name the affected releases, explain the cause and include the code to extend or override.",
  },
  {
    question: "Do these patches apply to SuiteCommerce (not Advanced)?",
    answer:
      "Mostly no. They are for SuiteCommerce Advanced and some Site Builder Extensions releases, where you own the source code. SuiteCommerce sites get fixes through Oracle's managed updates.",
  },
  {
    question: "Should I patch or upgrade?",
    answer:
      "A patch fixes one problem quickly. If your release has several of these issues, or you are many releases behind, an upgrade may cost less over time. Weigh both before you start.",
  },
  {
    question: "How do I find which release my store is on?",
    answer:
      "Look at the module versions in your SCA source (the number after @ in folder names such as CheckoutApplication@X.Y.Z), or ask whoever last deployed the site. Oracle's patch pages are matched to release names such as Vinson, Elbrus or Kilimanjaro.",
  },
];

export default function CheckoutErrorsPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Is checkout losing you orders?"
      ctaText="Send us the error, the step where it happens and your release. We match it to a known issue or find the custom code behind it, and fix it."
      ctaButton="Report a checkout problem"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Many SuiteCommerce Advanced checkout errors are known bugs in a specific release, and Oracle publishes a patch for each one. Match what the shopper sees and your release to the tables below, then apply Oracle&apos;s patch in a custom module. If nothing matches, the cause is usually a customization or an extension.
      </p>

      <Diagram
        name="suitecommerce-checkout-error-steps"
        alt="SuiteCommerce checkout errors: where to start. Error shown but the order was created: check NetSuite for the order before the shopper retries. External payment loops back or gives a 404: compare your release with Oracle's external payment patches. Delivery methods are missing: test the same address as guest and logged in, then check the One Page Checkout patch. Totals or discounts are wrong: check the promotion and checkout summary patches for your release. Nothing matches your release: switch off extensions one by one in a sandbox."
        caption="Start with what the shopper sees. Based on Oracle's SCA patch instructions."
        desktop={{ width: 800, height: 667 }}
        mobile={{ width: 360, height: 1180 }}
      />

      <H2>First: find your release</H2>
      <p>
        Oracle&apos;s <a href={PATCHES} className={linkClass}>SCA patch instructions</a> are matched to release names: Denali, Mont Blanc, Vinson, Elbrus, Kilimanjaro, Aconcagua, then year-based releases such as 2020.1. The same symptom can have a different cause, or no known bug, on another release. Check the module versions in your source code before you apply anything.
      </p>
      <p>
        Also check NetSuite before you debug the front end. Some errors appear after the sales order is already created, and a shopper who retries makes a duplicate.
      </p>

      <H2>Payment errors</H2>
      <DataTable
        label="Known SuiteCommerce Advanced checkout payment errors and Oracle's fixes"
        headers={["What the shopper sees", "Releases", "Cause and fix"]}
        rows={toRows(paymentRows)}
        cardsOnPhone
      />
      <Sources rows={paymentRows} />
      <p>
        External payment problems are the most common group. The HOLD to PENDING change in 17.1 is a good example: nothing was wrong with the payment provider, but the store no longer recognised the status it sent back.
      </p>

      <H2>Shipping and delivery method errors</H2>
      <DataTable
        label="Known SuiteCommerce checkout shipping and delivery errors and Oracle's fixes"
        headers={["What the shopper sees", "Releases", "Cause and fix"]}
        rows={toRows(deliveryRows)}
        cardsOnPhone
      />
      <Sources rows={deliveryRows} />
      <p>
        If delivery methods are missing on a newer release, check the settings on the shipping items first, such as which websites and countries they are available for. And if rates come from a carrier integration, see our guide to <Link href="/blogs/shiphawk-live-rates-suitecommerce-checkout" className={linkClass}>live ShipHawk rates in SuiteCommerce checkout</Link>.
      </p>

      <H2>Totals, promotions and the confirmation page</H2>
      <DataTable
        label="Known SuiteCommerce checkout total, promotion and confirmation errors and Oracle's fixes"
        headers={["What the shopper sees", "Releases", "Cause and fix"]}
        rows={toRows(totalsRows)}
        cardsOnPhone
      />
      <Sources rows={totalsRows} />

      <H2>How Oracle&apos;s patches are applied</H2>
      <p>
        Oracle&apos;s patches use one of two methods. Most <strong>extend</strong> one method of a module through the JavaScript prototype, which Oracle prefers because it is more likely to survive an upgrade. Some must <strong>override</strong> a whole file, when the change cannot be made by extending.
      </p>
      <p>
        Either way, the change goes in a custom module under <code>Modules/extensions</code>, with an <code>ns.package.json</code> file and an update to <code>distro.json</code>, then a deploy. Never edit the original source files. If the deploy itself fails, see our guide to <Link href="/blogs/suitecommerce-gulp-deploy-errors" className={linkClass}>SuiteCommerce gulp deploy errors</Link>.
      </p>

      <H2>When nothing in the list matches</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Reproduce it in a sandbox with the same release, and note the exact step: login, shipping, payment or review.</li>
        <li>Open the browser console and the network tab. A failed request to a service file, or a JavaScript error, usually names the module.</li>
        <li>Test as a guest and as a logged-in customer. Many problems happen in only one of the two flows.</li>
        <li>Switch off extensions one at a time. Checkout extensions from different developers often clash.</li>
        <li>Check the customer and item records involved. A missing address, terms or a price level can stop the order.</li>
      </ol>
      <p>
        If guests see &quot;NOT ALLOWED&quot; when they try to check out, that has its own causes; see our guide to <Link href="/blogs/suitecommerce-guest-checkout-not-allowed" className={linkClass}>SuiteCommerce guest checkout and the NOT ALLOWED error</Link>. If the same release has several of these bugs, read <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>what to check before a SuiteCommerce Advanced upgrade</Link>.
      </p>
      <p>
        If the error comes from a custom checkout extension, our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer services</Link> page explains how we find and fix checkout problems.
      </p>
    </ArticleLayout>
  );
}
