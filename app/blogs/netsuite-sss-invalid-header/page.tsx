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

const post = getBlogPost("netsuite-sss-invalid-header");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const HEADERS = `${ORACLE}/section_4418229131.html#subsect_1558529145`;
const SET_HEADER = `${ORACLE}/section_4567652689.html`;
const ADD_HEADER = `${ORACLE}/section_4567653484.html`;
const SEND_REDIRECT = `${ORACLE}/section_4567653054.html`;
const REDIRECT_TYPE = `${ORACLE}/section_1494603145.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const blockedTable = [
  ["Any N/https call or response", "Connection, Content-Length, Host, JSESSIONID, Trailer, Transfer-Encoding, Upgrade, Via", "The value is discarded. No error."],
  [
    "Suitelet response (https.ServerResponse)",
    "Allow, Content-Location, Content-MD5, Content-Range, Date, Location, Proxy-Authenticate, Public-Key-Pins, Public-Key-Pins-Report-Only, Retry-After, Server, Strict-Transport-Security, Upgrade-Insecure-Requests, Warning, WWW-Authenticate",
    "SSS_INVALID_HEADER",
  ],
];

const badCode = `// Throws SSS_INVALID_HEADER: Location is blocked on Suitelet responses
context.response.setHeader({
  name: 'Location',
  value: 'https://example.com/app/accounting/transactions/salesord.nl'
});`;

const goodCode = `// Redirect to a NetSuite record with sendRedirect instead
context.response.sendRedirect({
  type: https.RedirectType.RECORD,
  identifier: record.Type.SALES_ORDER,
  parameters: { entity: 6 }
});

// Custom headers: hyphens, not underscores, and string values
context.response.setHeader({ name: 'Content-Type', value: 'application/json' });
context.response.setHeader({ name: 'X-Order-Id', value: String(orderId) });`;

const faqs = [
  {
    question: "What does SSS_INVALID_HEADER mean?",
    answer:
      "“One or more headers are not valid.” Oracle's setHeader and addHeader pages say it is thrown when the header name or value is invalid. On a Suitelet response, it is also thrown when a script tries to set a header that NetSuite blocks, such as Location or Strict-Transport-Security.",
  },
  {
    question: "How do I redirect from a Suitelet if Location is blocked?",
    answer:
      "Use ServerResponse.sendRedirect. It builds the redirect for a NetSuite resource: a record, a Suitelet, a RESTlet, a File Cabinet file or a task link, chosen with https.RedirectType.",
  },
  {
    question: "Why does NetSuite ignore my Host or Content-Length header?",
    answer:
      "Oracle lists Connection, Content-Length, Host, JSESSIONID, Trailer, Transfer-Encoding, Upgrade and Via as headers that cannot be set manually. NetSuite discards the values you set for them. It sets them itself.",
  },
  {
    question: "Can I use underscores in a custom header name?",
    answer:
      "Oracle says not to: “When you define custom headers, don't include underscores in the name.” Use hyphens instead, for example X-Order-Id.",
  },
  {
    question: "What is the difference between setHeader and addHeader?",
    answer:
      "setHeader sets the value of a response header. addHeader adds another line for a header that has already been set, which is useful for headers such as Vary that can hold several values. Both throw SSS_INVALID_HEADER for an invalid name or value.",
  },
];

export default function SssInvalidHeaderPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="A Suitelet or RESTlet response is failing?"
      ctaText="Send us the error and the part of the script that writes the response. We find the header causing it and show you what to use instead."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_HEADER</code> means a script tried to set a header NetSuite does not allow, or used an invalid header name or value. Most often it is a Suitelet setting a blocked header such as <code>Location</code>, <code>Server</code> or <code>Strict-Transport-Security</code>. Remove that header, use <code>sendRedirect</code> for redirects, and keep custom header names free of underscores.
      </p>

      <Diagram
        name="sss-invalid-header-fixes"
        alt="SSS_INVALID_HEADER: what to change. A Suitelet sets Location: use ServerResponse.sendRedirect for NetSuite pages. It sets Strict-Transport-Security, Server or Date: remove it, Suitelets cannot set these. The header name has an underscore: use hyphens, X-Order-Id not X_Order_Id. The name or value is not a valid string: pass a plain text name and value. Connection, Host or Content-Length on a request: no error, but NetSuite drops the value."
        caption="Which header causes the error, and what to do instead. Based on Oracle's N/https header pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1146 }}
      />

      <H2>What Oracle says about SSS_INVALID_HEADER</H2>
      <p>
        The error tables on <a href={SET_HEADER} className={linkClass}>ServerResponse.setHeader</a> and <a href={ADD_HEADER} className={linkClass}>ServerResponse.addHeader</a> list <code>SSS_INVALID_HEADER</code> with the message &quot;One or more headers are not valid&quot;, thrown when &quot;the header name or value is invalid.&quot;
      </p>
      <p>
        Oracle&apos;s <a href={HEADERS} className={linkClass}>HTTPS Header Information</a> page adds the second cause: a list of headers that Suitelets cannot set. &quot;If a script attempts to set values for any of these headers, the system throws an SSS_INVALID_HEADER error.&quot;
      </p>

      <H2>Which headers does NetSuite block?</H2>
      <p>
        Oracle gives two lists. The first applies to every N/https call and response, and NetSuite drops those values without an error. The second applies to Suitelet responses, and those throw the error:
      </p>
      <DataTable
        label="Headers NetSuite blocks, according to Oracle's HTTPS Header Information page"
        headers={["Where", "Headers", "What happens"]}
        rows={blockedTable}
        cardsOnPhone
      />

      <H2>Fix 1: redirect with sendRedirect, not Location</H2>
      <p>
        A Suitelet that sets <code>Location</code> to send the user somewhere is the most common way to hit this error:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that sets a Location header on a Suitelet response and throws SSS_INVALID_HEADER">
        <code>{badCode}</code>
      </pre>
      <p>
        Use <a href={SEND_REDIRECT} className={linkClass}>ServerResponse.sendRedirect</a> instead. It redirects to a NetSuite resource, picked with <a href={REDIRECT_TYPE} className={linkClass}>https.RedirectType</a>: <code>RECORD</code>, <code>SUITELET</code>, <code>RESTLET</code>, <code>MEDIA_ITEM</code> (a File Cabinet file) or <code>TASK_LINK</code>. Oracle notes that extra URL parameters must start with <code>custparam</code>.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that redirects with sendRedirect and sets valid custom headers">
        <code>{goodCode}</code>
      </pre>

      <H2>Fix 2: remove security and server headers</H2>
      <p>
        Headers such as <code>Strict-Transport-Security</code>, <code>Server</code>, <code>Date</code> and <code>Public-Key-Pins</code> are on the Suitelet blocklist. They are often copied from code written for other web servers. NetSuite controls them, so delete those lines from the script.
      </p>

      <H2>Fix 3: check the header name and value</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>No underscores in custom names.</strong> Oracle&apos;s header page says: &quot;When you define custom headers, don&apos;t include underscores in the name.&quot; Use <code>X-Order-Id</code>, not <code>X_Order_Id</code>.</li>
        <li><strong>Pass text.</strong> Both <code>options.name</code> and <code>options.value</code> are strings. Convert numbers and IDs with <code>String()</code>.</li>
        <li><strong>Pass both.</strong> If the name or value is missing, Oracle lists a different error: <Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>.</li>
      </ul>

      <H2>Outbound calls: headers that are silently dropped</H2>
      <p>
        When your script calls another system with <code>https.get</code> or <code>https.post</code>, setting <code>Host</code>, <code>Content-Length</code> or <code>Connection</code> does not throw an error. NetSuite discards the value. If an API says a header is missing, check that it is not one of these. Ask the API owner if they really need it. NetSuite sets these headers itself.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: the header name or value was not passed.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-url" className={linkClass}>SSS_INVALID_URL</Link>: the URL for an outbound call is not a full HTTP or HTTPS URL.</li>
        <li><Link href="/blogs/netsuite-sss-authorization-header-not-allowed" className={linkClass}>SSS_AUTHORIZATION_HEADER_NOT_ALLOWED</Link>: an Authorization header set on requestRestlet or requestSuitelet.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-host-cert" className={linkClass}>SSS_INVALID_HOST_CERT</Link>: NetSuite would not trust the server&apos;s certificate.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
      <p>
        The messages come from Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> and the N/https pages linked above.
      </p>
    </ArticleLayout>
  );
}
