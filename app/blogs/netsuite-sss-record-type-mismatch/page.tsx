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

const post = getBlogPost("netsuite-sss-record-type-mismatch");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const RECORD_TYPE = `${ORACLE}/section_456526428222.html`;
const RECORD_LOAD = `${ORACLE}/section_4267258486.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const causesTable = [
  ["A fixed type for an ID that can be many types", "Code always loads a sales order, but the ID is sometimes an invoice or a cash sale"],
  ["The ID is read from the wrong field", "A field that holds a related record, such as the created-from transaction, read as if it were the current record"],
  ["A parameter or setting points to another record", "A script parameter set to an ID of a different type in this account"],
  ["The custom record script ID is wrong", "customrecord_a used where the ID belongs to customrecord_b"],
];

const searchCode = `// Find the real type first, then load with it
const result = search.create({
  type: search.Type.TRANSACTION,
  filters: [['internalid', 'anyof', tranId], 'and', ['mainline', 'is', 'T']],
}).run().getRange({ start: 0, end: 1 })[0];

if (!result) {
  log.error('Transaction not found', tranId);
  return;
}

const tran = record.load({ type: result.recordType, id: result.id });`;

const catchCode = `try {
  const so = record.load({ type: record.Type.SALES_ORDER, id: tranId });
  // ...
} catch (e) {
  if (e.name === 'SSS_RECORD_TYPE_MISMATCH') {
    log.audit('Not a sales order, skipped', tranId + ': ' + e.message);
    return;
  }
  throw e;
}`;

const faqs = [
  {
    question: "What does SSS_RECORD_TYPE_MISMATCH mean?",
    answer:
      "Oracle's message is “The record you are attempting to load has a different type: {1} from the type specified: {2}.” NetSuite found a record with that ID, but it is a different type from the one your script asked for.",
  },
  {
    question: "Which type in the message is the real one?",
    answer:
      "Going by Oracle's wording, the first type is the record's actual type and the second is the type you specified in the script. Load the record with the first type, or skip it if your script should not handle that type.",
  },
  {
    question: "How do I find a record's type in SuiteScript?",
    answer:
      "If the ID comes from a search, use the result's recordType property, which Oracle documents as the type of record in that result row. Otherwise, run a small search on the internal ID first and read the type from the result.",
  },
  {
    question: "How is this different from RCRD_DSNT_EXIST?",
    answer:
      "SSS_RECORD_TYPE_MISMATCH says the record exists but is another type, and names both types. RCRD_DSNT_EXIST says no record was found for that ID and type. Both are fixed by checking which record the ID really belongs to.",
  },
  {
    question: "Should I catch this error?",
    answer:
      "Only when skipping other types is the right behaviour, for example a script meant for sales orders that also receives other transactions. Catch this one error by name and let every other error fail as normal.",
  },
];

export default function RecordTypeMismatchPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script failing with SSS_RECORD_TYPE_MISMATCH?"
      ctaText="Send us the full message and the code that loads the record. We find where the wrong type comes from and make the script handle every type it receives."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_RECORD_TYPE_MISMATCH</code> means the record with that ID exists, but it is not the type your script asked for. The message names both types. Load the record with its real type, which you can get from a search result&apos;s <code>recordType</code>, or skip records your script should not handle.
      </p>

      <Diagram
        name="record-type-mismatch-fixes"
        alt="SSS_RECORD_TYPE_MISMATCH: what to do. The error names two types: the first is the record's real type. The ID comes from a search: use the result's recordType, not a fixed type. The ID comes from a field or parameter: check which record type it really points to. Any transaction type is possible: find the type first, then load. Custom records: check the customrecord_ script ID."
        caption="The message already tells you the real type. Based on Oracle's SuiteScript error list and N/search reference."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1053 }}
      />

      <H2>What the message says</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>SuiteScript error list</a> gives one message for this code:
      </p>
      <p className="border-l-4 border-[#2DD4BF] pl-4 italic">
        The record you are attempting to load has a different type: {"{1}"} from the type specified: {"{2}"}.
      </p>
      <p>
        So a message like <code className="[overflow-wrap:anywhere]">has a different type: invoice from the type specified: salesorder</code> tells you the ID belongs to an invoice, while the script called <a href={RECORD_LOAD} className={linkClass}>record.load</a> with the sales order type.
      </p>

      <H2>Common causes</H2>
      <DataTable
        label="Common causes of SSS_RECORD_TYPE_MISMATCH in SuiteScript"
        headers={["Cause", "How it happens"]}
        rows={causesTable}
      />
      <p>
        Transactions are a common place for this. A sales order, an invoice and a cash sale can all look like &quot;the order&quot; to the business, so code written for one type often receives IDs of another.
      </p>

      <H2>Fix 1: use the type from the search</H2>
      <p>
        When the ID comes from a search, the result already knows its type. Oracle documents <a href={RECORD_TYPE} className={linkClass}>Result.recordType</a> as the type of record in a search result row. Load with it instead of a fixed type:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that finds a transaction's real type with a search before loading it">
        <code>{searchCode}</code>
      </pre>
      <p>
        The same lookup works when the ID comes from a field, a script parameter or another system: search on the internal ID first, then load.
      </p>

      <H2>Fix 2: skip types you do not handle</H2>
      <p>
        Sometimes the script is right to expect one type, and other records should be left alone. Then catch this one error by name, log it and move on:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that skips records that are not sales orders">
        <code>{catchCode}</code>
      </pre>
      <p>
        Do not catch every error the same way. A permission or missing-record error needs a different fix and should still fail loudly.
      </p>

      <H2>Fix 3: check where the ID comes from</H2>
      <p>
        If the type should never vary, the ID is coming from the wrong place. Log the ID and its source just before the load, then check:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>that the script reads the field you meant, not a related record&apos;s field;</li>
        <li>that script parameters in this account point to the right record, since internal IDs differ between sandbox and production;</li>
        <li>for custom records, that the <code>customrecord_</code> script ID in the code matches the record type of that ID.</li>
      </ul>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-rcrd-dsnt-exist" className={linkClass}>RCRD_DSNT_EXIST</Link>: no record was found for that ID and type.</li>
        <li><Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link>: a reference field got a value NetSuite will not accept.</li>
        <li><Link href="/blogs/netsuite-invalid-rcrd-type" className={linkClass}>INVALID_RCRD_TYPE</Link>: the type name itself is not valid in this account.</li>
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: the type or ID was empty.</li>
      </ul>
    </ArticleLayout>
  );
}
