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

const post = getBlogPost("netsuite-dup-entity");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const REL_IMPORT = `${ORACLE}/section_4570061540.html`;
const AUTO_NUM_IMPORT = `${ORACLE}/section_N452342.html`;
const ALLOW_OVERRIDE = `${ORACLE}/bridgehead_4340447524.html`;
const PREVENT_DUP = `${ORACLE}/section_3751045493.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const causesTable = [
  ["A CSV import updates external IDs", "Another lead, prospect or customer already uses that external ID"],
  ["An integration sends the same customer again", "A retry or a second sync tries to create a record that is already there"],
  ["Legacy IDs are imported with auto-numbering on", "The ID field is ignored or clashes, depending on Allow Override"],
  ["Two imports run at the same time", "Both add the same customer before either one finishes"],
];

const searchCode = `const results = search.create({
  type: search.Type.CUSTOMER,
  filters: [['externalid', 'anyof', externalId]],
  columns: ['internalid'],
}).run().getRange({ start: 0, end: 1 });

let customerId;
if (results.length) {
  // Already in NetSuite: update it instead of creating it
  customerId = results[0].id;
} else {
  const customer = record.create({ type: record.Type.CUSTOMER });
  customer.setValue({ fieldId: 'externalid', value: externalId });
  // ...set the other fields
  customerId = customer.save();
}`;

const faqs = [
  {
    question: "What does DUP_ENTITY mean in NetSuite?",
    answer:
      "NetSuite refused to save the record because it would duplicate an entity that already exists. Oracle's error list shows it with the message “This entity already exists.” A common cause is an external ID that another entity already uses.",
  },
  {
    question: "How do I find the record that already has the external ID?",
    answer:
      "Oracle's steps: create an entity saved search (Lists > Search > Saved Searches > New > Entity), add the criteria External ID is the value from your file, add columns such as ID, Name and Type, then click Save & Run.",
  },
  {
    question: "Why are my imported customer IDs replaced by numbers like CUST0001?",
    answer:
      "Auto-generated numbering is on for customers and Allow Override is off. Oracle says the ID values in the CSV are then ignored. Turn on Allow Override if you must keep legacy IDs, and use the external ID as the matching key.",
  },
  {
    question: "Can NetSuite stop duplicates during an import?",
    answer:
      "Yes, for contacts, customers, partners and vendors. With the Duplicate Detection & Merge feature on and duplicate detection set up, the Import Assistant shows a Prevent Duplicate Records option. Records it sees as duplicates then fail with “Duplicate record was detected.”",
  },
  {
    question: "Is DUP_ENTITY the same as DUP_ENTITY_NAME?",
    answer:
      "No. Oracle lists DUP_ENTITY_NAME separately: it means another external entity with access to the account, such as a customer, vendor or employee, already uses that entity name. Entities with access need unique names for login purposes.",
  },
];

export default function DupEntityPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Imports or syncs failing with DUP_ENTITY?"
      ctaText="Send us the error and where the records come from. We find the duplicate, fix the matching and stop it coming back."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> DUP_ENTITY, &quot;This entity already exists&quot;, means NetSuite would not save a customer, lead, prospect or other entity because it would duplicate one that is already there. Oracle names a common cause: setting an external ID that another entity already uses. Find that record with an entity saved search on External ID, then update it instead of creating a new one. In integrations, look the record up by external ID before you create it.
      </p>

      <Diagram
        name="dup-entity-fixes"
        alt="This entity already exists: what to check. A CSV import updates the external ID: find who already has that external ID. An integration creates the same customer twice: match on external ID before creating. You import legacy customer IDs: check Allow Override on auto-numbering. Two imports or threads add the same record: run them one at a time. You want NetSuite to block duplicates: set up duplicate detection."
        caption="Find the existing record first. Based on Oracle's CSV import and duplicate detection pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>What the error means</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error list</a> shows <code>DUP_ENTITY</code> with the message &quot;This entity already exists.&quot; You may see it in a CSV import, a SuiteScript, or an integration that creates customers, such as an eCommerce sync. The record you tried to save clashes with one that NetSuite already has.
      </p>

      <H2>Common causes</H2>
      <DataTable
        label="Common causes of DUP_ENTITY in NetSuite"
        headers={["Cause", "What it looks like"]}
        rows={causesTable}
      />

      <H2>Find the entity that already has the external ID</H2>
      <p>
        Oracle&apos;s <a href={REL_IMPORT} className={linkClass}>relationship import errors page</a> says you get this error when you update the external ID of a lead, prospect or customer and another entity already uses it. To find that entity:
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to Lists &gt; Search &gt; Saved Searches &gt; New, and click Entity.</li>
        <li>Enter a title.</li>
        <li>On the Criteria subtab, add the filter External ID is the value from your file.</li>
        <li>On the Results subtab, add columns such as ID, Name and Type.</li>
        <li>Click Save &amp; Run.</li>
      </ol>
      <p>
        The Type column matters: the external ID may belong to a lead or prospect, not a customer. Decide which record is the real one before you change either. Oracle notes you can also change the external ID in the CSV file, but only do that if the two really are different entities.
      </p>

      <H2>In integrations: look up before you create</H2>
      <p>
        A sync that always creates a new customer will fail, or create duplicates, the second time it sees the same buyer. Store the source system&apos;s ID in the external ID field, and check for it first:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that finds a customer by external ID before creating one">
        <code>{searchCode}</code>
      </pre>
      <p>
        Do the same in a retry. If the first attempt saved the customer but the response was lost, the retry should find it, not create it again.
      </p>

      <H2>Auto-generated numbers and legacy IDs</H2>
      <p>
        If customers have auto-generated numbers, Oracle&apos;s page on <a href={AUTO_NUM_IMPORT} className={linkClass}>auto-generated numbers during imports</a> explains what happens to IDs in your file:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Allow Override off:</strong> ID values in the CSV are ignored, and the record gets a generated number, such as CUST0001.</li>
        <li><strong>Allow Override on:</strong> the ID from the file, such as jack1, is kept.</li>
        <li><strong>Matching:</strong> Oracle recommends the external ID as the key for matching and updating records when auto-numbering is on.</li>
      </ul>
      <p>
        Oracle also <a href={ALLOW_OVERRIDE} className={linkClass}>warns</a> that letting users override numbers can create duplicates or gaps in the numbering, so use it with caution.
      </p>

      <H2>Stop duplicates at import time</H2>
      <p>
        Oracle&apos;s <a href={PREVENT_DUP} className={linkClass}>Prevent Duplicate Records</a> option blocks records that look like duplicates during a CSV import. It shows under Advanced Options on page 2 of the Import Assistant when:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>The Duplicate Detection &amp; Merge feature is enabled at Setup &gt; Company &gt; Enable Features.</li>
        <li>At least one record type is selected at Setup &gt; Company &gt; Duplicate Detection. It works for contacts, customers, partners and vendors.</li>
      </ul>
      <p>
        Oracle notes duplicates can still get through if two users import similar records at the same time, or if multi-threading processes them in different queues at about the same time. For big imports with possible repeats, run them one at a time.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-dup-rcrd" className={linkClass}>DUP_RCRD</Link>: a record already exists, or a match found more than one.</li>
        <li><Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link>: the common import messages and their fixes in one place.</li>
        <li><code>DUP_ENTITY_NAME</code>: another customer, vendor or employee with access to the account already uses that entity name.</li>
        <li><Link href="/blogs/netsuite-please-enter-values-for" className={linkClass}>Please enter value(s) for</Link>: required fields are empty on the record you are saving.</li>
        <li><Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link>: a reference field has an ID NetSuite will not accept.</li>
        <li><Link href="/blogs/celigo-netsuite-errors" className={linkClass}>Common Celigo NetSuite errors</Link>, including duplicate orders from a sync.</li>
        <li><Link href="/blogs/netsuite-unique-cust-id-reqd" className={linkClass}>UNIQUE_CUST_ID_REQD</Link>: another customer already has that Customer ID.</li>
      </ul>
    </ArticleLayout>
  );
}
