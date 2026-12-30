import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-sss-authorization-header-not-allowed");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const REQUEST_RESTLET = `${ORACLE}/section_159139340774.html`;
const REQUEST_SUITELET = `${ORACLE}/section_44162330742.html`;
const HTTPS_REQUEST = `${ORACLE}/section_4567630582.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const badCode = `// Throws SSS_AUTHORIZATION_HEADER_NOT_ALLOWED
https.requestRestlet({
  scriptId: 'customscript_order_sync',
  deploymentId: 'customdeploy_order_sync',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + token      // not allowed here
  },
  body: JSON.stringify({ id: orderId })
});`;

const goodCode = `// NetSuite adds the authentication headers itself
https.requestRestlet({
  scriptId: 'customscript_order_sync',
  deploymentId: 'customdeploy_order_sync',
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ id: orderId })
});`;

const helperCode = `// A shared helper that adds auth for outside APIs
const buildHeaders = (forNetSuite) => {
  const headers = { 'Content-Type': 'application/json' };
  if (!forNetSuite) headers.Authorization = 'Bearer ' + getApiToken();
  return headers;
};

https.requestRestlet({ /* ... */, headers: buildHeaders(true) });
https.post({ url: OUTSIDE_API, headers: buildHeaders(false), body });`;

const faqs = [
  {
    question: "What does SSS_AUTHORIZATION_HEADER_NOT_ALLOWED mean?",
    answer:
      "You set an Authorization header on a call that does not allow one. Oracle lists the error on the https.requestRestlet and https.requestSuitelet pages, thrown when the authorization header is set.",
  },
  {
    question: "Why can't I set the Authorization header on requestRestlet?",
    answer:
      "Because NetSuite adds it for you. Oracle's requestRestlet page says authentication headers are added automatically and the RESTlet runs with the same privileges as the calling script.",
  },
  {
    question: "How do I call a RESTlet as a different user or role?",
    answer:
      "requestRestlet always runs as the calling script. To run as another user, call the RESTlet's external URL with https.request and your own token-based or OAuth 2.0 authentication, the way an outside system would.",
  },
  {
    question: "Can I still send other headers?",
    answer:
      "Yes. Content-Type is required for POST and PUT on requestRestlet, and you can add your own custom headers. Only the Authorization header is blocked on these calls. Headers that NetSuite blocks on every response are a different error, SSS_INVALID_HEADER.",
  },
];

export default function SssAuthorizationHeaderNotAllowedPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Calls between scripts not working?"
      ctaText="Send us the scripts and the error. We fix the calls and the authentication, and choose between requestRestlet and a token-based call for your case."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_AUTHORIZATION_HEADER_NOT_ALLOWED</code> means you set an Authorization header on <code>https.requestRestlet</code> or <code>https.requestSuitelet</code>. NetSuite adds the authentication itself, so remove the header. If the call must run as a different user or role, use <code>https.request</code> to the external URL with your own authentication instead.
      </p>

      <Diagram
        name="sss-authorization-header-not-allowed-fixes"
        alt="SSS_AUTHORIZATION_HEADER_NOT_ALLOWED: what to do. You call your own RESTlet or Suitelet: remove the Authorization header, NetSuite adds it. The call must run as another user or role: use https.request with your own auth instead. A shared helper adds headers to every call: leave Authorization out for requestRestlet. You only need to send data: Content-Type and your own headers are fine. Still blocked: log the headers object just before the call."
        caption="Let NetSuite handle authentication on internal calls. Based on Oracle's https.requestRestlet page."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1199 }}
      />

      <H2>What Oracle says about SSS_AUTHORIZATION_HEADER_NOT_ALLOWED</H2>
      <p>
        Oracle&apos;s pages for <a href={REQUEST_RESTLET} className={linkClass}>https.requestRestlet</a> and <a href={REQUEST_SUITELET} className={linkClass}>https.requestSuitelet</a> list the error as thrown when &quot;the authorization header is set&quot;. The requestRestlet page explains why: authentication headers are added automatically, and the RESTlet runs with the same privileges as the calling script.
      </p>

      <H2>Step 1: remove the Authorization header</H2>
      <p>This call fails because it sets its own token:</p>
      <pre className={codeClass} tabIndex={0} aria-label="requestRestlet call that sets an Authorization header and throws SSS_AUTHORIZATION_HEADER_NOT_ALLOWED">
        <code>{badCode}</code>
      </pre>
      <p>Leave it out. Keep Content-Type, which Oracle requires for POST and PUT:</p>
      <pre className={codeClass} tabIndex={0} aria-label="requestRestlet call without an Authorization header">
        <code>{goodCode}</code>
      </pre>

      <H2>Step 2: check shared helpers</H2>
      <p>
        The header often comes from a helper that builds headers for every call, including calls to outside APIs. Give it a switch so internal calls go without the token:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Helper that adds the Authorization header only for outside APIs">
        <code>{helperCode}</code>
      </pre>

      <H2>Step 3: need a different user or role?</H2>
      <p>
        requestRestlet always runs as the calling script, so you cannot switch users by sending a token. If the RESTlet must run as an integration user, call its external URL with <a href={HTTPS_REQUEST} className={linkClass}>https.request</a> and sign the request with token-based authentication or OAuth 2.0, the same way an outside system would. Our guides on <Link href="/blogs/netsuite-tba-to-oauth-2" className={linkClass}>moving from TBA to OAuth 2.0</Link> and <Link href="/blogs/netsuite-restlet-vs-rest-web-services" className={linkClass}>RESTlets vs REST web services</Link> cover the options.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-invalid-script-deployment-id" className={linkClass}>INVALID_SCRIPT_DEPLOYMENT_ID_1</Link>: the deployment ID on the same call is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-header" className={linkClass}>SSS_INVALID_HEADER</Link>: a header is blocked or in the wrong format.</li>
        <li><Link href="/blogs/netsuite-sss-request-loop-detected" className={linkClass}>SSS_REQUEST_LOOP_DETECTED</Link>: scripts calling each other in a loop.</li>
        <li><Link href="/blogs/netsuite-invalid-login-attempt" className={linkClass}>INVALID_LOGIN_ATTEMPT</Link>: an outside call&apos;s authentication was refused.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
