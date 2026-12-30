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

const post = getBlogPost("netsuite-sss-request-time-exceeded");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const HTTPS_REQUEST = `${ORACLE}/section_4567630582.html`;
const HTTPS_POST = `${ORACLE}/section_4567628658.html`;
const ERRORS = `${ORACLE}/section_N3539978.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const limits = [
  ["Connecting to the server", "5 seconds", "A connection timeout"],
  ["Sending the request payload", "45 seconds", "A request timeout"],
];

const causes = [
  ["The other server is slow to answer", "It takes longer than the limit to accept or process the request", "Check the server's own logs and response times with its owner"],
  ["The request is too big", "A large JSON body, a file or many records sent in one call", "Send fewer records in each call"],
  ["The server is down or blocked", "A firewall, an IP allow list or a maintenance window", "Check that the host answers from outside NetSuite"],
  ["Many calls at once", "Several scripts call the same API together and it slows down", "Spread the calls out or queue them"],
];

const batchCode = `/**
 * @NApiVersion 2.1
 * @NScriptType ScheduledScript
 */
define(['N/https', 'N/log'], (https, log) => {
  const BATCH = 50; // records per request: start small and measure

  const sendBatch = (records) => {
    try {
      const response = https.post({
        url: 'https://api.example.com/orders',
        body: JSON.stringify(records),
        headers: { 'Content-Type': 'application/json' }
      });
      return response.code;
    } catch (e) {
      if (e.name === 'SSS_REQUEST_TIME_EXCEEDED') {
        log.error('Timed out', { size: records.length });
        return null; // keep the batch for the next run
      }
      throw e;
    }
  };

  const execute = () => {
    const pending = getPendingOrders(); // your own search
    for (let i = 0; i < pending.length; i += BATCH) {
      sendBatch(pending.slice(i, i + BATCH));
    }
  };

  return { execute };
});`;

const faqs = [
  {
    question: "What does SSS_REQUEST_TIME_EXCEEDED mean?",
    answer:
      "A SuiteScript call to an outside server, such as https.post or https.request, took longer than NetSuite allows. Oracle's error list gives the message “The host you are trying to connect to is not responding or has exceeded the maximum allowed response time.”",
  },
  {
    question: "What is the timeout for https.post in NetSuite?",
    answer:
      "Oracle's https.request and https.post pages give two limits: 5 seconds to connect to the destination server, and 45 seconds to send the request payload. Either one can end in SSS_REQUEST_TIME_EXCEEDED.",
  },
  {
    question: "Can I increase the timeout in SuiteScript?",
    answer:
      "Oracle's pages for https.request and https.post do not list a timeout option. Plan for the limits instead: send less in each call, ask the other system to answer faster, or run the call from a background script that can retry.",
  },
  {
    question: "What is the difference from SSS_CONNECTION_TIME_OUT?",
    answer:
      "Both are timeouts on calls to an outside server. SSS_CONNECTION_TIME_OUT points to the connection itself failing. SSS_REQUEST_TIME_EXCEEDED is the error Oracle lists on the https pages for both the 5-second connection limit and the 45-second request limit, so check both.",
  },
  {
    question: "Does a timeout mean the other system did not get the data?",
    answer:
      "Not always. The other server may have received the request and kept working after NetSuite stopped waiting. Before you retry, check whether the record was created there, or send an ID it can use to ignore duplicates.",
  },
];

export default function SssRequestTimeExceededPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="An integration that keeps timing out?"
      ctaText="Send us the script and the API it calls. We find where the time goes, then batch, queue or move the call so it finishes inside NetSuite's limits."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_REQUEST_TIME_EXCEEDED</code> means a SuiteScript call to an outside server took too long. Oracle gives the limits: 5 seconds to connect and 45 seconds to send the request. Check whether the other server is slow or down, send less data in each call, and run slow calls from a scheduled or map/reduce script that can retry.
      </p>

      <Diagram
        name="sss-request-time-exceeded-fixes"
        alt="SSS_REQUEST_TIME_EXCEEDED: what to check. It fails after about 45 seconds: sending took too long, send less in each call. It fails within about 5 seconds: NetSuite could not connect, check the host and firewall. The other server is slow to answer: ask its owner, or move the call to a background script. A big batch in one call: split it into smaller requests. It works on a retry: retry from a scheduled or map/reduce script."
        caption="How long it takes to fail tells you which limit you hit. Based on Oracle's https.request page."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1075 }}
      />

      <H2>What Oracle says about SSS_REQUEST_TIME_EXCEEDED</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list gives the message &quot;The host you are trying to connect to is not responding or has exceeded the maximum allowed response time.&quot; The <a href={HTTPS_REQUEST} className={linkClass}>https.request</a> and <a href={HTTPS_POST} className={linkClass}>https.post</a> pages give the two limits behind it:
      </p>
      <DataTable
        label="Time limits for SuiteScript https calls, according to Oracle"
        headers={["Step", "Limit", "What happens"]}
        rows={limits}
      />
      <p>
        Oracle says both timeouts may end in SSS_REQUEST_TIME_EXCEEDED. Oracle&apos;s pages for http.request and http.post give the same limits.
      </p>

      <H2>Common causes</H2>
      <DataTable
        label="Common causes of SSS_REQUEST_TIME_EXCEEDED"
        headers={["Cause", "What it looks like", "What to check"]}
        rows={causes}
        cardsOnPhone
      />

      <H2>Step 1: time the call</H2>
      <p>
        Log the time just before and just after the call. If it fails in about 5 seconds, NetSuite could not connect: check the URL, the host and any firewall or IP allow list. If it fails near 45 seconds, the connection worked but the request took too long. Send the same request from a tool such as Postman. If it is slow there too, the problem is on the other server.
      </p>

      <H2>Step 2: send less in each call</H2>
      <p>
        Large payloads take longer to send and longer for the other side to process. Send records in small batches and measure. Fifty orders per call that each finish in a few seconds are safer than five hundred in one call that runs close to the limit.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Scheduled script that sends orders in batches and keeps a batch for the next run if it times out">
        <code>{batchCode}</code>
      </pre>

      <H2>Step 3: move slow calls to the background</H2>
      <p>
        A user event or Suitelet that calls a slow API makes the user wait and fails the save if it times out. Record what needs sending, then send it from a scheduled or map/reduce script. Map/reduce suits large volumes, because each record runs in its own map call and a failed one can be retried on its own.
      </p>

      <H2>Step 4: retry carefully</H2>
      <p>
        A timeout does not prove the other side got nothing. It may have created the order and answered too late. Before you retry, check for the record on the other side, or send a unique ID it can use to ignore a duplicate. Space retries out instead of retrying straight away in a loop, which also uses up your governance units.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-connection-time-out" className={linkClass}>SSS_CONNECTION_TIME_OUT</Link>: the connection to the outside server failed.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-host-cert" className={linkClass}>SSS_INVALID_HOST_CERT</Link>: NetSuite did not trust the server&apos;s certificate.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-url" className={linkClass}>SSS_INVALID_URL</Link>: the URL is not complete.</li>
        <li><Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>: the whole script ran too long.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
