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

const post = getBlogPost("netsuite-sss-invalid-host-cert");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const HTTPS_POST = `${ORACLE}/section_4567628658.html`;
const HTTPS_GET = `${ORACLE}/section_4567631366.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const rulesTable = [
  ["Length", "63 characters or fewer"],
  ["Characters", "Letters (a-z, A-Z), numbers (0-9) or hyphens"],
  ["First character", "A letter"],
  ["Last character", "A letter or a digit"],
];

const relatedTable = [
  ["SSS_INVALID_HOST_CERT", "The certificate is not trusted, or the domain name is wrong"],
  ["SSS_UNKNOWN_HOST", "The host is unknown or cannot be found"],
  ["SSS_INVALID_URL", "The URL is not a fully qualified HTTP or HTTPS URL"],
  ["SSS_CONNECTION_TIME_OUT", "The host did not respond in time"],
];

const urlCode = `// Read the base URL from a script parameter, set per account
const script = runtime.getCurrentScript();
const baseUrl = script.getParameter({ name: 'custscript_api_base_url' });

const url = baseUrl.replace(/\\/+$/, '') + '/orders';
log.debug('Calling', url);

const response = https.get({ url, headers });`;

const faqs = [
  {
    question: "What does SSS_INVALID_HOST_CERT mean?",
    answer:
      "“An untrusted, unsupported, or invalid certificate was found for this host.” Oracle explains that NetSuite and the server could not agree on the level of security needed, so the connection could not be used.",
  },
  {
    question: "Can a typo in the URL cause SSS_INVALID_HOST_CERT?",
    answer:
      "Yes. Oracle's https.get and https.post pages say you may also get this error if the domain name in options.url is spelled wrong or does not use valid syntax. Check the URL before you look at the certificate.",
  },
  {
    question: "The URL works in my browser. Why does NetSuite reject it?",
    answer:
      "A browser can accept things NetSuite does not, or show a warning you clicked past. Ask the API owner to check that the certificate is valid, not expired, issued for that exact host name and installed with its full chain.",
  },
  {
    question: "Can I turn off certificate checks in SuiteScript?",
    answer:
      "The N/https pages do not describe an option for that, and you should not want one: the check protects the data you send. The fix is a valid certificate on the server.",
  },
  {
    question: "What is SSS_UNKNOWN_HOST?",
    answer:
      "“The host you requested {1} is unknown or cannot be found.” NetSuite could not find the server at all. Check the spelling of the host name and whether it exists in public DNS.",
  },
];

export default function SssInvalidHostCertPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="NetSuite will not connect to an API?"
      ctaText="Send us the error and the URL you call. We check the URL, the certificate and the script, and tell you what the API owner needs to fix."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integrations",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_HOST_CERT</code> means NetSuite would not trust the secure connection to the server your script calls. Check the URL first: Oracle says a misspelled or invalid domain name can cause this error. If the URL is right, the server&apos;s certificate or security settings need fixing by whoever runs that server.
      </p>

      <Diagram
        name="sss-invalid-host-cert-fixes"
        alt="SSS_INVALID_HOST_CERT: where to look. The domain is misspelled: fix the URL in the script or parameter. The host name breaks the rules: letters, digits, hyphens, 63 characters or fewer. The certificate is expired or self-signed: ask the API owner to install a valid certificate. The server's security settings are old: ask them to support current TLS settings. The host cannot be found at all: see SSS_UNKNOWN_HOST, check DNS and spelling."
        caption="Check the URL before the certificate. Based on Oracle's N/https error tables."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1101 }}
      />

      <H2>What Oracle says about this error</H2>
      <p>
        The error tables on Oracle&apos;s <a href={HTTPS_GET} className={linkClass}>https.get</a> and <a href={HTTPS_POST} className={linkClass}>https.post</a> pages list <code>SSS_INVALID_HOST_CERT</code> with the message &quot;An untrusted, unsupported, or invalid certificate was found for this host.&quot; Oracle gives two reasons:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>NetSuite and the server could not agree on the level of security needed, so the connection could not be used.</li>
        <li>The domain name in <code>options.url</code> is spelled wrong or does not use valid syntax.</li>
      </ul>

      <H2>Check 1: the domain name</H2>
      <p>
        Oracle lists the rules a domain name must meet. Check each part of the host name in your URL against them:
      </p>
      <DataTable
        label="Domain name rules for NetSuite outbound HTTPS calls, according to Oracle"
        headers={["Rule", "Requirement"]}
        rows={rulesTable}
      />
      <p>
        Also look for hidden problems: a space or line break copied into a script parameter, or a sandbox URL used in production. Logging the exact URL before the call shows these:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that reads the API URL from a script parameter and logs it before the call">
        <code>{urlCode}</code>
      </pre>

      <H2>Check 2: the certificate</H2>
      <p>
        If the URL is correct, the problem is on the server. Ask the people who run the API to check that its certificate:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>has not expired;</li>
        <li>is issued for the exact host name you call, including any subdomain;</li>
        <li>comes from a public certificate authority, not self-signed;</li>
        <li>is installed with its full certificate chain.</li>
      </ul>
      <p>
        A test API or a server inside a company network often fails here, because it uses a certificate that only internal machines trust.
      </p>

      <H2>Check 3: the server&apos;s security settings</H2>
      <p>
        Oracle&apos;s first reason, that the two sides could not agree on a level of security, points to old or unusual settings on the server. If the certificate is fine, ask the API owner whether the server supports current TLS versions and settings. That change is on their side, not in your script.
      </p>

      <H2>Related connection errors</H2>
      <DataTable
        label="NetSuite errors for outbound HTTPS calls"
        headers={["Error", "What it means"]}
        rows={relatedTable}
      />
      <p>
        The messages come from Oracle&apos;s <a href={ERRORS} className={linkClass}>SuiteScript error list</a> and the N/https error tables. For timeouts, see <Link href="/blogs/netsuite-sss-connection-time-out" className={linkClass}>SSS_CONNECTION_TIME_OUT</Link>.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-sss-connection-time-out" className={linkClass}>SSS_CONNECTION_TIME_OUT</Link>: the server did not respond in time.</li>
        <li><Link href="/blogs/netsuite-oauth-2-invalid-grant" className={linkClass}>OAuth 2.0 invalid_grant</Link>: the connection works, but the token is refused.</li>
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: the URL or body was not passed at all.</li>
      </ul>
    </ArticleLayout>
  );
}
