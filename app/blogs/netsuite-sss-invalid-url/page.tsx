import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-sss-invalid-url");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const HTTPS_POST = `${ORACLE}/section_4567628658.html`;
const HTTPS_REQUEST = `${ORACLE}/section_4567630582.html`;
const RESOLVE_SCRIPT = `${ORACLE}/section_4358672433.html`;
const N_URL = `${ORACLE}/section_4358552918.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const wrongCode = `// Fails: SSS_INVALID_URL
https.post({ url: 'api.example.com/orders', body: payload });
https.get({ url: '/app/site/hosting/scriptlet.nl?script=12&deploy=1' });`;

const rightCode = `// Works: full URL for an outside server
https.post({
  url: 'https://api.example.com/orders',
  body: JSON.stringify(payload),
  headers: { 'Content-Type': 'application/json' }
});

// Works: let NetSuite build the URL of a Suitelet
const suiteletUrl = url.resolveScript({
  scriptId: 'customscript_my_suitelet',
  deploymentId: 'customdeploy_my_suitelet',
  returnExternalUrl: true
});`;

const encodeCode = `// Encode values you put into the URL
const q = encodeURIComponent('Smith & Sons');
https.get({ url: 'https://api.example.com/customers?name=' + q });`;

const faqs = [
  {
    question: "What does SSS_INVALID_URL mean in NetSuite?",
    answer:
      "An N/https or N/http call got a URL that is not a fully qualified HTTP or HTTPS address. Oracle's message is 'The URL must be a fully qualified HTTP/HTTPS URL.'",
  },
  {
    question: "Can I call a NetSuite Suitelet with a relative URL?",
    answer:
      "Not from https.get or https.post in a server script. Use url.resolveScript to get the URL, and for a server-side call use the external URL, or use https.requestSuitelet.",
  },
  {
    question: "Does NetSuite encode special characters in the URL?",
    answer:
      "No. Oracle's https.post page says NetSuite does not escape special characters reserved for URLs, so encode them yourself, for example with encodeURIComponent for query values.",
  },
  {
    question: "What is the difference between SSS_INVALID_URL and SSS_INVALID_HOST_CERT?",
    answer:
      "SSS_INVALID_URL means the URL is not complete, such as a missing https://. SSS_INVALID_HOST_CERT is about the server's certificate, and Oracle notes it can also appear when the domain name is misspelled.",
  },
];

export default function InvalidUrlPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Outbound call still failing?"
      ctaText="Send us the error and the script. We fix the call and check how it handles timeouts and failures."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_URL</code> means a script called <code>https.get</code>, <code>https.post</code> or <code>https.request</code> with a URL that is not complete. Pass the full address including <code>https://</code> and the host name. For a Suitelet or RESTlet in your own account, build the URL with <code>url.resolveScript</code> instead of a relative path, and encode special characters yourself.
      </p>

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> says: &quot;The URL must be a fully qualified HTTP or HTTPS URL if it is referencing a non-NetSuite resource.&quot; The <a href={HTTPS_POST} className={linkClass}>https.post</a> and <a href={HTTPS_REQUEST} className={linkClass}>https.request</a> references list SSS_INVALID_URL when the URL in <code>options.url</code> is not fully qualified, and point to the <a href={N_URL} className={linkClass}>N/url module</a> for building URLs.
      </p>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-sss-invalid-url-fix"
        alt="SSS_INVALID_URL: what to check. If the URL has no https:// at the start, send the full URL. If you call a Suitelet or RESTlet in the account, build the URL with url.resolveScript. If the URL has spaces or special characters, percent-encode them because NetSuite does not. If the URL comes from a field or script parameter, log it before the call and check it is not empty. If the domain itself is wrong, expect SSS_INVALID_HOST_CERT instead."
        caption="What to check for SSS_INVALID_URL. Based on Oracle's N/https and N/url pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1101 }}
      />

      <H2>Cause 1: a missing https:// or host</H2>
      <pre className={codeClass} tabIndex={0} aria-label="URLs that fail">
        <code>{wrongCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="URLs that work">
        <code>{rightCode}</code>
      </pre>
      <p>
        <a href={RESOLVE_SCRIPT} className={linkClass}>url.resolveScript</a> returns the internal URL by default. Set <code>returnExternalUrl: true</code> for the full external address, which Oracle says needs a trusted context. Oracle also recommends finding these URLs at runtime instead of typing them in, because account domains differ.
      </p>

      <H2>Cause 2: the URL comes from somewhere else</H2>
      <p>
        When the URL is stored in a script parameter, a custom record or a field, it is often empty in one environment, such as a sandbox where the parameter was never set, or it has a space at the end. Log the exact value right before the call, and trim it.
      </p>

      <H2>Cause 3: special characters</H2>
      <p>
        Oracle&apos;s https.post page says NetSuite does not escape characters reserved for URLs. Spaces, &amp;, # and similar characters in a query value can break the URL:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Encoding a query value">
        <code>{encodeCode}</code>
      </pre>
      <p>For URLs that contain secrets, Oracle offers https.SecureString, whose replaceString method can also escape characters.</p>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-invalid-host-cert" className={linkClass}>SSS_INVALID_HOST_CERT</Link>: NetSuite does not trust the server&apos;s connection, or the domain is misspelled.</li>
        <li><Link href="/blogs/netsuite-sss-connection-time-out" className={linkClass}>SSS_CONNECTION_TIME_OUT</Link>: the server did not connect in time.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
