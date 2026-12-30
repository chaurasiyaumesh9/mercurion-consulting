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

const post = getBlogPost("netsuite-invalid-sub");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const ITEMS = `${ORACLE}/section_N276948.html`;
const ACCOUNTS = `${ORACLE}/section_N275342.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messages = [
  ["The subsidiary restrictions on this record are incompatible with those defined for account / department / location: {1}. Subsidiary access on this record must be a subset of those permitted by the account.", "The record (often an item) uses subsidiaries its account, department or location does not have."],
  ["… must be a superset of those permitted by the account / item.", "The other way round: this record must cover at least the subsidiaries of the account or item it uses."],
  ["The Subsidiary selected doesnt match the bank account selected.", "A payment or deposit uses a bank account of another subsidiary."],
  ["This record does not support multiple subsidary restrictions. You must choose a single subsidiary.", "The record type takes one subsidiary, but more were sent."],
  ["Transaction references multiple subsidiaries", "Lines or header fields point at records of different subsidiaries."],
  ["You may not add members to a group / kit / assembly unless the subsidiaries for those members completely contain the subsidiaries of the group / kit / assembly.", "A member item is shared with fewer subsidiaries than the parent item."],
  ["{1} can not be used with the selected subsidiary", "A value on the record is not available to its subsidiary."],
];

const checkCode = `// Compare the subsidiaries of an item and its income account before saving
const item = record.load({ type: record.Type.INVENTORY_ITEM, id: itemId });
const itemSubs = item.getValue({ fieldId: 'subsidiary' });       // array of IDs
const includeChildren = item.getValue({ fieldId: 'includechildren' });

const acct = record.load({ type: record.Type.ACCOUNT,
  id: item.getValue({ fieldId: 'incomeaccount' }) });
const acctSubs = acct.getValue({ fieldId: 'subsidiary' });

const missing = [].concat(itemSubs).filter((s) => ![].concat(acctSubs).includes(s));
log.debug('Item subsidiaries the account does not have', missing);`;

const faqs = [
  {
    question: "What does INVALID_SUB mean in NetSuite?",
    answer:
      "Subsidiary restrictions do not fit together. Oracle's error list uses INVALID_SUB for several messages: a record's subsidiaries must be a subset or superset of an account's, a bank account belongs to another subsidiary, a record takes only one subsidiary, or a transaction references several subsidiaries.",
  },
  {
    question: "Why does saving an item give “subsidiary restrictions … are incompatible”?",
    answer:
      "The item is shared with a subsidiary that one of its accounts, or its department, class or location, is not. Oracle's item page says the options you choose must be compatible with the subsidiaries, such as income and asset accounts. Add the subsidiary to the account, or remove it from the item.",
  },
  {
    question: "How do I fix “The Subsidiary selected doesnt match the bank account selected”?",
    answer:
      "Oracle says bank and credit card accounts are restricted to one subsidiary. Pick the bank account that belongs to the transaction's subsidiary, or change the subsidiary on the payment or deposit.",
  },
  {
    question: "Why can't I add an item to a kit or assembly?",
    answer:
      "The member item must be shared with every subsidiary the kit, group or assembly is shared with. Add the missing subsidiaries to the member, or narrow the subsidiaries of the parent item.",
  },
  {
    question: "How is this different from “Transaction subsidiary is not valid for item”?",
    answer:
      "That one is INVALID_TRANS_SUB_ITEM and similar codes: a transaction uses a record that is not shared with its subsidiary. INVALID_SUB is broader and usually shows when you save the record setup itself, such as an item and its accounts.",
  },
];

export default function InvalidSubPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Stuck on subsidiary setup errors?"
      ctaText="Send us the message and the record. We check which subsidiaries do not line up and fix the setup or the import so records save again."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> INVALID_SUB means two sets of subsidiary restrictions do not fit together. The most common case is an item shared with a subsidiary that its income, expense or asset account is not. Make the subsidiaries line up (add the subsidiary to the account, or remove it from the item), pick a bank account of the right subsidiary, and keep one subsidiary per transaction.
      </p>

      <Diagram
        name="invalid-sub-fixes"
        alt="INVALID_SUB: what to change. Record must be a subset of the account: add the subsidiary to the account, or remove it from the record. Must be a superset: the record needs every subsidiary of the account or item. Subsidiary doesn't match the bank account: pick the bank account of that subsidiary. Single subsidiary only: send one subsidiary, not several. Transaction references multiple subsidiaries: keep every line in one subsidiary. Kit, group or assembly members: share members with all the parent's subsidiaries."
        caption="Match the message to the fix. Based on Oracle's error list and OneWorld setup pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1158 }}
      />

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list gives INVALID_SUB for several messages. The message tells you which rule broke:
      </p>
      <DataTable
        label="INVALID_SUB messages in Oracle's error list and what each means"
        headers={["Oracle's message", "What it means"]}
        rows={messages}
        cardsOnPhone
      />

      <H2>Subset or superset: which way round?</H2>
      <p>
        On <a href={ITEMS} className={linkClass}>Associate Subsidiaries With Items</a>, Oracle says the options you choose on an item must be compatible with its subsidiaries, for example its income and asset accounts must be assigned to the same subsidiaries. So when an item is shared with US and UK, its accounts need US and UK as well. The &quot;subset&quot; message is about that: the item may only use subsidiaries its account permits.
      </p>
      <p>
        Include Children counts too. If the account is set to a parent subsidiary with Include Children, all child subsidiaries are covered. If the item uses Include Children but the account does not, the item may reach subsidiaries the account does not.
      </p>

      <H2>Fixes, by message</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Subset of the account:</strong> add the missing subsidiaries to the account, department or location, or remove them from the record.</li>
        <li><strong>Superset:</strong> give the record every subsidiary of the account or item it uses.</li>
        <li><strong>Bank account:</strong> <a href={ACCOUNTS} className={linkClass}>Oracle says</a> bank and credit card accounts are limited to one subsidiary, so pick the one for the transaction&apos;s subsidiary.</li>
        <li><strong>Single subsidiary only:</strong> send one subsidiary ID, not a list.</li>
        <li><strong>Multiple subsidiaries on a transaction:</strong> make every line&apos;s item, location, department and class belong to the same subsidiary.</li>
        <li><strong>Kit, group or assembly:</strong> share each member item with every subsidiary of the parent.</li>
      </ul>

      <H2>Find the gap with a script</H2>
      <p>
        When many items fail in an import, compare their subsidiaries with their accounts. This sketch logs the subsidiaries an item has that its income account does not (check Include Children by hand):
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Script that lists item subsidiaries missing from its income account">
        <code>{checkCode}</code>
      </pre>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-transaction-subsidiary-not-valid" className={linkClass}>Transaction subsidiary is not valid</Link>: INVALID_TRANS_SUB_ITEM, _LOC, _ACCT and others.</li>
        <li><Link href="/blogs/netsuite-cant-modify-sub" className={linkClass}>CANT_MODIFY_SUB</Link>: the entity&apos;s subsidiary cannot change once it has transactions.</li>
        <li><Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link>: an ID NetSuite does not accept for that field.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
