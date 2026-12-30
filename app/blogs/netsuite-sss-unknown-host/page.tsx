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

const post = getBlogPost("netsuite-sss-unknown-host");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const HTTPS_REQUEST = `${ORACLE}/section_4567630582.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const causes = [
  ["A typo in the host name", "api.exmaple.com, or a missing part such as the region", "Copy the base URL from the API's documentation"],
  ["An internal or local host", "localhost, a server name on your office network, a private IP", "Expose the service on a public host name NetSuite can reach"],
  ["The URL is built from data", "A script parameter, custom field or record that is empty or wrong in this account", "Log the full URL just before the call"],
  ["Sandbox and production use different hosts", "A test API host saved in production, or the other way round", "Keep the base URL in a script parameter per account"],
  ["The domain does not resolve yet, or any more", "A new domain, a moved API, or an expired domain", "Look the host up from outside your network"],
];

const logCode = `const base = runtime.getCurrentScript().getParameter({ name: 'custscript_api_base' });
const url = base + '/v1/orders';

log.debug('Calling', url);   // check the host in the execution log

try {
  const response = https.get({ url });
} catch (e) {
  if (e.name === 'SSS_UNKNOWN_HOST') {
    log.error('Host not found', { url, message: e.message });
  }
  throw e;
}`;

const faqs = [
  {
    question: "What does SSS_UNKNOWN_HOST mean?",
    answer:
      "NetSuite could not find the server named in the URL. Oracle's error list gives the message “The host you requested {1} is unknown or cannot be found.” The {1} is the host name, so the message tells you exactly which name failed.",
  },
  {
    question: "Can SuiteScript call localhost or a server on my network?",
    answer:
      "No. A SuiteScript https call runs on NetSuite's servers, not on your computer or office network, so names such as localhost or an internal server name mean nothing there. The service must have a public host name.",
  },
  {
    question: "Why does the URL work in my browser but not in NetSuite?",
    answer:
      "Your browser may be on a VPN or office network that knows the name, or the address may be cached on your computer. NetSuite uses public name lookups only. Check the host from a network outside your company.",
  },
  {
    question: "What is the difference from SSS_CONNECTION_TIME_OUT?",
    answer:
      "SSS_UNKNOWN_HOST means the name could not be turned into an address, so NetSuite never tried to connect. SSS_CONNECTION_TIME_OUT means the address was found but the server did not accept the connection in time.",
  },
];

export default function SssUnknownHostPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="An integration that cannot reach its API?"
      ctaText="Send us the script and the URL it calls. We check the host, the settings in each account and the network side, and get the call working."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_UNKNOWN_HOST</code> means NetSuite could not find the server named in the URL of an https call. Oracle&apos;s message includes the host name. Check that name for typos, make sure it is a public host (not localhost or an internal server), and log the full URL if your script builds it from a setting.
      </p>

      <Diagram
        name="sss-unknown-host-fixes"
        alt="SSS_UNKNOWN_HOST: check the host name. The host name has a typo: copy the URL from the API's own documentation. The URL uses localhost or an internal name: use a public host name NetSuite can reach. The URL is built from a setting or field: log the full URL before the call. The domain is new or was moved: check that it resolves from outside your network. The host is found but refuses to connect: a different error, see SSS_CONNECTION_TIME_OUT."
        caption="The message names the host: start there. Based on Oracle's error code list."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>What Oracle says about SSS_UNKNOWN_HOST</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list gives the message &quot;The host you requested &#123;1&#125; is unknown or cannot be found.&quot; It comes from calls to outside servers, such as <a href={HTTPS_REQUEST} className={linkClass}>https.request</a>, https.get and https.post. NetSuite looks up the host name before it connects. If the lookup fails, it stops with this error.
      </p>

      <H2>Common causes</H2>
      <DataTable
        label="Common causes of SSS_UNKNOWN_HOST"
        headers={["Cause", "Example", "What to check"]}
        rows={causes}
        cardsOnPhone
      />

      <H2>Step 1: read the host in the message</H2>
      <p>
        The message names the host. Compare it letter by letter with the API&apos;s documentation. Watch for a missing region or environment in the name, an extra dot, or a path pasted into the host part.
      </p>

      <H2>Step 2: log the URL your script really uses</H2>
      <p>
        If the URL comes from a script parameter, a custom record or a field, the value in this account may be empty or out of date. Log it just before the call:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that logs the full URL before an https call and catches SSS_UNKNOWN_HOST">
        <code>{logCode}</code>
      </pre>

      <H2>Step 3: make sure NetSuite can reach it</H2>
      <p>
        SuiteScript runs on NetSuite&apos;s servers. A host that only exists on your office network, VPN or computer cannot be found from there. The service needs a public host name. If it should not be open to everyone, protect it with authentication or an allow list instead of hiding it on a private network.
      </p>

      <H2>Step 4: check the domain itself</H2>
      <p>
        Look the host up from a network outside your company, for example with an online DNS lookup tool. If it does not resolve there either, the domain is new, moved or expired, and the API&apos;s owner needs to fix it. Once the host resolves, any remaining problem is a connection or certificate error.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-invalid-url" className={linkClass}>SSS_INVALID_URL</Link>: the URL is not complete.</li>
        <li><Link href="/blogs/netsuite-sss-connection-time-out" className={linkClass}>SSS_CONNECTION_TIME_OUT</Link>: the host was found but did not connect in time.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-host-cert" className={linkClass}>SSS_INVALID_HOST_CERT</Link>: NetSuite did not trust the server&apos;s certificate.</li>
        <li><Link href="/blogs/netsuite-sss-request-time-exceeded" className={linkClass}>SSS_REQUEST_TIME_EXCEEDED</Link>: the call took too long.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
