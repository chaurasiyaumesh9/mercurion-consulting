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

const post = getBlogPost("netsuite-dup-rcrd");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const CSV_CUSTOMER = `${ORACLE}/section_4568672490.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messages = [
  ["A {1} already exists with that name. Go back, change the name and resubmit.", "A record of this type already uses that name."],
  ["Matched more than one record for {1}", "The value you matched on fits more than one record."],
  ["Matched more than one record (internalIds {1} and {2})", "The same, with the internal IDs of two matches."],
  ["This record already exists", "You tried to add a record that is already there."],
];

const upsertCode = `// Find the record by a key that is unique, then update or create
const found = search.create({
  type: search.Type.CUSTOMER,
  filters: [['externalid', 'anyof', ext]],
}).run().getRange({ start: 0, end: 2 });

if (found.length > 1) throw new Error('More than one record has external ID ' + ext);

const rec = found.length
  ? record.load({ type: record.Type.CUSTOMER, id: found[0].id })
  : record.create({ type: record.Type.CUSTOMER });
if (!found.length) rec.setValue({ fieldId: 'externalid', value: ext });
rec.setValue({ fieldId: 'companyname', value: name });
rec.save();`;

const faqs = [
  {
    question: "What does DUP_RCRD mean in NetSuite?",
    answer:
      "NetSuite found a record that already exists, or more than one record matching what you sent. Oracle's error list gives messages such as “A {1} already exists with that name”, “Matched more than one record for {1}” and “This record already exists”.",
  },
  {
    question: "Why does a CSV import say “Matched more than one record”?",
    answer:
      "Oracle's customer import errors page gives one case: you update a customer whose parent has several child customers, Data Handling is Add or Update, Child Of is mapped, and none of internal ID, external ID or customer ID is mapped. Map one of those three keys.",
  },
  {
    question: "Which fields can I match on when updating a customer by CSV?",
    answer:
      "Oracle's page says you can only use three reference keys when updating a customer: internal ID, external ID or customer ID. Matching on the company name or another field gives an error.",
  },
  {
    question: "How do I stop an integration from creating duplicates?",
    answer:
      "Give every record an external ID from the source system and use it to find the record before you create it, or use an upsert. Then a retry updates the record instead of adding a second one.",
  },
  {
    question: "How is DUP_RCRD different from DUP_ENTITY?",
    answer:
      "DUP_ENTITY is about customers, vendors and other entities with the same name or ID. DUP_RCRD is broader: any record type with a duplicate name, or a match that finds more than one record.",
  },
];

export default function DupRcrdPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Duplicates breaking your sync?"
      ctaText="Send us the error and how records reach NetSuite. We set up unique keys and upserts so retries update records instead of failing or doubling them."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> DUP_RCRD means the record is already in NetSuite, or what you matched on fits more than one record. If the message says &quot;already exists with that name&quot;, change the name or update the existing record. If it says &quot;Matched more than one record&quot;, match on a unique key: internal ID, external ID or entity ID, not the name.
      </p>

      <Diagram
        name="dup-rcrd-fixes"
        alt="DUP_RCRD: the record is already there. A record already exists with that name: change the name, or update the existing record. Matched more than one record: match on internal ID, external ID or entity ID. CSV update of a child customer: map one of the three keys, not just the name. A retry creates the same record again: use upsert with an external ID. This record already exists: search first, then update instead of add."
        caption="Match on a unique key. Based on Oracle's error list and CSV import error pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has these messages for DUP_RCRD:
      </p>
      <DataTable
        label="DUP_RCRD messages in Oracle's error list and what each means"
        headers={["Oracle's message", "What it means"]}
        rows={messages}
        cardsOnPhone
      />

      <H2>&quot;Already exists with that name&quot;</H2>
      <p>
        Some record types need a unique name, such as an item, a custom list value, or a custom record when its name must be unique. Search for the name first. If the record is there, update it, or make it inactive if it should not be used. If you really need a second record, give it a different name.
      </p>

      <H2>&quot;Matched more than one record&quot;</H2>
      <p>
        You told NetSuite to find a record by a value that fits more than one. On <a href={CSV_CUSTOMER} className={linkClass}>Customer Import Errors</a>, Oracle describes one case: updating a customer whose parent has several child customers, with Data Handling set to Add or Update, Child Of mapped, and no internal ID, external ID or customer ID mapped. Oracle adds that you can only use those three as reference keys when updating a customer.
      </p>

      <H2>Stop duplicates in integrations</H2>
      <p>Look the record up by a key that is unique, then update it or create it:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Script that finds a customer by external ID and updates it or creates it">
        <code>{upsertCode}</code>
      </pre>
      <ul className="list-disc pl-6 space-y-2">
        <li>Keep the source system&apos;s ID in the external ID field.</li>
        <li>In SOAP and REST web services, use upsert with the external ID.</li>
        <li>Make retries safe: a second run should find the record from the first run.</li>
      </ul>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-dup-entity" className={linkClass}>DUP_ENTITY</Link>: a customer, vendor or contact with that name or ID already exists.</li>
        <li><Link href="/blogs/netsuite-unique-cust-id-reqd" className={linkClass}>UNIQUE_CUST_ID_REQD</Link>: the customer ID must be unique.</li>
        <li><Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link>.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
