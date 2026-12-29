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

const post = getBlogPost("netsuite-restlet-vs-rest-web-services");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const RESTLET_VS = `${ORACLE}/subsect_156509465078.html`;
const REST_VS = `${ORACLE}/section_1544786256.html`;
const RESTLET_GOV = `${ORACLE}/section_4640094112.html`;
const SUITEQL = `${ORACLE}/section_157909186990.html`;
const UPGRADE_GUIDE = `${ORACLE}/article_2095713813.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const restCode = `# REST web services: read a standard record, no script needed
GET https://<account>.suitetalk.api.netsuite.com/services/rest/record/v1/salesOrder/123

# REST web services: run a SuiteQL query
POST https://<account>.suitetalk.api.netsuite.com/services/rest/query/v1/suiteql
Prefer: transient
{ "q": "SELECT id, tranid FROM transaction WHERE type = 'SalesOrd'" }`;

const restletCode = `/**
 * @NApiVersion 2.1
 * @NScriptType Restlet
 */
define(['N/record'], (record) => {
  // One call: create the order and return what the caller needs
  const post = (body) => {
    const so = record.create({ type: record.Type.SALES_ORDER, isDynamic: true });
    so.setValue({ fieldId: 'entity', value: body.customerId });
    // ...lines, your own rules and checks...
    const id = so.save();
    return { id };
  };
  return { post };
});`;

const compareRows = [
  ["What it is", "NetSuite's standard REST API", "Your own SuiteScript endpoint"],
  ["Code in NetSuite", "None to write or deploy", "A script you write, deploy and maintain"],
  ["Login", "Token-based authentication, OAuth 2.0", "Token-based authentication, OAuth 2.0; new RESTlets cannot use user credentials"],
  ["Formats", "JSON, with OpenAPI 3.0 metadata", "JSON or text/xml"],
  ["Queries", "SuiteQL endpoint, up to 100,000 results", "Whatever your script runs with N/search or N/query"],
  ["Calls per business flow", "May need several calls", "Can do the whole flow in one call"],
  ["Limits", "Shared account concurrency", "Shared account concurrency, 5,000 usage units per script, 10 MB per string in or out"],
];

const faqs = [
  {
    question: "What is the difference between a RESTlet and REST web services in NetSuite?",
    answer:
      "REST web services are NetSuite's standard REST API for records and SuiteQL, with no code to deploy. A RESTlet is a SuiteScript you write and deploy, which can run any logic SuiteScript supports and return what you choose.",
  },
  {
    question: "Which one does Oracle recommend?",
    answer:
      "Oracle's comparison says to use REST web services for system-to-system integrations. Oracle's SOAP to REST upgrade guide points to RESTlets when REST web services do not cover a record or action.",
  },
  {
    question: "Do RESTlets and REST web services share limits?",
    answer:
      "Yes for concurrency. Oracle says SOAP, REST web services and RESTlets share one account concurrency limit. RESTlets also have SuiteScript limits: 5,000 usage units per script and 10 MB per string in or out.",
  },
  {
    question: "Can a RESTlet use user name and password?",
    answer:
      "Not a new one. Oracle says RESTlets created since 2021.1 cannot use user credentials. Use OAuth 2.0, because new token-based authentication integrations are not allowed from 2027.1.",
  },
  {
    question: "Should a SOAP integration move to REST or to RESTlets?",
    answer:
      "Start with REST web services, and use RESTlets only for the parts REST does not cover. Our SOAP to REST guide lists the steps.",
  },
];

export default function RestletVsRestPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Planning a NetSuite integration?"
      ctaText="We build REST web services integrations and RESTlets, and we help move SOAP and TBA integrations to REST and OAuth 2.0."
      ctaButton="Discuss your integration"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> use <strong>REST web services</strong> for standard records and SuiteQL queries: there is no code to deploy, and Oracle recommends it for system-to-system integrations. Use a <strong>RESTlet</strong> when you need your own logic, a whole business flow in one call, or a record or action REST does not cover. Many integrations use both.
      </p>

      <H2>What is the difference?</H2>
      <p>
        <strong>REST web services</strong> (SuiteTalk REST) are NetSuite&apos;s standard API. You call record and query endpoints directly, and NetSuite publishes metadata for them. Nothing runs in your account that you have to write.
      </p>
      <p>
        A <strong>RESTlet</strong> is a SuiteScript 2.x script with its own URL. It runs your code, so it can check, combine and change records in one request, and return exactly what the caller needs. You write it, deploy it and maintain it.
      </p>

      <H2>Side by side</H2>
      <DataTable
        label="RESTlets and REST web services compared"
        headers={["", "REST web services", "RESTlet"]}
        rows={compareRows}
        cardsOnPhone
      />
      <p>
        Sources: Oracle&apos;s <a href={RESTLET_VS} className={linkClass}>RESTlets vs other integration options</a>, <a href={REST_VS} className={linkClass}>REST web services and other integration options</a>, <a href={RESTLET_GOV} className={linkClass}>RESTlet governance</a> and <a href={SUITEQL} className={linkClass}>SuiteQL through REST</a> pages.
      </p>

      <H2>How to choose</H2>
      <Diagram
        name="netsuite-restlet-vs-rest-web-services-choice"
        alt="RESTlet or REST web services? For standard records, read, create and update, start with REST web services: no script to deploy. For reporting-style queries across records, REST web services with SuiteQL. For a whole business flow in one call, a RESTlet with your own logic. If the REST API does not cover the record or action, a RESTlet with SuiteScript. If you are moving off SOAP, REST first, and RESTlets only for the gaps."
        caption="How to choose. Based on Oracle's REST web services and RESTlet pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>What each one looks like</H2>
      <pre className={codeClass} tabIndex={0} aria-label="REST web services calls">
        <code>{restCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="A minimal RESTlet">
        <code>{restletCode}</code>
      </pre>
      <p>
        The REST calls need no code in NetSuite. The RESTlet needs a script record and a deployment, and every change is a code change you test and release.
      </p>

      <H2>When does REST web services fit better?</H2>
      <ul>
        <li><strong>Standard records:</strong> customers, items, orders and other records REST supports.</li>
        <li><strong>Queries:</strong> SuiteQL through REST returns up to 100,000 results per query.</li>
        <li><strong>Less to maintain:</strong> no script in your account, so nothing to redeploy when the integration changes.</li>
        <li><strong>Other systems&apos; tools:</strong> OpenAPI metadata helps developers and integration platforms discover the fields.</li>
      </ul>

      <H2>When does a RESTlet fit better?</H2>
      <ul>
        <li><strong>One call per business flow:</strong> for example, check stock, create the order and return the totals in one request.</li>
        <li><strong>Your own rules:</strong> validations, defaults or mappings that belong in NetSuite.</li>
        <li><strong>Gaps in REST:</strong> Oracle&apos;s <a href={UPGRADE_GUIDE} className={linkClass}>SOAP to REST upgrade guide</a> points to RESTlets where REST web services do not cover a record or action.</li>
        <li><strong>A simple contract:</strong> the caller sends and gets only the fields it needs.</li>
      </ul>

      <H2>Limits that apply to both</H2>
      <p>
        Oracle says SOAP, REST web services and RESTlets share <strong>one concurrency limit</strong> per account. A busy RESTlet can slow down a REST integration and the other way round. RESTlets also count SuiteScript usage units, up to 5,000 per script, so a RESTlet that loops over many records can fail with <Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>. When too many requests arrive at once, callers can see <Link href="/blogs/netsuite-sss-request-limit-exceeded" className={linkClass}>SSS_REQUEST_LIMIT_EXCEEDED</Link>.
      </p>

      <H2>Logging in</H2>
      <p>
        Both support OAuth 2.0 and token-based authentication. From NetSuite 2027.1, new token-based authentication integrations are not allowed, so build new ones on OAuth 2.0. See our guide to <Link href="/blogs/netsuite-tba-to-oauth-2" className={linkClass}>moving from TBA to OAuth 2.0</Link>.
      </p>

      <H2>Related reading</H2>
      <ul>
        <li><Link href="/blogs/netsuite-soap-to-rest-migration" className={linkClass}>NetSuite SOAP to REST migration</Link></li>
        <li><Link href="/blogs/netsuite-invalid-login-attempt" className={linkClass}>INVALID_LOGIN_ATTEMPT in NetSuite</Link></li>
        <li><Link href="/services/suitescript-development" className={linkClass}>SuiteScript development services</Link></li>
      </ul>
    </ArticleLayout>
  );
}
