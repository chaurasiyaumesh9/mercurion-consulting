import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-missing-reqd-fld");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const FIELDS = `${ORACLE}/section_N3436475.html`;
const FIELD_ERRORS = `${ORACLE}/section_N3439078.html`;
const ACCOUNT_CONFIG = `${ORACLE}/section_N3421585.html`;
const PREFERENCES = `${ORACLE}/section_4170181850.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const headerCode = `<!-- Simplified: request-level preference in the SOAP header -->
<preferences>
  <disableMandatoryCustomFieldValidation>true</disableMandatoryCustomFieldValidation>
</preferences>`;

const faqs = [
  {
    question: "What does MISSING_REQD_FLD mean in NetSuite?",
    answer:
      "A SOAP web services request left a mandatory field empty. Oracle's message is 'Missing required value for mandatory field', followed by the field.",
  },
  {
    question: "Why is a field required in SOAP but not on my screen?",
    answer:
      "The request may use a different form. Oracle says a field set as mandatory on a custom form is also required in SOAP when that form is used.",
  },
  {
    question: "Did the other records in my addList fail too?",
    answer:
      "No. Oracle says records without errors are processed, and only the records with errors are not.",
  },
  {
    question: "What is the difference between MISSING_REQD_FLD and FIELD_REQD?",
    answer:
      "Both are in Oracle's list of SOAP error codes. FIELD_REQD is the general 'Mandatory Field Missing' code, and MISSING_REQD_FLD names the field that is missing.",
  },
];

export default function MissingReqdFldPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Integration still failing on required fields?"
      ctaText="Send us the error and the request. We find which form or setting makes the field required and fix the integration."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">MISSING_REQD_FLD</code> is a SOAP web services error: an add or update request did not send a value for a field NetSuite requires. The message names the field. Send a value for it, or check why it is required: the record itself, the custom form the request uses, or a mandatory custom field.
      </p>

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>SOAP error code list</a> gives the message &quot;Missing required value for mandatory field: {"{1}"}&quot;. Oracle also says SOAP follows the same rules as the screen: <a href={FIELDS} className={linkClass}>required fields must be set</a>, and a standard field set as mandatory on a custom form is also required in SOAP.
      </p>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-missing-reqd-fld-fix"
        alt="MISSING_REQD_FLD: what to check. If the field is required on the record, send a value for the field in the message. If it is mandatory only on a custom form, use another form or send the value. If it is a mandatory custom field, send it or review disableMandatoryCustomFieldValidation. If only some records in an addList failed, fix those records; the others were saved. If the message names the Company record, set State, Zip or Postal Code and Country."
        caption="What to check for MISSING_REQD_FLD. Based on Oracle's SOAP web services pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1146 }}
      />

      <H2>Cause 1: the form makes the field required</H2>
      <p>
        A field can be optional on the standard form and mandatory on the custom form that the request uses. Check which form the request sends, and compare its required fields. Oracle also notes that turning features on or off can add required fields, so a request that worked last month can start failing after a setup change.
      </p>

      <H2>Cause 2: a mandatory custom field</H2>
      <p>
        Oracle offers the <a href={PREFERENCES} className={linkClass}>disableMandatoryCustomFieldValidation</a> preference. Set to true, it makes mandatory custom fields optional in SOAP requests. It can be set per request or company-wide:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="SOAP header preference">
        <code>{headerCode}</code>
      </pre>
      <p>
        Use it with care: the field is mandatory for a reason, and records saved without it can break reports or scripts later. Sending the value is usually the better fix.
      </p>

      <H2>Cause 3: only part of a batch failed</H2>
      <p>
        With <code>addList</code> or <code>updateList</code>, Oracle says <a href={FIELD_ERRORS} className={linkClass}>records without errors are processed</a> and only the records with errors are not. Oracle&apos;s <a href={ACCOUNT_CONFIG} className={linkClass}>account configuration page</a> adds that requirements can change in the middle of a request, so part of a batch can fail even after the first records passed. Read the status of each record in the response, and retry only the failed ones.
      </p>

      <H2>The Company record message</H2>
      <p>
        Oracle&apos;s error list has a second message for this code: the Company record does not have all required fields set. The fix it gives is to set the State, Zip/Postal Code and Country fields, then try again.
      </p>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-cant-create-ship-label" className={linkClass}>CANT_CREATE_SHIP_LABEL</Link>: a shipping label is missing an address field or weight.</li>
        <li><Link href="/blogs/netsuite-please-enter-values-for" className={linkClass}>Please enter value(s) for</Link>: the same problem in scripts, CSV imports and other integrations.</li>
        <li><Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE</Link>: a value was sent, but NetSuite would not accept it.</li>
        <li><Link href="/blogs/netsuite-ws-concur-session-disallwd" className={linkClass}>WS_CONCUR_SESSION_DISALLWD</Link>: a SOAP request was rejected because the same login was busy.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
