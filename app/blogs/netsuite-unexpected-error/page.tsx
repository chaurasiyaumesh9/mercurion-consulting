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

const post = getBlogPost("netsuite-unexpected-error");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const RESTLET_ERRORS = `${ORACLE}/section_4634920277.html`;
const CONNECTOR_ERRORS = `${ORACLE}/section_164017180964.html`;
const CSV_ITEM_ERROR = `${ORACLE}/section_1534429388.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const whereTable = [
  ["RESTlet response", "“An unexpected error occurred. Error ID: …”", "Oracle's RESTlet error list"],
  ["RESTlet HTTP status", "500 Internal Server Error", "Oracle: if resending does not fix it, contact Customer Support"],
  ["NetSuite Connector order sync", "UNEXPECTED_ERROR with an Error ID", "Oracle: mostly a NetSuite outage or bug, or an error in a NetSuite script"],
  ["CSV item import", "Unexpected Error", "Oracle: Item Name and Store Display Name both mapped"],
];

const logCode = `/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/log'], (log) => {
  const afterSubmit = (context) => {
    try {
      // ...your logic
    } catch (e) {
      log.error({
        title: 'afterSubmit failed on ' + context.newRecord.id,
        details: e.name + ': ' + e.message + '\\n' + e.stack,
      });
      throw e; // keep the failure visible
    }
  };
  return { afterSubmit };
});`;

const faqs = [
  {
    question: "What does UNEXPECTED_ERROR mean in NetSuite?",
    answer:
      "NetSuite hit an error it did not turn into a specific message. Oracle's RESTlet error list shows it as “An unexpected error occurred. Error ID: …”. The cause can be in NetSuite itself or in a script that runs on the record, so you have to narrow it down.",
  },
  {
    question: "What is the Error ID for?",
    answer:
      "It identifies that failure for NetSuite Customer Support. Oracle's NetSuite Connector troubleshooting page says to contact Customer Support with the error ID if you cannot resolve the issue. Save it with the time, the record and what you were doing.",
  },
  {
    question: "Can a custom script cause UNEXPECTED_ERROR?",
    answer:
      "Yes. For NetSuite Connector order syncs, Oracle lists an error in a NetSuite script as one of the main causes. Check the execution logs of scripts that run on that record type, and test the same action in a sandbox with suspect scripts undeployed.",
  },
  {
    question: "Why does a CSV item import fail with Unexpected Error?",
    answer:
      "Oracle documents one cause: mapping both Item Name and Store Display Name. Map only one of them. Oracle also says to make sure the Item Translation : Language field is mapped.",
  },
  {
    question: "Should I just retry?",
    answer:
      "One retry later is reasonable, because Oracle lists a NetSuite outage as a possible cause. If it fails the same way every time, it is not an outage. Look for a script or data cause, then contact Customer Support with the Error ID.",
  },
];

export default function UnexpectedErrorPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Stuck on an UNEXPECTED_ERROR?"
      ctaText="Send us the full message, the Error ID and what was being saved. We check the scripts and data on that record and find what is failing."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> UNEXPECTED_ERROR is NetSuite&apos;s catch-all error. The message does not name the cause, so narrow it down: save the Error ID and the time, check whether a script on that record failed, and look at the data being saved. Oracle says it is mostly caused by a NetSuite outage or bug, or by an error in a NetSuite script. If you cannot find it, contact NetSuite Customer Support with the Error ID.
      </p>

      <Diagram
        name="unexpected-error-fixes"
        alt="UNEXPECTED_ERROR: where to look. The message has an Error ID: save it with the time and the record. It fails in a script or user event: check the Execution Log of scripts on that record. It fails in a CSV item import: map Item Name or Store Display Name, not both. It works when you try again later: likely an outage, watch for it again. Nothing explains it: contact NetSuite Customer Support with the Error ID."
        caption="Narrow it down before you change anything. Based on Oracle's RESTlet, connector and CSV error pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1053 }}
      />

      <H2>Where you see UNEXPECTED_ERROR</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error list</a> has several &quot;unexpected error&quot; messages. These are the ones Oracle explains:
      </p>
      <DataTable
        label="Where UNEXPECTED_ERROR appears in NetSuite"
        headers={["Where", "What you see", "What Oracle says"]}
        rows={whereTable}
        cardsOnPhone
      />
      <p>
        Sources: <a href={RESTLET_ERRORS} className={linkClass}>RESTlet error handling</a>, <a href={CONNECTOR_ERRORS} className={linkClass}>NetSuite Connector order sync errors</a> and <a href={CSV_ITEM_ERROR} className={linkClass}>item import errors</a>.
      </p>

      <H2>Step 1: save the Error ID and the details</H2>
      <p>
        Before you retry, write down the Error ID, the exact time, the record type and ID, the user or integration, and what was being done. Without these, nobody can match your error to a log entry, including Customer Support.
      </p>

      <H2>Step 2: decide if it repeats</H2>
      <p>
        Try the same action once more a little later. If it works, a short NetSuite problem is the likely cause, since Oracle lists an outage as one reason. If it fails the same way each time, the cause is in a script, a workflow or the data, and you can find it.
      </p>

      <H2>Step 3: check scripts on the record</H2>
      <p>
        Custom code is a common cause. For each user event, client or workflow action script that runs on the record type, open its deployment and check the Execution Log around the time of the error. Then test the same save in a sandbox, turning off suspect scripts one at a time until the error stops.
      </p>
      <p>
        In your own scripts, catch and log the full error, so the next failure tells you more than &quot;unexpected&quot;:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that logs the full error in a user event script">
        <code>{logCode}</code>
      </pre>
      <p>
        If the log shows a named error, such as <Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link> or <Link href="/blogs/netsuite-rcrd-has-been-changed" className={linkClass}>RCRD_HAS_BEEN_CHANGED</Link>, fix that error instead.
      </p>

      <H2>Step 4: check the data</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>CSV item imports:</strong> Oracle says this error appears if you map both Item Name and Store Display Name. Map one only, and make sure Item Translation : Language is mapped.</li>
        <li><strong>One record only:</strong> if one record fails and others save, compare its data with one that works: unusual characters, very long text, inactive items or missing values.</li>
        <li><strong>Integrations:</strong> send the same record again by hand, then send a simpler version, to see which field causes it.</li>
      </ul>
      <p>
        Our guide to <Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link> covers the other import messages.
      </p>

      <H2>Step 5: contact Customer Support</H2>
      <p>
        If nothing above explains it, open a case with NetSuite Customer Support. Oracle&apos;s connector page says to give them the Error ID. Add the time, the record, the steps to repeat it, and what you already ruled out.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-invalid-login-attempt" className={linkClass}>INVALID_LOGIN_ATTEMPT</Link>: the request did not log in.</li>
        <li><Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>: a script ran too long.</li>
        <li><Link href="/blogs/netsuite-please-enter-values-for" className={linkClass}>Please enter value(s) for</Link>: required fields are empty.</li>
        <li><Link href="/blogs/netsuite-user-error" className={linkClass}>USER_ERROR</Link>: a general error whose message carries the cause.</li>
      </ul>
    </ArticleLayout>
  );
}
