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

const post = getBlogPost("netsuite-rcrd-dsnt-exist");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const SOAP_ERRORS = `${ORACLE}/section_N3536574.html`;
const FILE_LOAD = `${ORACLE}/section_4226574300.html`;
const CSV_ERRORS = `${ORACLE}/section_4568678135.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messageTable = [
  ["That record does not exist.", "The ID was not found for that record type"],
  ["That record does not exist. path: …", "file.load could not find the file at that path"],
  ["There are no records of this type.", "The search or lookup found nothing of that type"],
  ["Invalid record: type=event, id=222", "SOAP web services name the type and ID that failed"],
];

const causesTable = [
  ["The ID belongs to another record type", "Loading a customer ID as a vendor, or a sales order ID as an invoice"],
  ["The record was deleted", "The ID is still stored in a custom field, a script parameter or the other system"],
  ["The ID comes from another account", "IDs differ between sandbox and production; a hard-coded ID breaks after a refresh or deploy"],
  ["The ID is empty or text", "A blank field, or a name passed where an internal ID is expected"],
  ["The file path is wrong", "file.load with a relative path the script's folder does not have"],
];

const checkCode = `// Count matching records before you load
const count = search.create({
  type: search.Type.CUSTOMER,
  filters: [['internalid', 'anyof', customerId]],
}).runPaged().count;

if (count === 0) {
  log.error('Customer not found', customerId);
  return;
}`;

const catchCode = `try {
  const so = record.load({ type: record.Type.SALES_ORDER, id: soId });
} catch (e) {
  if (e.name === 'RCRD_DSNT_EXIST') {
    log.error('Sales order not found', soId);
    return;
  }
  throw e;
}`;

const faqs = [
  {
    question: "What does RCRD_DSNT_EXIST mean in NetSuite?",
    answer:
      "“That record does not exist.” NetSuite could not find a record with that internal ID for the record type you asked for. The ID may be wrong, deleted, from another account, or belong to a different type.",
  },
  {
    question: "The record exists in the UI. Why does the script say it does not?",
    answer:
      "Most often the type does not match the ID, for example a transaction loaded with the wrong transaction type, or the ID comes from a different account. Open the record in the UI and compare its type and internal ID with what the script sends.",
  },
  {
    question: "Why did it start after a sandbox refresh or deployment?",
    answer:
      "Internal IDs are not the same in every account. A script or parameter with a hard-coded ID from one account points to nothing, or to a different record, in another. Use script parameters set per account, or look records up by a stable value.",
  },
  {
    question: "Can a CSV import give this error?",
    answer:
      "Yes. Oracle documents “That Record Does Not Exist” for prospect and contact imports when phone numbers are not mapped correctly. For other imports, check that referenced records, such as customers or items, match by internal ID, external ID or name as set in the import.",
  },
  {
    question: "Does file.load throw this error?",
    answer:
      "Yes. Oracle lists RCRD_DSNT_EXIST for file.load with the message “That record does not exist. path: {path}” when the file is not found. Check the path or use the file's internal ID.",
  },
];

export default function RcrdDsntExistPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script or integration failing on missing records?"
      ctaText="Send us the error, the record type and where the ID comes from. We find the mismatch and make the script or integration handle it."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">RCRD_DSNT_EXIST</code> (&quot;That record does not exist&quot;) means NetSuite found no record with that internal ID <em>for that record type</em>. Check three things: that the type matches the ID, that the record was not deleted, and that the ID comes from this account and not from sandbox or production.
      </p>

      <Diagram
        name="rcrd-dsnt-exist-fixes"
        alt="RCRD_DSNT_EXIST: where to look. The record opens in the UI: compare its type with the type in the script. Started after a sandbox refresh or deploy: replace hard-coded IDs with script parameters. The ID comes from a field or another system: the record may be deleted, so check and clear the stale ID. The ID is blank or a name: pass the internal ID and check it before loading. file.load fails: check the path or use the file's internal ID."
        caption="The type and the account matter as much as the ID. Based on Oracle's error lists and module reference pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>The messages you may see</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>SuiteScript error list</a> and <a href={SOAP_ERRORS} className={linkClass}>SOAP web services errors</a> show a few forms of this error:
      </p>
      <DataTable
        label="Forms of the RCRD_DSNT_EXIST message in NetSuite"
        headers={["Message", "What it tells you"]}
        rows={messageTable}
      />
      <p>
        The SOAP version is the most useful: it names the type and ID. In SuiteScript, log both values on the line before the call so you get the same detail.
      </p>

      <H2>Common causes</H2>
      <DataTable
        label="Common causes of RCRD_DSNT_EXIST in SuiteScript and integrations"
        headers={["Cause", "How it happens"]}
        rows={causesTable}
      />

      <H2>Cause 1: the type does not match the ID</H2>
      <p>
        An internal ID only makes sense together with its record type. Open the record in the browser: the URL and the page title tell you the type and ID. Compare them with the <code>type</code> and <code>id</code> in the script. Transactions trip people up most, because a sales order, an invoice and a cash sale all look like &quot;orders&quot; to the business. If the record exists as another type, you may see <Link href="/blogs/netsuite-sss-record-type-mismatch" className={linkClass}>SSS_RECORD_TYPE_MISMATCH</Link> instead, which names both types.
      </p>
      <p>
        If the script gets the ID from a search result, use the type from the result too, rather than assuming one.
      </p>

      <H2>Cause 2: hard-coded IDs across accounts</H2>
      <p>
        Internal IDs are not the same in sandbox and production. A script that works in sandbox and fails after deploy, or fails after a sandbox refresh, usually has an ID typed into the code. Move it to a script parameter on the deployment, set per account, or find the record by a stable value such as an external ID.
      </p>

      <H2>Cause 3: the record was deleted</H2>
      <p>
        IDs stored elsewhere go stale: in a custom field, a script parameter, a saved search filter or the other system in an integration. Check the record yourself, then clear or update the stored ID. In integrations, decide what should happen next time: create the record again, or stop and alert someone.
      </p>

      <H2>Check before you load</H2>
      <p>
        When you are not sure a record exists, check first with a small search on the internal ID:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that checks a customer exists before loading it">
        <code>{checkCode}</code>
      </pre>
      <p>
        Or catch this one error and handle it, letting all other errors fail as normal:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that catches RCRD_DSNT_EXIST when loading a sales order">
        <code>{catchCode}</code>
      </pre>
      <p>
        If the ID is empty rather than wrong, you will usually see a different error first; see <Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>.
      </p>

      <H2>Files and CSV imports</H2>
      <p>
        <code>file.load</code> throws the same code with a path, according to Oracle&apos;s <a href={FILE_LOAD} className={linkClass}>file.load reference</a>, when the file is not found. Check the path, or load by internal ID instead. For CSV imports, Oracle documents this message for <a href={CSV_ERRORS} className={linkClass}>prospect and contact imports</a> when phone numbers are not mapped correctly; for other imports, check how referenced records such as customers and items are matched.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-sss-record-type-mismatch" className={linkClass}>SSS_RECORD_TYPE_MISMATCH</Link>: the record exists, but it is a different type.</li>
        <li><Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link>: a reference field got a value NetSuite will not accept.</li>
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: the record exists, but the role cannot use it.</li>
        <li><Link href="/blogs/netsuite-rcrd-locked-by-wf" className={linkClass}>RCRD_LOCKED_BY_WF</Link>: the record exists, but a workflow has locked it.</li>
        <li><Link href="/blogs/celigo-invalid-field-value" className={linkClass}>Invalid Field Value</Link>: a reference field points to a value NetSuite will not accept.</li>
      </ul>
    </ArticleLayout>
  );
}
