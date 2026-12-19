import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-sss-request-limit-exceeded");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";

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

      <H2>Step 1: check the Integration Governance page</H2>
      <p>
        Go to <strong>Setup &gt; Integration &gt; Integration Management &gt; Integration Governance</strong>. It shows your limit, the total requests, the rejected requests and the ratio between them. That tells you if this is a short peak or a daily problem.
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
        An integration that retries at once, without a delay, can keep the error going by itself.
      </p>

      <H2>Step 3: spread the load</H2>
      <ul>
        <li><strong>Move start times.</strong> Many jobs run exactly on the hour. Start one at 5 past and one at 20 past.</li>
        <li><strong>Lower the parallel calls.</strong> Many connectors have a concurrency setting. If three tools are each set to 5 and your limit is 5, they will collide.</li>
        <li><strong>Send fewer, larger requests.</strong> One RESTlet call with 50 records uses one slot. Fifty calls at once need fifty.</li>
        <li><strong>Make each call shorter.</strong> A slow script on the record holds the slot for longer.</li>
        <li><strong>Set a limit per integration.</strong> An administrator can give an integration record its own share, so one tool cannot use everything.</li>
      </ul>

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
