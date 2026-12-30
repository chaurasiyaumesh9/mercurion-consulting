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

const post = getBlogPost("netsuite-bin-item-unavailbl");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const BINS = `${ORACLE}/section_N2270284.html`;
const ITEM_BINS = `${ORACLE}/section_N2274433.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messages = [
  ["The following bins are not available for the specified item: {1}", "The bins listed can't be used for this item."],
  ["The following bins are not available for the specified item ({1}): {2}", "The same, with the item named."],
  ["The following bin is not available for the specified item: {1}", "One bin can't be used for this item."],
];

const modes = [
  ["Basic Bin Management", "You must associate bins with an item before you use them on transactions. Not for serial or lot numbered items, and not per location."],
  ["Advanced Bin / Numbered Inventory Management", "Bins do not need to be associated with items first. Works with serial and lot numbered items and per location."],
];

const checkCode = `// List the bins an item can use (basic Bin Management)
const item = record.load({ type: record.Type.INVENTORY_ITEM, id: itemId });
log.debug('Use Bins', item.getValue({ fieldId: 'usebins' }));

const n = item.getLineCount({ sublistId: 'binnumber' });
for (let i = 0; i < n; i++) {
  log.debug('Bin', {
    bin: item.getSublistText({ sublistId: 'binnumber', fieldId: 'binnumber', line: i }),
    location: item.getSublistText({ sublistId: 'binnumber', fieldId: 'location', line: i }),
    preferred: item.getSublistValue({ sublistId: 'binnumber', fieldId: 'preferredbin', line: i }),
  });
}`;

const faqs = [
  {
    question: "What does BIN_ITEM_UNAVAILBL mean in NetSuite?",
    answer:
      "The bin on the transaction can't be used for that item. Oracle's error list gives the message “The following bins are not available for the specified item”. With basic Bin Management this usually means the bin is not associated with the item.",
  },
  {
    question: "How do I associate a bin with an item?",
    answer:
      "Oracle's Setting Up Item Records for Bins page says: edit the item, on the Purchasing/Inventory subtab check Use Bins, then on the Bin Numbers subtab select the bin, optionally mark it Preferred (Per Location), click Add and save.",
  },
  {
    question: "Do I need to add bins to items with Advanced Bin Management?",
    answer:
      "No. Oracle says the Advanced Bin / Numbered Inventory Management feature does not require you to associate bins with items to use them on transactions. If you do associate them and use Multi-Location Inventory, the bin list follows the selected location.",
  },
  {
    question: "Why does a fulfillment from my WMS or integration fail with this error?",
    answer:
      "The integration sends a bin the item or location doesn't have, such as a bin from another warehouse or an old bin ID. Look up the bin's internal ID for that location and item before you send it.",
  },
  {
    question: "What does “The number of bins entered (0) is not equal to the item quantity” mean?",
    answer:
      "Oracle's Bin Management page says bins are required on cash sales, invoices and negative inventory adjustments with bin items, and this notice shows when you don't specify a bin. Add bins whose quantities add up to the line quantity.",
  },
];

export default function BinItemUnavailblPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Bin errors on fulfillments?"
      ctaText="Send us the error and how bins are set up. We fix the item and bin setup, or the integration that sends the bins, so fulfillments save."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> BIN_ITEM_UNAVAILBL means the bin on the transaction can&apos;t be used for that item. With basic Bin Management, add the bin on the item&apos;s Bin Numbers subtab (and check Use Bins). Also check the bin belongs to the transaction&apos;s location, and that your integration sends the right bin internal ID.
      </p>

      <Diagram
        name="bin-item-unavailbl-fixes"
        alt="BIN_ITEM_UNAVAILBL: why the bin can't be used. Basic Bin Management, bin not on the item: add the bin on the item's Bin Numbers subtab. Bin belongs to another location: pick a bin in the transaction's location. Item doesn't have Use Bins ticked: tick Use Bins, then assign bins. Integration sends a bin by name or old ID: look up the bin's internal ID for that location. Advanced Bin Management: set the bin in the inventory detail."
        caption="Check the item's bins first. Based on Oracle's error list and bin management pages."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1132 }}
      />

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has these messages for BIN_ITEM_UNAVAILBL:
      </p>
      <DataTable
        label="BIN_ITEM_UNAVAILBL messages in Oracle's error list and what each means"
        headers={["Oracle's message", "What it means"]}
        rows={messages}
        cardsOnPhone
      />

      <H2>Which bin feature do you use?</H2>
      <p>
        Oracle&apos;s <a href={BINS} className={linkClass}>Bin Management</a> page describes two features, and the fix depends on which one is on:
      </p>
      <DataTable
        label="Basic and advanced bin management in NetSuite, from Oracle's Bin Management page"
        headers={["Feature", "How bins work"]}
        rows={modes}
        cardsOnPhone
      />

      <H2>Fix 1: associate the bin with the item</H2>
      <p>
        From Oracle&apos;s <a href={ITEM_BINS} className={linkClass}>Setting Up Item Records for Bins</a>:
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to Lists &gt; Accounting &gt; Items and edit the item.</li>
        <li>On the Purchasing/Inventory subtab, check Use Bins.</li>
        <li>On the Bin Numbers subtab, select the bin. To make it the default, check Preferred (Per Location). You can set one preferred bin per location.</li>
        <li>Click Add, then Save.</li>
      </ol>
      <p>
        Oracle notes that with basic Bin Management, an item with Use Bins but no associated bins shows no bins on transactions until you add them.
      </p>

      <H2>Fix 2: check the location and the ID you send</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li>The bin must be in the transaction line&apos;s location.</li>
        <li>Integrations and WMS apps should send the bin&apos;s internal ID for that location, not a name or a bin from another warehouse.</li>
        <li>With Advanced Bin Management, set bins in the line&apos;s inventory detail.</li>
      </ul>
      <p>This sketch lists the bins an item can use, so you can compare them with what the integration sends:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Script that lists the bins, locations and preferred bin on an item">
        <code>{checkCode}</code>
      </pre>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link>: an ID NetSuite does not accept for that field.</li>
        <li><Link href="/blogs/netsuite-cant-create-ship-label" className={linkClass}>CANT_CREATE_SHIP_LABEL</Link>: a shipping label is missing a value.</li>
        <li><Link href="/blogs/netsuite-transaction-subsidiary-not-valid" className={linkClass}>Transaction subsidiary is not valid</Link>: such as a location of another subsidiary.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
