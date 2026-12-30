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

const post = getBlogPost("netsuite-ws-concur-session-disallwd");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const SESSIONS = `${ORACLE}/section_N3447680.html`;
const CONCURRENCY_ERRORS = `${ORACLE}/bridgehead_1525252812.html`;
const RETRYING = `${ORACLE}/bridgehead_1509974866.html`;
const SUITECLOUD_PLUS = `${ORACLE}/section_N3448861.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messages = [
  ["Only one request may be made against a session at a time", "Two requests reached NetSuite on the same login at the same moment, and the second was rejected."],
  ["Someone has logged in as this user from a different SOAP web services session. Only one person may login as a particular user at a time.", "A second login with the same user ended the first session."],
];

const faultTable = [
  ["Request-level credentials (login and logout)", "ExceededRequestLimitFault", "WS_CONCUR_SESSION_DISALLWD"],
  ["Token-based authentication (TBA)", "ExceededConcurrentRequestLimitFault", "WS_REQUEST_BLOCKED"],
  ["RESTlets", "HTTP 400 Bad Request", "SSS_REQUEST_LIMIT_EXCEEDED"],
];

const retryCode = `// Retry with a growing delay and a little randomness,
// so parallel workers do not all retry at the same moment
async function callWithRetry(send, attempts = 5) {
  for (let i = 0; i < attempts; i++) {
    try {
      return await send();
    } catch (err) {
      const busy = String(err).includes('WS_CONCUR_SESSION_DISALLWD');
      if (!busy || i === attempts - 1) throw err;
      const delay = 1000 * 2 ** i + Math.random() * 1000;
      await new Promise((r) => setTimeout(r, delay));
    }
  }
}`;

const faqs = [
  {
    question: "What does WS_CONCUR_SESSION_DISALLWD mean in NetSuite?",
    answer:
      "NetSuite rejected a SOAP web services request because the same login was already busy. Oracle's messages are 'Only one request may be made against a session at a time' and 'Someone has logged in as this user from a different SOAP web services session.'",
  },
  {
    question: "How do I fix WS_CONCUR_SESSION_DISALLWD?",
    answer:
      "In the short term, retry the request after a delay, as Oracle recommends, and send requests on one login one after another. For a lasting fix, stop sharing one login across apps and move the integration to token-based authentication.",
  },
  {
    question: "Does token-based authentication stop this error?",
    answer:
      "TBA is sessionless, so it avoids the one-session-per-user problem. Requests can still be rejected if the account's concurrency limit is reached, but then the error is WS_REQUEST_BLOCKED, not WS_CONCUR_SESSION_DISALLWD.",
  },
  {
    question: "How many concurrent requests does SuiteCloud Plus allow?",
    answer:
      "Oracle says each SuiteCloud Plus license raises the account concurrency limit by 10, and lets you designate one user as a concurrent SOAP web services user who can send up to 10 requests at once. The base limit depends on your service tier.",
  },
  {
    question: "Is it worth fixing a SOAP integration now?",
    answer:
      "Only as a short-term fix. NetSuite is removing SOAP web services, so a SOAP integration with this error is a good candidate to move to REST web services or RESTlets.",
  },
];

export default function WsConcurSessionDisallwdPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Integration failing with concurrency errors?"
      ctaText="Send us the error and how the integration logs in. We fix the retries now and help you plan the move away from SOAP."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">WS_CONCUR_SESSION_DISALLWD</code> means NetSuite rejected a SOAP web services request because the same login was already in use: two requests at the same moment, or a second login that ended the first session. Retry with a growing delay, send requests on one login one at a time, and give each app its own credentials. The lasting fix is token-based authentication, and in time a move off SOAP.
      </p>

      <H2>What the error messages say</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> has two messages for this code:
      </p>
      <DataTable
        label="WS_CONCUR_SESSION_DISALLWD messages and what they mean"
        headers={["Oracle message", "What happened"]}
        rows={messages}
        cardsOnPhone
      />

      <H2>Why it happens</H2>
      <p>
        Oracle&apos;s <a href={SESSIONS} className={linkClass}>Session Management for SOAP Web Services</a> page sets the rules:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Without SuiteCloud Plus, one user should create only one SOAP session and send requests on it <strong>one at a time, in one thread</strong>.</li>
        <li>If NetSuite receives two login or other operations from the same user at the same moment, <strong>the second is rejected</strong> with this error.</li>
        <li>Using the same login from several client apps, or several copies of the same app, is <strong>not supported</strong>.</li>
      </ul>
      <p>
        In practice that means a sync tool and a reporting script sharing one integration user, a job that runs in parallel threads on one login, or a second server started with the same settings.
      </p>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-ws-concur-session-disallwd-fix"
        alt="WS_CONCUR_SESSION_DISALLWD: what to check. If two requests used one login at the same time, send them one after another or retry with a delay. If several apps share one integration user, give each app its own user or token. If the integration still logs in with a user and password, move to token-based authentication. If you need more parallel requests, check the account limit; SuiteCloud Plus adds 10 each. If retries all fire together, increase the delay and spread them out."
        caption="What to check for WS_CONCUR_SESSION_DISALLWD. Based on Oracle's SOAP session and concurrency pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1177 }}
      />

      <H2>Fix 1: retry with a delay</H2>
      <p>
        Oracle&apos;s <a href={RETRYING} className={linkClass}>Retrying Failed Web Services Requests</a> page says that if you get WS_CONCUR_SESSION_DISALLWD or no response, retry after a delay. Its advice: increase the delay between attempts, avoid retries that fire at the same moment across threads or apps, and in interactive apps retry in the background so users do not have to click again.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Retry with a growing delay">
        <code>{retryCode}</code>
      </pre>
      <p>Retries handle short bursts. If the error appears all day, the setup itself needs to change.</p>

      <H2>Fix 2: one login per app, one request at a time</H2>
      <p>
        Give every app or service its own integration user or token, so one does not knock out the other. Within one app, queue requests on a login instead of sending them in parallel.
      </p>

      <H2>Fix 3: move to token-based authentication</H2>
      <p>
        Oracle notes that the login and logout operations stopped working from the 2020.1 endpoint, and request-level user credentials are not supported from 2020.2. If an integration still gets this error, it is probably on an old endpoint with user credentials. Token-based authentication is sessionless, so the one-session-per-user rule no longer applies. Under TBA, requests over the account limit fail with a different error:
      </p>
      <DataTable
        label="Concurrency errors by authentication type"
        headers={["Authentication", "SOAP fault or HTTP status", "Error"]}
        rows={faultTable}
        cardsOnPhone
      />
      <p>
        This table is from Oracle&apos;s <a href={CONCURRENCY_ERRORS} className={linkClass}>Errors Related to Concurrency Violations</a> page. For the RESTlet error, see our guide to <Link href="/blogs/netsuite-sss-request-limit-exceeded" className={linkClass}>SSS_REQUEST_LIMIT_EXCEEDED</Link>.
      </p>

      <H2>Fix 4: check the account concurrency limit</H2>
      <p>
        Since 2017.2, concurrency is limited per account as well as per user. Oracle&apos;s <a href={SUITECLOUD_PLUS} className={linkClass}>SuiteCloud Plus</a> page says the base limit depends on your service tier, and each SuiteCloud Plus license adds 10 parallel requests to the account and lets you designate one concurrent SOAP web services user. Check how many requests all your integrations send at peak before buying more.
      </p>

      <H2>The bigger picture: SOAP is being removed</H2>
      <p>
        NetSuite is removing SOAP web services. A SOAP integration that hits this error is already old. Fix it so it runs, then plan the move. Our guide to <Link href="/blogs/netsuite-soap-to-rest-migration" className={linkClass}>moving from NetSuite SOAP to REST</Link> has the dates and a plan.
      </p>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-session-timed-out" className={linkClass}>SESSION_TIMED_OUT</Link>: the SOAP session ended or its cookies were lost.</li>
        <li><Link href="/blogs/netsuite-invalid-login-attempt" className={linkClass}>INVALID_LOGIN_ATTEMPT</Link>: NetSuite refused the login.</li>
        <li><Link href="/blogs/netsuite-sss-request-limit-exceeded" className={linkClass}>SSS_REQUEST_LIMIT_EXCEEDED</Link>: too many requests at once.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
