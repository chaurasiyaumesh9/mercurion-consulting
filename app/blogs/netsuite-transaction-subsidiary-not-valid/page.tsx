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

const post = getBlogPost("netsuite-transaction-subsidiary-not-valid");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const ITEMS = `${ORACLE}/section_N276948.html`;
const ACCOUNTS = `${ORACLE}/section_N275342.html`;
const CUSTOMERS = `${ORACLE}/bridgehead_N276747.html`;
const VENDORS = `${ORACLE}/section_4180576581.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const codes = [
  ["INVALID_TRANS_SUB_ITEM", "Transaction subsidiary {1} is not valid for item {2}.", "The item's Subsidiary field"],
  ["INVALID_TRANS_SUB_LOC", "Transaction subsidiary {1} is not valid for location {2}.", "The location's Subsidiary field"],
  ["INVALID_TRANS_SUB_ACCT", "Transaction subsidiary {1} is not valid for account {2}.", "The account's Subsidiaries field"],
  ["INVALID_TRANS_SUB_DEPT", "Transaction subsidiary {1} is not valid for department {2}.", "The department's Subsidiary field"],
  ["INVALID_TRANS_SUB_CLASS", "Transaction subsidiary {1} is not valid for class {2}.", "The class's Subsidiary field"],
  ["INVALID_TRANS_SUB_ENTITY", "Transaction subsidiary {1} is not valid for entity {2}.", "The customer's or vendor's primary and secondary subsidiaries"],
];

const rules = [
  ["Items", "An item must be associated with a subsidiary to be added to a transaction for that subsidiary. Include Children shares it with all sub-subsidiaries.", ITEMS, "Associate Subsidiaries With Items"],
  ["Accounts", "An account can be limited to selected subsidiaries. Bank and credit card accounts are restricted to one subsidiary.", ACCOUNTS, "Account Setup in OneWorld"],
  ["Customers", "With Multi-Subsidiary Customer, a customer can have secondary subsidiaries and transactions can use any of them.", CUSTOMERS, "Assigning Subsidiaries to a Customer"],
  ["Vendors", "A vendor has a primary subsidiary and can have any number of secondary subsidiaries.", VENDORS, "Assigning Subsidiaries to a Vendor"],
];

const orderCode = `// Set the subsidiary before the values that depend on it
const bill = record.create({ type: record.Type.VENDOR_BILL, isDynamic: true });
bill.setValue({ fieldId: 'entity', value: vendorId });
bill.setValue({ fieldId: 'subsidiary', value: subsidiaryId }); // a subsidiary the vendor has
bill.setValue({ fieldId: 'location', value: locationId });     // a location of that subsidiary
bill.setValue({ fieldId: 'department', value: departmentId });

bill.selectNewLine({ sublistId: 'item' });
bill.setCurrentSublistValue({ sublistId: 'item', fieldId: 'item', value: itemId }); // shared with it
bill.setCurrentSublistValue({ sublistId: 'item', fieldId: 'quantity', value: 1 });
bill.commitLine({ sublistId: 'item' });
bill.save();`;

const faqs = [
  {
    question: "What does “Transaction subsidiary is not valid for item” mean?",
    answer:
      "In NetSuite OneWorld, the item is not shared with the subsidiary on the transaction. Oracle's error list gives it as INVALID_TRANS_SUB_ITEM. Oracle's item page says you must associate a subsidiary with an item to add that item to a transaction for that subsidiary.",
  },
  {
    question: "How do I share an item with more subsidiaries?",
    answer:
      "Edit the item and add the subsidiaries in its Subsidiary field. Oracle's page says you can select several, or tick Include Children to share it with all sub-subsidiaries of the selected one. The item's income and asset accounts must be available to those subsidiaries too.",
  },
  {
    question: "Why does a bill from Bill.com, Ramp or Expensify fail with this error?",
    answer:
      "The sync sends a transaction for one subsidiary with an item, account, location, department or class that belongs to another. Check which subsidiary the tool maps the bill or expense to, and share the value with it, or change the mapping.",
  },
  {
    question: "What about “Invalid location reference key … for subsidiary …”?",
    answer:
      "That message is an INVALID_KEY_OR_REF error: NetSuite will not accept the location for that subsidiary, often because the location ID is wrong or belongs to another subsidiary. Check the location's subsidiary first, then the ID you send.",
  },
  {
    question: "Can a customer be used with more than one subsidiary?",
    answer:
      "Yes, with the Multi-Subsidiary Customer feature. Oracle says you can share a customer with several subsidiaries and pick any of them on core transactions. Without it, the customer's single subsidiary decides the transaction's subsidiary.",
  },
];

export default function TransactionSubsidiaryNotValidPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Subsidiary errors from your integration?"
      ctaText="Send us the error and the flow. We check how the subsidiary is set, share the right records, and fix the mapping so bills and orders go through."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> &quot;Transaction subsidiary &#123;1&#125; is not valid for item &#123;2&#125;&quot; means the item, location, account, department, class or entity on the transaction is not shared with the transaction&apos;s subsidiary. Oracle&apos;s codes are INVALID_TRANS_SUB_ITEM, _LOC, _ACCT, _DEPT, _CLASS and _ENTITY. Add the subsidiary to that record, tick Include Children, or pick a value that belongs to the subsidiary.
      </p>

      <Diagram
        name="transaction-subsidiary-not-valid-fixes"
        alt="Transaction subsidiary is not valid: what to change. INVALID_TRANS_SUB_ITEM: add the subsidiary to the item, or tick Include Children. INVALID_TRANS_SUB_LOC, _DEPT or _CLASS: pick one that belongs to the subsidiary, or share it. INVALID_TRANS_SUB_ACCT: add the subsidiary to the account, bank accounts take one. INVALID_TRANS_SUB_ENTITY: use the right subsidiary, or add it as a secondary one. It comes from an integration: set the subsidiary first, then pick values for it."
        caption="The code tells you which record to change. Based on Oracle's error list and OneWorld subsidiary pages."
        desktop={{ width: 800, height: 667 }}
        mobile={{ width: 360, height: 1154 }}
      />

      <H2>The six codes and Oracle&apos;s messages</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has one code for each kind of record. Each message ends with &quot;Please choose a different …&quot;:
      </p>
      <DataTable
        label="Transaction subsidiary errors in Oracle's error list and where to look"
        headers={["Code", "Oracle's message", "Where to look"]}
        rows={codes}
        cardsOnPhone
      />

      <H2>The subsidiary rules behind the error</H2>
      <p>In NetSuite OneWorld, each of these records says which subsidiaries can use it. Oracle&apos;s pages describe the rules:</p>
      <DataTable
        label="Subsidiary rules for items, accounts, customers and vendors, from Oracle's OneWorld pages"
        headers={["Record", "Rule"]}
        rows={rules.map(([r, rule]) => [r, rule])}
        cardsOnPhone
      />
      <p>
        Sources: {rules.map(([, , href, label], i) => (
          <span key={href}>
            <a href={href} className={linkClass}>{label}</a>
            {i < rules.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>

      <H2>Step 1: read the two values in the message</H2>
      <p>
        The first value is the transaction&apos;s subsidiary, the second is the record that does not belong to it. Open that record and look at its Subsidiary field. Check the transaction&apos;s subsidiary too: it may not be the one you expected, especially if it comes from the customer or vendor by default.
      </p>

      <H2>Step 2: share the record, or pick another</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Items:</strong> add the subsidiary, or select a parent and tick Include Children. Check the item&apos;s accounts are available to it too.</li>
        <li><strong>Locations, departments and classes:</strong> add the subsidiary, or use one that already belongs to it.</li>
        <li><strong>Accounts:</strong> add the subsidiary to the account. Bank and credit card accounts can only have one, so pick the bank account of the right subsidiary.</li>
        <li><strong>Customers and vendors:</strong> add the subsidiary as a secondary subsidiary, or change the transaction&apos;s subsidiary.</li>
      </ul>

      <H2>Step 3: in scripts and integrations, set the subsidiary first</H2>
      <p>
        Set the entity and subsidiary first, then the values that depend on them, so NetSuite checks each one against the right subsidiary:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Script that sets the vendor and subsidiary before the location, department and item">
        <code>{orderCode}</code>
      </pre>
      <p>
        If the data comes from Bill.com, Ramp, Expensify, a web store or Celigo, check the subsidiary mapping first. One wrong default subsidiary makes every line fail.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-invalid-sub" className={linkClass}>INVALID_SUB</Link>: subsidiary restrictions on two records do not fit together.</li>
        <li><Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link>: such as an invalid location reference key for a subsidiary.</li>
        <li><Link href="/blogs/netsuite-cant-modify-sub" className={linkClass}>CANT_MODIFY_SUB</Link>: the entity&apos;s subsidiary cannot change once it has transactions.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
