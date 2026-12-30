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

const post = getBlogPost("netsuite-cant-create-ship-label");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const INTEGRATION = `${ORACLE}/section_N1263996.html`;
const SETUP = `${ORACLE}/section_N1257579.html`;
const LABELS = `${ORACLE}/section_N1262680.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const groups = [
  ["Ship To address", "Addressee, Address 1, City, State, Zip, Country or Phone Number not set", "Enter it on the Item Fulfillment page (the shipping address)"],
  ["Ship From address", "Company or Location Name, Attention, Address 1, City, State, Zip, Country or Phone Number not set", "Complete the address the message points to, such as the location or company address"],
  ["Package", "The Package Weight was not entered", "Enter a value in the Package Weight field on the Item Fulfillment page"],
  ["Carrier registration", "Your carrier Account Number, Company, Address Line 1, City, State, Zip, Country or Ship to Attention is not set", "Go to Setup > Set Up Shipping and complete the carrier registration"],
  ["Shipping setup", "The Pickup Type was not set", "Go to Setup > Set Up Shipping and select a Pickup Type"],
  ["Shipping item", "The shipping method was not set", "Go to Lists > Shipping Items and select a Shipping Label Integration shipping method"],
  ["Currency", "A currency must be defined for the Ship From country (Insured Value) or the Ship To country (COD)", "Go to Lists > Accounting > Currencies and create that currency"],
];

const checkCode = `// Check a fulfillment before asking for a label
const f = record.load({ type: record.Type.ITEM_FULFILLMENT, id: fulfillmentId });
const missing = [];
const addr = f.getSubrecord({ fieldId: 'shippingaddress' });
['addressee', 'addr1', 'city', 'state', 'zip', 'country', 'addrphone'].forEach((k) => {
  if (!addr.getValue({ fieldId: k })) missing.push('Ship To ' + k);
});
// Carrier packages use their own sublists (for UPS: packageups, packageweightups).
// Check the names for your carrier in the SuiteScript Records Browser.
for (let i = 0; i < f.getLineCount({ sublistId: 'package' }); i++) {
  if (!f.getSublistValue({ sublistId: 'package', fieldId: 'packageweight', line: i })) {
    missing.push('package ' + (i + 1) + ' weight');
  }
}
log.debug('Fix before printing the label', missing);`;

const faqs = [
  {
    question: "What does CANT_CREATE_SHIP_LABEL mean in NetSuite?",
    answer:
      "NetSuite could not generate a shipping label because something it needs is missing. Oracle's error list has 28 messages for it, and each one names the missing value: a Ship To or Ship From address field, the package weight, a carrier registration field, the pickup type, the shipping method or a currency.",
  },
  {
    question: "Why can't I just override the address on the label?",
    answer:
      "Oracle's shipping integration page says that with Shipping Label Integration and an integrated carrier, you can't override addresses when generating labels. Enter the complete shipping information in the address fields first.",
  },
  {
    question: "Where do I enter the carrier account number?",
    answer:
      "On the Carrier Registration subtab of Setup > Set Up Shipping. Oracle's Setting Up Shipping page says you register your UPS, FedEx or USPS account there to use real-time rates or Shipping Label Integration.",
  },
  {
    question: "Why does a label fail for orders from my web store or integration?",
    answer:
      "Orders created by a store or script can arrive with an empty phone number, addressee or state, or packages without a weight. Make the store send these fields, or fill them in a script before the fulfillment asks for a label.",
  },
  {
    question: "Does this apply to ShipStation or ShipHawk labels?",
    answer:
      "No. CANT_CREATE_SHIP_LABEL is NetSuite's own Shipping Label Integration error. Labels made in ShipStation, ShipHawk or other apps show those apps' own errors, though missing addresses and weights are common causes there too.",
  },
];

export default function CantCreateShipLabelPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Labels failing on web store orders?"
      ctaText="Send us the error and how orders reach NetSuite. We fix the addresses, weights and shipping item mapping so labels print the first time."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> CANT_CREATE_SHIP_LABEL means NetSuite&apos;s Shipping Label Integration is missing something it needs. Every message starts &quot;A shipping label could not be generated because …&quot; and names it: a Ship To or Ship From address field, the package weight, a carrier registration field, the pickup type, the shipping method, or a currency. Fill in that one value and try again.
      </p>

      <Diagram
        name="cant-create-ship-label-fixes"
        alt="CANT_CREATE_SHIP_LABEL: what is missing. Ship To field not set, such as addressee, address 1, city or zip: complete the Ship To address on the item fulfillment. Ship From field not set: complete the location or company address. Package weight not entered: enter a package weight, or set item weights. Carrier account or registration field not set: finish carrier registration in Set Up Shipping. Shipping method or pickup type not set: map the shipping item and pick a pickup type."
        caption="The message names the missing value. Based on Oracle's error list and shipping setup pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1165 }}
      />

      <H2>What Oracle says, grouped</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has 28 CANT_CREATE_SHIP_LABEL messages. They fall into these groups:
      </p>
      <DataTable
        label="CANT_CREATE_SHIP_LABEL messages in Oracle's error list, grouped, with where to fix each"
        headers={["Group", "What is not set", "Where to fix it"]}
        rows={groups}
        cardsOnPhone
      />

      <H2>Check the setup first</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Feature:</strong> <a href={INTEGRATION} className={linkClass}>Oracle says</a> you turn on Shipping Label Integration at Setup &gt; Company &gt; Enable Features, in the Shipping &amp; Receiving section.
        </li>
        <li>
          <strong>Carrier account:</strong> register your UPS, FedEx or USPS account on the Carrier Registration subtab of <a href={SETUP} className={linkClass}>Set Up Shipping</a>.
        </li>
        <li>
          <strong>Shipping items:</strong> each shipping item used on orders needs a Shipping Label Integration shipping method.
        </li>
        <li>
          <strong>Weights:</strong> Oracle&apos;s setup page says that if you don&apos;t enter a default item weight, NetSuite uses 1 lb. Set real item weights if you use real-time rates.
        </li>
      </ul>

      <H2>Then check the fulfillment</H2>
      <p>
        Oracle says that with an integrated carrier you can&apos;t override addresses when generating labels, so the address on the fulfillment must be complete. This sketch lists what is empty before you ask for a label:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Script that lists missing Ship To fields and package weights on an item fulfillment">
        <code>{checkCode}</code>
      </pre>
      <p>
        For carriers that are not integrated, Oracle has a separate process: see <a href={LABELS} className={linkClass}>Printing Shipping Labels</a>.
      </p>

      <H2>Similar errors and guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-exceeded-max-field-length" className={linkClass}>EXCEEDED_MAX_FIELD_LENGTH</Link>: such as an address line over 35 characters.</li>
        <li><Link href="/blogs/shiphawk-live-rates-suitecommerce-checkout" className={linkClass}>Live ShipHawk rates in SuiteCommerce checkout</Link>.</li>
        <li><Link href="/blogs/netsuite-missing-reqd-fld" className={linkClass}>MISSING_REQD_FLD</Link>: a required field has no value.</li>
        <li><Link href="/blogs/netsuite-split-sales-order" className={linkClass}>Splitting sales orders in NetSuite</Link>.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
