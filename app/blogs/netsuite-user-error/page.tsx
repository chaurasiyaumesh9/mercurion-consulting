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

const post = getBlogPost("netsuite-user-error");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const REST_ERRORS = `${ORACLE}/section_156570709583.html`;
const RETURN_USER_ERROR = `${ORACLE}/section_N2745741.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const examples = [
  ["Please enter value(s) for: Company Name, Subsidiary", "Required fields are empty"],
  ["Either internalId or externalId is required.", "A reference was sent without an ID"],
  ["Missing Item Weight or Weight Unit.", "Shipping needs the item's weight"],
  ["Gift Certificate From, Recipient Name, and Recipient Email are required.", "A gift certificate line is incomplete"],
  ["{1}", "The real message is filled in at run time, often from a script or workflow"],
];

const sources = [
  ["REST web services", "status 400 with o:errorCode USER_ERROR", "o:errorDetails: detail, o:errorPath and o:urlPath point to the problem"],
  ["REST web services", "status 429 with o:errorCode USER_ERROR", "Concurrency governance: the request was rejected because too many ran at once"],
  ["SOAP web services", "statusDetail code USER_ERROR", "The message text in the same statusDetail"],
  ["Scripts, imports and integrations", "USER_ERROR with a message", "The message, then any user event script or workflow on the record"],
];

const restCode = `{
  "type": "https://www.w3.org/Protocols/rfc2616/rfc2616-sec10.html",
  "title": "Bad Request",
  "status": 429,
  "o:errorDetails": [
    {
      "detail": "Concurrent request limit exceeded. Request blocked.",
      "o:errorCode": "USER_ERROR"
    }
  ]
}`;

const faqs = [
  {
    question: "What does USER_ERROR mean in NetSuite?",
    answer:
      "It is a general error category, not one specific problem. Oracle's error list has many different messages under USER_ERROR, from “Please enter value(s) for” to missing item weights. The message that comes with the code tells you what went wrong.",
  },
  {
    question: "Why does REST web services return USER_ERROR with status 429?",
    answer:
      "Oracle's REST error handling page shows this for requests rejected by concurrency governance, with the detail “Concurrent request limit exceeded. Request blocked.” Oracle says to retry the request, and to build retry logic into the integration.",
  },
  {
    question: "Where is the detail in a REST USER_ERROR?",
    answer:
      "In o:errorDetails. Oracle's page lists detail, the readable description, and optional fields such as o:errorPath, which points to the place in the request body where the error occurred, and o:urlPath for the URL.",
  },
  {
    question: "Can a workflow cause this kind of error?",
    answer:
      "A workflow's Return User Error action shows a message your team wrote and stops the user saving the record. If the message reads like a business rule, such as “Approval is required”, look at the workflows and scripts on that record type before you look at the data.",
  },
  {
    question: "The message only says {1}. What now?",
    answer:
      "Oracle's list includes a USER_ERROR whose message is just {1}, filled in at run time. If you see nothing useful, check the execution logs of user event scripts on the record and the workflow history, and log the full error object, including its stack, where you catch it.",
  },
];

export default function UserErrorPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="A USER_ERROR you cannot trace?"
      ctaText="Send us the full error and where it happens. We find which script, workflow or field is behind it, and fix the cause."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">USER_ERROR</code> is a general NetSuite error code. The real cause is in the message that comes with it. In REST web services, read <code>o:errorDetails</code>: a status 429 means the concurrency limit, so wait and retry. In SOAP, scripts and imports, read the message text, then check any scripts and workflows on the record.
      </p>

      <Diagram
        name="user-error-fixes"
        alt="USER_ERROR in NetSuite: read the message, not the code. From REST web services, status 429: concurrency limit, wait and retry. From REST, status 400: read o:errorDetails, it names the field or path. From SOAP or a script: the message after the code is the real error. A message your team wrote: a workflow Return User Error action or a script check. The message is only {1}: find the script or workflow on the record and log more."
        caption="Where the error came from decides where to look. Based on Oracle's error lists and REST error handling page."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1132 }}
      />

      <H2>What Oracle says about USER_ERROR</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has many messages under the same USER_ERROR code. A few of them:
      </p>
      <DataTable
        label="Examples of USER_ERROR messages from Oracle's error status codes list"
        headers={["Message", "What it means"]}
        rows={examples}
        cardsOnPhone
      />
      <p>
        Oracle&apos;s <a href={REST_ERRORS} className={linkClass}>Error Handling in REST Web Services</a> page says 4xx status codes are used for failures due to user error, so USER_ERROR is common in REST responses too.
      </p>

      <H2>Where it comes from and where to look</H2>
      <DataTable
        label="Where USER_ERROR comes from and what to read"
        headers={["Source", "What you see", "Where the detail is"]}
        rows={sources}
        cardsOnPhone
      />

      <H2>USER_ERROR with status 429 in REST</H2>
      <p>
        This is the one USER_ERROR that is not about your data. Oracle shows this response for requests rejected by concurrency governance:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="REST web services response with status 429 and USER_ERROR for the concurrency limit">
        <code>{restCode}</code>
      </pre>
      <p>
        Oracle says to retry the request. Wait before each retry, and lower the number of requests the integration sends at once. Our guide to <Link href="/blogs/netsuite-sss-request-limit-exceeded" className={linkClass}>NetSuite concurrency limits</Link> covers how the limit works.
      </p>

      <H2>USER_ERROR from a script or workflow</H2>
      <p>
        If the message reads like a business rule, someone in your account wrote it. A workflow&apos;s <a href={RETURN_USER_ERROR} className={linkClass}>Return User Error action</a> shows a custom message and stops the save, and user event scripts can throw their own errors in beforeSubmit. Open the record type&apos;s scripts and workflows (Customization &gt; Scripting &gt; Scripted Records) and search their code or conditions for the message text.
      </p>

      <H2>USER_ERROR from SOAP, imports and integrations</H2>
      <p>
        The message after the code is the real error. Many map to errors we cover in their own guides: <Link href="/blogs/netsuite-please-enter-values-for" className={linkClass}>Please enter value(s) for</Link>, <Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link> and <Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE</Link>. Celigo and other tools pass the same text through; see <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>common Celigo NetSuite errors</Link>.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-trans-unbalncd" className={linkClass}>TRANS_UNBALNCD</Link>: the transaction is not in balance, such as from rounding.</li>
        <li><Link href="/blogs/netsuite-unexpected-error" className={linkClass}>UNEXPECTED_ERROR</Link>: NetSuite&apos;s catch-all for system errors.</li>
        <li><Link href="/blogs/netsuite-please-enter-values-for" className={linkClass}>Please enter value(s) for</Link>: required fields are empty.</li>
        <li><Link href="/blogs/netsuite-sss-request-limit-exceeded" className={linkClass}>SSS_REQUEST_LIMIT_EXCEEDED</Link>: too many requests at once.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
