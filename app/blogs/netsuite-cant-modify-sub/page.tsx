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

const post = getBlogPost("netsuite-cant-modify-sub");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const ADD_SUBSIDIARIES = `${ORACLE}/section_161895998055.html`;
const CUSTOMER_SUBSIDIARY = `${ORACLE}/section_1551876225.html`;

const rules = [
  ["Add a secondary subsidiary to a customer", "Yes, at any time", "Multi Subsidiary Customer feature"],
  ["Remove a secondary subsidiary", "Only if no transactions link the customer and that subsidiary", "Also blocked by vendor transactions if the customer is a vendor"],
  ["Change the primary subsidiary once transactions exist", "No: this is CANT_MODIFY_SUB", "Oracle does not document an edit path"],
  ["Pick a secondary subsidiary on a new transaction", "Yes", "The transaction defaults to the primary subsidiary"],
];

const faqs = [
  {
    question: "What does CANT_MODIFY_SUB mean in NetSuite?",
    answer:
      "You tried to change the subsidiary of a customer, vendor or other entity that already has transactions. Oracle's message is 'You cannot change the subsidiary of this entity because one or more transactions exist for this entity.'",
  },
  {
    question: "Can a NetSuite customer belong to more than one subsidiary?",
    answer:
      "Yes, in NetSuite OneWorld with the Multi Subsidiary Customer feature. You add secondary subsidiaries on the customer's Subsidiaries subtab, and then choose any of them on transactions.",
  },
  {
    question: "Can I remove a subsidiary from a customer?",
    answer:
      "Only if there are no transactions linked to that customer and that subsidiary. If the customer is also a vendor, vendor transactions for that subsidiary block it too.",
  },
  {
    question: "Why does my integration get CANT_MODIFY_SUB?",
    answer:
      "Usually it sends the subsidiary field every time it updates a customer. When the value differs from the saved one and the customer has transactions, NetSuite rejects the update. Send the subsidiary only when creating the customer.",
  },
];

export default function CantModifySubPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Integration or import failing on subsidiaries?"
      ctaText="Send us the error and what the import or integration sends. We fix the mapping so updates stop touching the subsidiary."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">CANT_MODIFY_SUB</code> means you tried to change the subsidiary of a customer, vendor or other entity that already has transactions, and NetSuite does not allow that. If the customer should also trade with another subsidiary, add it as a secondary subsidiary with the Multi Subsidiary Customer feature. If an import or integration causes the error, stop it from sending the subsidiary on updates.
      </p>

      <H2>What the message says</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a>: &quot;You cannot change the subsidiary of this entity because one or more transactions exist for this entity.&quot; It comes up in the UI, in CSV imports, in SuiteScript and in integrations, anywhere the subsidiary field of an existing entity is changed.
      </p>

      <H2>What you can and cannot change</H2>
      <p>
        From Oracle&apos;s <a href={ADD_SUBSIDIARIES} className={linkClass}>Assigning Additional Subsidiaries to a Customer</a> page:
      </p>
      <DataTable
        label="Customer subsidiary changes that NetSuite allows"
        headers={["Change", "Allowed?", "Note"]}
        rows={rules}
        cardsOnPhone
      />

      <H2>What you can do</H2>
      <Diagram
        name="netsuite-cant-modify-sub-fix"
        alt="CANT_MODIFY_SUB: what you can do. If the customer should also trade with another subsidiary, add it on the Subsidiaries subtab with Multi Subsidiary Customer. If you want to remove an assigned subsidiary, that is only possible with no transactions for that pair. If the customer is also a vendor, vendor transactions also block removal. If the primary subsidiary is simply wrong, Oracle documents no edit path, so ask NetSuite support. If a script or import changes the subsidiary, stop it from setting subsidiary on existing entities."
        caption="What you can do about CANT_MODIFY_SUB. Based on Oracle's multi-subsidiary customer pages."
        desktop={{ width: 800, height: 667 }}
        mobile={{ width: 360, height: 1187 }}
      />

      <H2>Case 1: the customer now buys through another subsidiary</H2>
      <p>
        This is the most common reason people try to change the subsidiary. With NetSuite OneWorld and the Multi Subsidiary Customer feature, you do not need to change it. Open the customer, go to the <strong>Subsidiaries</strong> subtab and add the other subsidiary. New transactions default to the primary subsidiary, and you can pick any assigned secondary one instead. The customer&apos;s history stays where it is.
      </p>
      <p>
        In integrations, the same link is the <a href={CUSTOMER_SUBSIDIARY} className={linkClass}>customer-subsidiary relationship</a> record, which can be created through web services with isPrimarySub set to false.
      </p>

      <H2>Case 2: an import or integration triggers it</H2>
      <p>
        Many sync tools map every field on every update, including subsidiary. When the value they send differs from the saved one, NetSuite rejects the whole update with CANT_MODIFY_SUB, even if the change you wanted was only the phone number.
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Map subsidiary only on create, not on update.</li>
        <li>Check where the value comes from. A default subsidiary in the integration settings often differs from the one on old customers.</li>
        <li>In a CSV import that updates records, leave the subsidiary column out. See our guide to <Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link>.</li>
      </ul>

      <H2>Case 3: the primary subsidiary is simply wrong</H2>
      <p>
        If a customer was created under the wrong subsidiary and already has transactions, Oracle&apos;s help does not describe a way to change the primary subsidiary. Before you delete or recreate anything, check with NetSuite support and your accountant, because the transactions carry accounting history. A common route is a new customer record under the right subsidiary for future business, but agree on that with your finance team first.
      </p>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-invalid-sub" className={linkClass}>INVALID_SUB</Link>: subsidiary restrictions on two records do not fit together.</li>
        <li><Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link>: a reference value NetSuite does not accept, often a subsidiary mismatch.</li>
        <li><Link href="/blogs/netsuite-dup-entity" className={linkClass}>DUP_ENTITY</Link>: the entity already exists.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
