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

const post = getBlogPost("netsuite-sss-connection-time-out");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const HTTPS_POST = `${ORACLE}/section_4567628658.html`;
const HTTPS_GET = `${ORACLE}/section_4567631366.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messageTable = [
  ["SSS_CONNECTION_TIME_OUT", "The host you are trying to connect to is not responding."],
  ["SSS_REQUEST_TIME_EXCEEDED", "The host you are trying to connect to is not responding or has exceeded the maximum allowed response time."],
];

const causesTable = [
  ["The server is down or blocks NetSuite", "Every call fails quickly, including small ones"],
  ["The wrong host or port", "A sandbox URL in production, or an old endpoint"],
  ["The request is too large", "Big payloads fail while small ones work"],
  ["The other API is slow at busy times", "Calls fail at some hours and work at others"],
];

const retryCode = `const MAX_TRIES = 3;

function postWithRetry(url, body, headers) {
  for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
    try {
      return https.post({ url, body, headers });
    } catch (e) {
      const timedOut = e.name === 'SSS_CONNECTION_TIME_OUT'
        || e.name === 'SSS_REQUEST_TIME_EXCEEDED';
      if (!timedOut || attempt === MAX_TRIES) throw e;
      log.audit('Timed out, trying again', url + ' attempt ' + attempt);
    }
  }
}`;

const faqs = [
  {
    question: "What does SSS_CONNECTION_TIME_OUT mean?",
    answer:
      "“The host you are trying to connect to is not responding.” A SuiteScript call to an outside server, such as https.post, could not connect in time. Oracle states that the connection times out if it takes longer than 5 seconds to connect.",
  },
  {
    question: "What is the timeout for https.post in NetSuite?",
    answer:
      "Oracle's https.post page gives two limits: 5 seconds to connect to the destination server, and 45 seconds to send the request payload. You cannot raise these limits in the script.",
  },
  {
    question: "What is the difference from SSS_REQUEST_TIME_EXCEEDED?",
    answer:
      "Both are timeouts on outbound calls. Oracle's message for SSS_REQUEST_TIME_EXCEEDED adds that the host “has exceeded the maximum allowed response time”, so the connection may have worked but the request took too long. The checks in this post apply to both.",
  },
  {
    question: "Should I retry a timed-out request?",
    answer:
      "Yes, a few times, from a scheduled or map/reduce script rather than while a user waits. Make sure a retry cannot create the same order or payment twice in the other system.",
  },
  {
    question: "Can a user event script call an outside API?",
    answer:
      "It can, but a slow API then slows or fails the record save. If the call does not need to finish during the save, queue the work and send it from a scheduled or map/reduce script.",
  },
];

export default function SssConnectionTimeOutPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Integration calls timing out?"
      ctaText="Send us the error, the script type and the API you call. We find where the time goes and make the integration retry safely."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integrations",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_CONNECTION_TIME_OUT</code> means a SuiteScript call to an outside server did not connect in time. Oracle gives the limits: 5 seconds to connect, and 45 seconds to send the request. Check that the host is up and reachable from NetSuite, send smaller requests, and retry from a background script instead of during a save.
      </p>

      <Diagram
        name="sss-connection-time-out-fixes"
        alt="SSS_CONNECTION_TIME_OUT: what to check. Fails within about 5 seconds: the server did not accept the connection, check the host and its firewall. Fails on large requests: sending took over 45 seconds, send smaller batches. The other API is slow at times: retry later from a scheduled or map/reduce script. Users wait on the call: move the call out of the save or the page load. Every call fails: test the URL outside NetSuite."
        caption="How fast it fails tells you which limit you hit. Based on Oracle's N/https and SuiteScript error pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>The two timeout errors</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>SuiteScript error list</a> has two codes for outbound calls that run out of time:
      </p>
      <DataTable
        label="NetSuite timeout errors for outbound HTTPS calls"
        headers={["Error code", "Message"]}
        rows={messageTable}
      />

      <H2>The limits Oracle documents</H2>
      <p>
        The <a href={HTTPS_POST} className={linkClass}>https.post</a> reference states both limits:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>5 seconds to connect.</strong> If NetSuite cannot connect to the destination server within 5 seconds, the connection times out.</li>
        <li><strong>45 seconds to send.</strong> If sending the request payload takes more than 45 seconds, the request times out.</li>
      </ul>
      <p>
        These limits are set by NetSuite. You cannot change them in the script, so the fix is in what you send, when you send it, and the server you send it to.
      </p>

      <H2>Common causes</H2>
      <DataTable
        label="Common causes of SSS_CONNECTION_TIME_OUT"
        headers={["Cause", "What it looks like"]}
        rows={causesTable}
      />

      <H2>Fix 1: check the server and the URL</H2>
      <p>
        If every call fails, the problem is usually not your code. Call the same URL from a tool outside NetSuite. If it is slow or fails there too, contact the API owner. If it works there, ask whether their firewall allows requests from NetSuite, and check that the script uses the right URL for this account: sandbox and production often call different endpoints.
      </p>
      <p>
        If the error is about the certificate rather than time, see <Link href="/blogs/netsuite-sss-invalid-host-cert" className={linkClass}>SSS_INVALID_HOST_CERT</Link>.
      </p>

      <H2>Fix 2: send less in each request</H2>
      <p>
        If small requests work and large ones fail, split the data. Send orders, items or stock updates in batches the API can take within the limit, and record which batches went through so you can resend only the ones that failed.
      </p>

      <H2>Fix 3: retry from the background</H2>
      <p>
        Busy APIs fail now and then. Retry a few times, from a scheduled or map/reduce script, and log each attempt:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that retries an https.post call when it times out">
        <code>{retryCode}</code>
      </pre>
      <p>
        Two cautions. Oracle lists 10 governance units for each <code>https.post</code> call, so retries add up; see <Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>. And a request can time out after the other system has already processed it, so make sure a retry cannot create the same order or payment twice.
      </p>

      <H2>Fix 4: keep slow calls away from users</H2>
      <p>
        A call in a user event or client script makes the user wait, and a timeout there can fail the save. When the other system does not need the data at that moment, mark the record as waiting and send it from a scheduled or map/reduce script. The same applies to <a href={HTTPS_GET} className={linkClass}>https.get</a> calls that load data for a page.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-sss-request-time-exceeded" className={linkClass}>SSS_REQUEST_TIME_EXCEEDED</Link>: the call connected but took too long, with fixes for slow APIs and big payloads.</li>
        <li><Link href="/blogs/netsuite-sss-unknown-host" className={linkClass}>SSS_UNKNOWN_HOST</Link>: NetSuite could not find the host at all.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-host-cert" className={linkClass}>SSS_INVALID_HOST_CERT</Link>: NetSuite does not trust the server&apos;s certificate.</li>
        <li><Link href="/blogs/netsuite-sss-request-limit-exceeded" className={linkClass}>SSS_REQUEST_LIMIT_EXCEEDED</Link>: too many requests to NetSuite at once.</li>
        <li><Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>: the whole script ran too long.</li>
      </ul>
    </ArticleLayout>
  );
}
