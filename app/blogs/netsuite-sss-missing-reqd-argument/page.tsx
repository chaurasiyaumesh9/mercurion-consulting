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

const post = getBlogPost("netsuite-sss-missing-reqd-argument");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed";

const readTable = [
  ["record.load: Missing a required argument: id", "The record ID was empty when the script tried to load it"],
  ["search.lookupFields: Missing a required argument: id", "The lookup got no record ID, often from a blank field"],
  ["email.send: Missing a required argument: recipients", "The script found nobody to send the email to"],
];

const requiredTable = [
  ["record.load", "type, id", "section_4267258486"],
  ["record.submitFields", "type, id, values", "section_4267283788"],
  ["record.transform", "fromType, fromId, toType", "section_4267258715"],
  ["search.lookupFields", "type, id, columns", "section_4345776651"],
  ["search.load", "id (type only for standalone search types)", "section_4345775360"],
  ["file.load", "id", "section_4226574300"],
  ["email.send", "author, recipients, subject, body", "section_4358681681"],
  ["https.get", "url", "section_4567631366"],
];

const logCode = `const options = {
  type: record.Type.SALES_ORDER,
  id: orderId,
};

// Shows exactly what the call receives
log.debug('record.load options', JSON.stringify(options));

const order = record.load(options);`;

const paramCode = `const searchId = runtime.getCurrentScript().getParameter({
  name: 'custscript_order_search',
});

if (!searchId) {
  throw error.create({
    name: 'MISSING_SETUP',
    message: 'Set the Order Search parameter on the deployment.',
  });
}`;

const guardCode = `const customerId = order.getValue({ fieldId: 'entity' });

if (!customerId) {
  log.error('No customer on order', order.id);
  return;
}

const customer = record.load({
  type: record.Type.CUSTOMER,
  id: customerId,
});`;

const nameCode = `// Fails: the option is called "id", not "recordId"
record.load({ type: 'customer', recordId: 123 });

// Works
record.load({ type: 'customer', id: 123 });`;

const faqs = [
  {
    question: "What does SSS_MISSING_REQD_ARGUMENT mean?",
    answer:
      "A SuiteScript call did not get a value that it needs. The message names the call and the missing argument, for example record.load and id.",
  },
  {
    question: "The argument is in my code. Why is it still missing?",
    answer:
      "The variable is probably empty when that line runs. If it is undefined or null, the call has no value to work with. Log the variable on the line before the call.",
  },
  {
    question: "Why does the error only happen for some records?",
    answer:
      "Those records usually have a blank field that the script expects to be filled, such as a customer, a location or a linked transaction.",
  },
  {
    question: "Can an admin fix this without a developer?",
    answer:
      "Sometimes. If a script parameter on the deployment is empty, or one record has a blank field, filling it in can clear the error. If the code does not handle blank values, it needs a small code change.",
  },
  {
    question: "Which options does email.send need?",
    answer:
      "Oracle lists four required options: author, recipients, subject and body. A blank recipient list, for example a customer with no email address, is a common cause of this error.",
  },
  {
    question: "Does search.load need a type?",
    answer:
      "Only for saved searches that use a standalone search type, which has no matching record type. For most saved searches the id is the only required option.",
  },
];

export default function MissingArgumentPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Stuck on a SuiteScript error?"
      ctaText="Send us the error message and the script name. We find the empty value, fix the cause and make the script handle the next one."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_MISSING_REQD_ARGUMENT</code> means a SuiteScript call was made without a value it needs. The end of the message tells you which one. Often the code does pass it, but the variable is empty for that record.
      </p>

      <Diagram
        name="sss-missing-reqd-argument-causes"
        alt="SSS_MISSING_REQD_ARGUMENT: where to look. Works for most records, fails for a few: a field is blank on those records; check the value before the call. Fails on create, works on edit: beforeSubmit has no record ID yet; move the load to afterSubmit. The value is in your code: the option name is wrong, such as recordId instead of id. Works in sandbox, fails in production: a script parameter on the deployment is blank. You fixed it and nothing changed: an old file is still running; add a new log line to prove it."
        caption="Match what you see to the likely cause. Based on Oracle's SuiteScript error list and module reference pages."
        desktop={{ width: 800, height: 667 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>How to read the message</H2>
      <p>
        Oracle&apos;s <a href={`${ORACLE}/section_N3539978.html`} className={linkClass}>error list</a> shows the pattern: the name of the call, then &quot;Missing a required argument&quot;, then the argument. Both names matter.
      </p>
      <DataTable
        label="Examples of the missing argument message and what each one means"
        headers={["Message", "What it tells you"]}
        rows={readTable}
      />
      <p>
        Open the script record and check the <strong>Execution Log</strong> tab for the full error. The stack trace often gives you the file and line number.
      </p>

      <H2>Which arguments are required?</H2>
      <p>
        Oracle&apos;s reference page for each SuiteScript call marks every option as required or optional, and the pages below list SSS_MISSING_REQD_ARGUMENT as the error when a required one is missing or undefined. These are the calls where we see it most:
      </p>
      <DataTable
        label="Required options for common SuiteScript 2.x calls, from Oracle's module reference"
        headers={["Call", "Required options"]}
        rows={requiredTable.map(([call, req]) => [call, req])}
      />
      <p>
        Sources: Oracle&apos;s reference pages for{" "}
        {requiredTable.map(([call, , id], i) => (
          <span key={call}>
            <a href={`${ORACLE}/${id}.html`} className={linkClass}>{call}</a>
            {i < requiredTable.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>
      <p>
        Note <code>search.load</code>: the <code>type</code> option is required only when the saved search uses a standalone search type, one that has no matching record type. For most saved searches, the ID alone is enough.
      </p>

      <H2>Find the empty value in one run</H2>
      <p>
        Do not guess. Build the options object first, log it, and then make the call. The log shows which value arrived empty:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that logs the options before calling record.load">
        <code>{logCode}</code>
      </pre>
      <p>
        In the log, a missing value is easy to spot: <code>JSON.stringify</code> leaves out options that are <code>undefined</code>, so the key will not be there at all. Remove the log line once the fix is in.
      </p>

      <H2>Cause 1: the value is empty for this record</H2>
      <p>
        Check this first, above all when the script works for most records. A sales order without a location, or an item without a vendor, gives the script a blank value. Check it before you use it:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that checks for an empty customer before loading it">
        <code>{guardCode}</code>
      </pre>
      <p>
        Decide what should happen when the value is blank. Skipping the record quietly can hide a real data problem, so write it to the log.
      </p>

      <H2>Cause 2: the record has no ID yet</H2>
      <p>
        When someone creates a record, a beforeSubmit script runs before NetSuite has saved it. There is no internal ID at that point. A script that loads the record by ID will fail on create and work on edit. Move that part to afterSubmit, or read the values from <code>newRecord</code> without loading anything.
      </p>

      <H2>Cause 3: the option name is wrong</H2>
      <p>
        Most SuiteScript 2.x calls take an object with named options. With a wrong name, the required one is still missing:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Wrong and correct option names for record.load">
        <code>{nameCode}</code>
      </pre>
      <p>
        This can happen when code is moved from SuiteScript 1.0, where the same calls took plain values in a fixed order. If you are in the middle of that work, see <Link href="/blogs/find-scripts-not-on-suitescript-2-1" className={linkClass}>how to find scripts that are not on SuiteScript 2.1</Link>.
      </p>

      <H2>Cause 4: a script parameter is blank</H2>
      <p>
        Many scripts read a saved search, a folder or an email address from a parameter on the script deployment. Parameters are easy to miss when a script is copied from sandbox to production, or when a second deployment is added. Open the deployment, look at the <strong>Parameters</strong> tab, and compare it with the account where the script works.
      </p>
      <p>
        You can also make the script say so clearly, instead of failing later with a generic error:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that stops with a clear message when a script parameter is blank">
        <code>{paramCode}</code>
      </pre>
      <p>
        The next person who sees the error then knows to fix the deployment, not the code.
      </p>

      <H2>Cause 5: the old file is still running</H2>
      <p>
        If you fixed the code and nothing changed, confirm that the new file is the one in use. Add a log line with a new text at the top of the function. If that text does not show in the log, the script record may point to another file, or the upload went to another folder.
      </p>

      <H2>When the error comes from an integration</H2>
      <p>
        Connectors often send data through a RESTlet. If a required field is not mapped, the RESTlet receives nothing for it and can fail with this error. Compare the request with a record that worked, and look for the field that is not there. If NetSuite rejects a value that <em>is</em> there, you have a different problem, which we cover in <Link href="/blogs/celigo-invalid-field-value" className={linkClass}>Invalid Field Value</Link>.
      </p>

      <H2>Similar SuiteScript errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: the value is there, but the script&apos;s role cannot use it.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-col" className={linkClass}>SSS_INVALID_SRCH_COL</Link>: a search column name is wrong.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-sublist-operation" className={linkClass}>SSS_INVALID_SUBLIST_OPERATION</Link>: a sublist line or field does not exist.</li>
        <li><Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>: the script ran out of governance units.</li>
        <li><Link href="/blogs/netsuite-sss-author-must-be-employee" className={linkClass}>SSS_AUTHOR_MUST_BE_EMPLOYEE</Link>: the email sender is not an employee.</li>
      </ul>
    </ArticleLayout>
  );
}
