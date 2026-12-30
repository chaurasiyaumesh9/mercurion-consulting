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

const post = getBlogPost("netsuite-sss-request-loop-detected");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const HTTPS_REQUEST = `${ORACLE}/section_4567630582.html`;
const REQUEST_RESTLET = `${ORACLE}/section_159139340774.html`;
const REQUEST_SUITETALK = `${ORACLE}/section_159139347369.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const loops = [
  ["User event and RESTlet", "An afterSubmit user event calls a RESTlet, and the RESTlet saves the same record, so the user event runs again", "Skip the call when the save came from the RESTlet"],
  ["A script calls itself", "A RESTlet or Suitelet sends an HTTPS request to its own URL to reuse its code", "Move the shared code into a function or a custom module and call it directly"],
  ["Two scripts call each other", "Script A calls script B, and B's work triggers A again", "Decide which side starts the work, and stop the other from calling back"],
  ["REST web services and a user event", "A script calls requestSuiteTalkRest to update a record, and a user event on that record calls back the same way", "Check the execution context, or use N/record directly"],
];

const guardCode = `/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/https', 'N/runtime'], (https, runtime) => {
  const afterSubmit = (context) => {
    // Do not call the RESTlet again when the RESTlet made this save
    if (runtime.executionContext === runtime.ContextType.RESTLET) return;

    https.requestRestlet({
      scriptId: 'customscript_sync_order',
      deploymentId: 'customdeploy_sync_order',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: context.newRecord.id })
    });
  };

  return { afterSubmit };
});`;

const faqs = [
  {
    question: "What does SSS_REQUEST_LOOP_DETECTED mean?",
    answer:
      "A script kept calling back into itself through HTTPS requests. Oracle's https.request page says it is thrown when a script executes a recursive function that has exceeded the limit for the number of times a script can call itself using an HTTP request, and asks you to look for infinite recursion.",
  },
  {
    question: "Which SuiteScript methods can throw it?",
    answer:
      "Oracle lists it on the pages for https.request, https.requestRestlet and https.requestSuiteTalkRest. It usually appears when a script calls a RESTlet, a Suitelet or REST web services in the same account.",
  },
  {
    question: "How many times can a script call itself?",
    answer:
      "Oracle's pages do not give a number. Treat any call chain that can lead back to the same script as a bug, and stop it with a check instead of relying on the limit.",
  },
  {
    question: "How do I stop a user event from calling a RESTlet in a loop?",
    answer:
      "Check runtime.executionContext at the start of the user event. If the save came from the RESTlet (runtime.ContextType.RESTLET), return without making the call. You can also deploy the user event so it does not run in the RESTlet context.",
  },
  {
    question: "Should I call my own RESTlet from SuiteScript at all?",
    answer:
      "Only when you need what a separate call gives you, such as running as a different role. To reuse code, put it in a custom module and call the function. For work that can wait, use N/task to start a scheduled or map/reduce script.",
  },
];

export default function SssRequestLoopDetectedPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Scripts calling each other in circles?"
      ctaText="Send us the scripts involved. We map which one calls which, break the loop, and keep the sync working."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_REQUEST_LOOP_DETECTED</code> means a script called back into itself through HTTPS too many times. The usual cause is a user event that calls a RESTlet, where the RESTlet saves the same record and fires the user event again. Find the chain, then stop it: check <code>runtime.executionContext</code>, call functions directly instead of your own URL, or queue the work with <code>N/task</code>.
      </p>

      <Diagram
        name="sss-request-loop-detected-fixes"
        alt="SSS_REQUEST_LOOP_DETECTED: where the loop comes from. A user event calls a RESTlet that saves the same record: skip the call when the save came from the RESTlet. A RESTlet or Suitelet calls its own URL: call a function in the script instead. Two scripts call each other over HTTPS: break the chain, one side must not call back. The work does not need an answer straight away: queue it with N/task instead of an HTTPS call. You cannot see where the loop starts: log runtime.executionContext in each script."
        caption="Find the chain of calls first. Based on Oracle's N/https pages."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1221 }}
      />

      <H2>What Oracle says about SSS_REQUEST_LOOP_DETECTED</H2>
      <p>
        Oracle lists the error on the pages for <a href={HTTPS_REQUEST} className={linkClass}>https.request</a>, <a href={REQUEST_RESTLET} className={linkClass}>https.requestRestlet</a> and <a href={REQUEST_SUITETALK} className={linkClass}>https.requestSuiteTalkRest</a>. The message says the script executes a recursive function that has exceeded the limit for the number of times a script can call itself using an HTTP request, and asks you to examine the script for a potential infinite recursion problem. Oracle does not publish the limit itself.
      </p>

      <H2>The loops we see most</H2>
      <DataTable
        label="Common HTTPS call loops in NetSuite and how to stop them"
        headers={["Loop", "How it happens", "Fix"]}
        rows={loops}
        cardsOnPhone
      />

      <H2>Step 1: map the calls</H2>
      <p>
        List every script that runs in the chain: the one that fails, every RESTlet or Suitelet it calls, and every user event or workflow on the records those scripts save. Add a log line at the start of each with <code>runtime.executionContext</code> and the record ID. The execution logs then show the order of calls and where it comes back round.
      </p>

      <H2>Step 2: stop the call coming back</H2>
      <p>
        If a user event calls a RESTlet that saves the same record, skip the call when the save came from the RESTlet:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="User event that skips the RESTlet call when the save came from the RESTlet">
        <code>{guardCode}</code>
      </pre>
      <p>
        You can get the same result without code: on the user event&apos;s deployment, leave RESTlet out of the contexts it runs in. A field on the record that marks &quot;already synced&quot; also works, as long as the RESTlet sets it.
      </p>

      <H2>Step 3: do not call your own script over HTTPS</H2>
      <p>
        A RESTlet or Suitelet that calls its own URL to reuse its logic is an easy way into this error. Put the shared logic in a custom module and call the function from both places. It is faster too, because there is no HTTPS round trip.
      </p>

      <H2>Step 4: queue work that can wait</H2>
      <p>
        If the second script does not have to answer straight away, do not call it over HTTPS. Save what needs doing, then start a scheduled or map/reduce script with <code>N/task</code>. The user&apos;s save finishes quickly, and the background script cannot call back into the first one.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-stack-frame-depth-exceeded" className={linkClass}>SSS_STACK_FRAME_DEPTH_EXCEEDED</Link>: recursion inside one script, without HTTPS.</li>
        <li><Link href="/blogs/netsuite-sss-request-time-exceeded" className={linkClass}>SSS_REQUEST_TIME_EXCEEDED</Link>: an HTTPS call took too long.</li>
        <li><Link href="/blogs/netsuite-sss-request-limit-exceeded" className={linkClass}>SSS_REQUEST_LIMIT_EXCEEDED</Link>: too many requests reached the account at once.</li>
        <li><Link href="/blogs/netsuite-invalid-script-deployment-id" className={linkClass}>INVALID_SCRIPT_DEPLOYMENT_ID_1</Link>: the RESTlet or Suitelet IDs on the call are wrong.</li>
        <li><Link href="/blogs/netsuite-restlet-vs-rest-web-services" className={linkClass}>RESTlet vs REST web services</Link>: which one to call.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
