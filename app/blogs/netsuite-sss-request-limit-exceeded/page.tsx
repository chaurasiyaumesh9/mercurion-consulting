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

const post = getBlogPost("netsuite-sss-request-limit-exceeded");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const PER_INTEGRATION = `${ORACLE}/bridgehead_156224824287.html`;
const MONITORING = `${ORACLE}/bridgehead_1525252220.html`;
const EXEMPT = `${ORACLE}/bridgehead_1532590357.html`;
const CONCURRENCY_FAQ = `${ORACLE}/section_1504769959.html`;

const retryExample = `// Retry a NetSuite call that was rejected for concurrency.
// Wait longer before each attempt, with a random extra delay
// so parallel workers do not all retry at the same moment.
async function callWithRetry(sendRequest, maxAttempts = 5) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const response = await sendRequest();
    const rejected =
      response.status === 429 ||
      response.body.includes("SSS_REQUEST_LIMIT_EXCEEDED");
    if (!rejected) return response;
    if (attempt === maxAttempts) throw new Error("Still rejected after retries");
    const delay = 2000 * 2 ** (attempt - 1) + Math.random() * 1000;
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
}`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const errorTable = [
  ["RESTlet", "HTTP 400 with SSS_REQUEST_LIMIT_EXCEEDED"],
  ["REST web services", "HTTP 429 with CONCURRENCY_LIMIT_EXCEEDED"],
  ["SOAP with token-based authentication", "WS_REQUEST_BLOCKED"],
  ["SOAP with a user login", "WS_CONCUR_SESSION_DISALLWD"],
];

const tierTable = [
  ["Standard", "5"],
  ["Premium", "15"],
  ["Enterprise", "20"],
  ["Ultimate", "20"],
];

const faqs = [
  {
    question: "What does SSS_REQUEST_LIMIT_EXCEEDED mean?",
    answer:
      "Too many requests reached NetSuite at the same moment. The account has a limit on concurrent web services and RESTlet requests, and NetSuite rejected the ones above it.",
  },
  {
    question: "Where can I see my NetSuite concurrency limit?",
    answer:
      "Go to Setup > Integration > Integration Management > Integration Governance. The page shows the account limit and how many requests were rejected.",
  },
  {
    question: "Will a SuiteCloud Plus license fix the error?",
    answer:
      "Each license adds 10 to the account's limit, so it can help. First check for retries without a delay and jobs that start at the same time, because those can use up a higher limit too.",
  },
  {
    question: "Is this the same as SSS_USAGE_LIMIT_EXCEEDED?",
    answer:
      "No. The request limit is about how many calls run at the same time. The usage limit is about how many governance units one script spends.",
  },
  {
    question: "What is the concurrency limit in NetSuite?",
    answer:
      "It is the number of web services and RESTlet requests your account can process at the same time. It depends on your service tier, from 5 on Standard to 20 on Enterprise and Ultimate for newer contracts, plus 10 for each SuiteCloud Plus license.",
  },
  {
    question: "Does a NetSuite sandbox have the same concurrency limit?",
    answer:
      "Yes. Oracle says sandbox accounts match the production limit. Development accounts always have a limit of five.",
  },
  {
    question: "Does HTTP 429 from NetSuite REST mean the same thing?",
    answer:
      "Yes. A 429 with CONCURRENCY_LIMIT_EXCEEDED from REST web services and SSS_REQUEST_LIMIT_EXCEEDED from a RESTlet both mean the account was at its concurrency limit. Both count against the same account limit, and the fixes are the same.",
  },
];

export default function RequestLimitPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Integrations blocking each other?"
      ctaText="We look at which integrations call NetSuite, when they run and how they retry, then fix the cause before you pay for a higher limit."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integrations",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_REQUEST_LIMIT_EXCEEDED</code> means too many requests hit your NetSuite account at once. Retry the failed request after a delay, spread out jobs that start together, and check your limit on the Integration Governance page.
      </p>

      <H2>What the error means</H2>
      <p>
        NetSuite limits how many integration requests can run at the same time. The limit belongs to the <strong>whole account</strong>. Web services and RESTlets <a href={`${ORACLE}/section_1500275531.html`} className={linkClass}>count against one total</a>, so a busy warehouse connector can cause errors in your web store integration, even though nothing changed there.
      </p>
      <p>The same problem has a different name for each type of call:</p>
      <DataTable
        label="Concurrency errors by type of NetSuite request"
        headers={["Type of request", "Error you see"]}
        rows={errorTable}
      />
      <Diagram
        name="netsuite-concurrency-request-flow"
        alt="Where a NetSuite request gets rejected. A request reaches NetSuite from a RESTlet, REST web services or SOAP web services. It is checked against the integration's own limit, if one is set, then against the account limit shared by all web services and RESTlet requests. Over the limit, it is rejected: RESTlet 400 SSS_REQUEST_LIMIT_EXCEEDED, REST 429, SOAP WS_REQUEST_BLOCKED or WS_CONCUR_SESSION_DISALLWD. Not counted: NetSuite Connector, NetSuite POS, SuiteProjects Pro and NetSuite for Outlook."
        caption="Every integration draws from the same account limit. Based on Oracle's concurrency governance guide."
        desktop={{ width: 800, height: 764 }}
        mobile={{ width: 360, height: 1031 }}
      />
      <p>
        A few Oracle applications are <a href={EXEMPT} className={linkClass}>not counted</a>: NetSuite Connector, NetSuite Point of Sale, SuiteProjects Pro and NetSuite for Outlook. Oracle says that list can change.
      </p>

      <H2>SSS_REQUEST_LIMIT_EXCEEDED vs HTTP 429</H2>
      <p>
        They are the same problem seen from two doors. A RESTlet answers with HTTP 400 and SSS_REQUEST_LIMIT_EXCEEDED. NetSuite&apos;s REST web services answer with HTTP 429 Too Many Requests and CONCURRENCY_LIMIT_EXCEEDED. Both mean the account was already running as many requests as it is allowed. Your code should treat both as &quot;wait and try again&quot;, not as a failed record.
      </p>
      <p>
        For SOAP, the authentication method matters. With token-based authentication there is no per-user limit, only the account limit. With a user login or request-level credentials, per-user limits still apply as well.
      </p>

      <H2>How many requests are allowed</H2>
      <p>
        It depends on your service tier. For new contracts since June 2020, Oracle lists these <a href={`${ORACLE}/bridgehead_1500275603.html`} className={linkClass}>base limits</a>:
      </p>
      <DataTable
        label="NetSuite base concurrency limit by service tier"
        headers={["Service tier", "Concurrent requests"]}
        rows={tierTable}
      />
      <p>
        Each SuiteCloud Plus license adds 10. A Standard account with one license gets 15. Development and partner accounts stay at 5, whatever licenses you have. Older contracts use different tier names, so trust the number in your own account.
      </p>
      <p>
        Oracle&apos;s <a href={CONCURRENCY_FAQ} className={linkClass}>concurrency FAQ</a> adds that sandbox accounts match your production limit, so a sandbox test with many parallel calls can hit the same error.
      </p>

      <H2>Step 1: check the Integration Governance page</H2>
      <p>
        Go to <strong>Setup &gt; Integration &gt; Integration Management &gt; Integration Governance</strong>. It shows your limit, the total requests, the rejected requests and the ratio between them. That tells you if this is a short peak or a daily problem.
      </p>
      <p>
        Oracle lists more <a href={MONITORING} className={linkClass}>places to see rejected requests</a>:
      </p>
      <ul>
        <li><strong>Script execution logs</strong> for rejected RESTlet requests.</li>
        <li><strong>SOAP web services execution and usage logs</strong> for rejected SOAP calls.</li>
        <li><strong>The Concurrency Monitor</strong> in the Application Performance Management (APM) SuiteApp, which shows integrations against your limit over time and helps you decide whether you need more SuiteCloud Plus licenses.</li>
      </ul>
      <p>
        If your account was recently moved to a new Oracle Cloud Infrastructure data center, Oracle warns that these usage numbers can be wrong for about 30 days.
      </p>

      <H2>Step 2: fix the retries</H2>
      <p>
        A rejected request has to be sent again. How you send it matters. Oracle&apos;s <a href={`${ORACLE}/bridgehead_1509974866.html`} className={linkClass}>retry advice</a> comes down to three rules:
      </p>
      <ul>
        <li>Wait before the first retry, and wait longer before each one after it.</li>
        <li>Do not let all threads retry at the same second. That builds a new peak.</li>
        <li>If a person is waiting on a screen, retry in the background.</li>
      </ul>
      <p>
        An integration that retries at once, without a delay, can keep the error going by itself. Here is the idea in JavaScript. Adapt it to your own client:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Example retry with increasing delay"><code>{retryExample}</code></pre>

      <H2>Step 3: spread the load</H2>
      <ul>
        <li><strong>Move start times.</strong> Many jobs run exactly on the hour. Start one at 5 past and one at 20 past.</li>
        <li><strong>Lower the parallel calls.</strong> Many connectors have a concurrency setting. If three tools are each set to 5 and your limit is 5, they will collide.</li>
        <li><strong>Send fewer, larger requests.</strong> One RESTlet call with 50 records uses one slot. Fifty calls at once need fifty.</li>
        <li><strong>Make each call shorter.</strong> A slow script on the record holds the slot for longer.</li>
        <li><strong>Cap a noisy integration.</strong> See the next section.</li>
      </ul>

      <H2>Should you set a concurrency limit per integration?</H2>
      <p>
        NetSuite lets an administrator give an integration record its own <a href={PER_INTEGRATION} className={linkClass}>concurrency limit</a>. It works both ways: it guarantees that integration some capacity, and it stops it from taking all of it.
      </p>
      <ul>
        <li>Set it under <strong>Setup &gt; Integration &gt; Integration Management &gt; Integration Governance</strong>. Open the integration record and enter a value in the Concurrency Limit field.</li>
        <li>What you give one integration is taken away from every integration without its own limit.</li>
        <li>At least one slot always stays unallocated, for integrations without a limit and for setting up new ones.</li>
        <li>If your service tier or SuiteCloud Plus licenses expire and the account limit drops below what you allocated, the administrator gets an email.</li>
      </ul>
      <p>
        Oracle&apos;s advice is to use this only with a good reason, such as an outside application you do not control that sometimes sends a burst of requests. For most accounts, one shared limit and well-behaved retries work better.
      </p>

      <H2>Step 4: then think about a license</H2>
      <p>
        If requests are still rejected after these steps, your business may need more capacity, and a SuiteCloud Plus license adds it. Have the numbers from the governance page ready when you ask for a quote.
      </p>

      <H2>If you use Celigo or an AI assistant</H2>
      <p>
        Celigo shows this error in its own error list. Our guide to <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>common Celigo NetSuite errors</Link> covers the settings there. Calls from AI tools count too. Oracle says the <Link href="/blogs/netsuite-ai-connector-permissions" className={linkClass}>NetSuite AI Connector</Link> shares the concurrency limits with your other integrations.
      </p>
    </ArticleLayout>
  );
}
