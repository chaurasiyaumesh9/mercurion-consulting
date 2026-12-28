import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-sss-invalid-type-arg");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const FILE_CREATE = `${ORACLE}/section_4223861820.html`;
const RUN_SUITEQL = `${ORACLE}/section_157960542026.html`;
const RESTLET_RESPONSE = `${ORACLE}/section_0618021129.html`;
const NUMBER_FORMATTER = `${ORACLE}/section_1558023913.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const fileCode = `// Fails: a plain string that is not a file.Type value
file.create({ name: 'orders.json', fileType: 'json', contents: data });

// Works: use the file.Type enum
file.create({ name: 'orders.json', fileType: file.Type.JSON, contents: data });`;

const queryCode = `// Fails: a Date object in params
query.runSuiteQL({
  query: 'SELECT id FROM transaction WHERE trandate >= ?',
  params: [new Date(2027, 0, 1)]
});

// Works: send the date as a string and convert it in SuiteQL
query.runSuiteQL({
  query: "SELECT id FROM transaction WHERE trandate >= TO_DATE(?, 'YYYY-MM-DD')",
  params: ['2027-01-01']
});`;

const logCode = `log.debug('fileType', { value: fileType, type: typeof fileType });`;

const faqs = [
  {
    question: "What does SSS_INVALID_TYPE_ARG mean in NetSuite?",
    answer:
      "A SuiteScript call got a parameter of the wrong type. Oracle's message is 'You have entered an invalid type argument', followed by the value that was not accepted.",
  },
  {
    question: "Which SuiteScript calls throw SSS_INVALID_TYPE_ARG?",
    answer:
      "Oracle lists it on several pages, including file.create when the file type is not valid, query.runSuiteQL when params hold an unsupported type, and restlet.createResponse when a parameter has the wrong type.",
  },
  {
    question: "How do I fix it in file.create?",
    answer:
      "Set fileType with the file.Type enum, for example file.Type.CSV or file.Type.JSON, instead of a string you type yourself.",
  },
  {
    question: "How do I pass a date to runSuiteQL?",
    answer:
      "Oracle lists strings and numbers as supported params, so send the date as a string and convert it in the query, for example with TO_DATE.",
  },
];

export default function InvalidTypeArgPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Still getting SSS_INVALID_TYPE_ARG?"
      ctaText="Send us the error and the script. We find the call that fails and fix the value it is given."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_TYPE_ARG</code> means a SuiteScript call got a value of the wrong type. The text after the colon shows that value. The most common cases are <code>file.create</code> with a file type that is not from the <code>file.Type</code> enum, and <code>query.runSuiteQL</code> with params that are not strings or numbers.
      </p>

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> gives the message &quot;You have entered an invalid type argument: {"{1}"}&quot;. There is no single page for the code. Instead, each API page lists it in its errors table, for example <a href={FILE_CREATE} className={linkClass}>file.create</a> (&quot;the argument for File.fileType is invalid&quot;), <a href={RUN_SUITEQL} className={linkClass}>query.runSuiteQL</a> (unsupported types in <code>options.params</code>), <a href={RESTLET_RESPONSE} className={linkClass}>restlet.createResponse</a> and <a href={NUMBER_FORMATTER} className={linkClass}>format.getNumberFormatter</a>.
      </p>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-sss-invalid-type-arg-fix"
        alt="SSS_INVALID_TYPE_ARG: what to check. If file.create fails, set fileType from the file.Type enum. If query.runSuiteQL fails, pass params as strings or numbers only. If restlet.createResponse fails, check each parameter type on Oracle's page. If the value comes from a variable, log it and its typeof before the call. If you are not sure which call fails, read the value after the colon in the message."
        caption="What to check for SSS_INVALID_TYPE_ARG. Based on Oracle's SuiteScript API pages."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1034 }}
      />

      <H2>Cause 1: file.create with a made-up file type</H2>
      <pre className={codeClass} tabIndex={0} aria-label="file.create with the file.Type enum">
        <code>{fileCode}</code>
      </pre>
      <p>
        Oracle says <code>fileType</code> is required, cannot be changed after the file is created, and should be set with the <code>file.Type</code> enum. If you are unsure which value fits a file, check the list on that page before you pick one.
      </p>

      <H2>Cause 2: runSuiteQL params that are not strings or numbers</H2>
      <p>
        Objects, arrays and <code>Date</code> values are not in Oracle&apos;s list of supported param types. Convert them first:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="runSuiteQL with a date param">
        <code>{queryCode}</code>
      </pre>

      <H2>Cause 3: a value that changes type on the way</H2>
      <p>
        When the value comes from a script parameter, a field or a request body, it can arrive as an empty string, <code>null</code> or an object in some records only. Log the value and its type right before the call:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Logging a value and its type">
        <code>{logCode}</code>
      </pre>
      <p>A missing value usually gives a different error, <Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>, so a wrong type is the thing to look for here.</p>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: a required argument was not passed at all.</li>
        <li><Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE</Link>: a record field got a value it does not accept.</li>
        <li><Link href="/blogs/netsuite-invalid-rcrd-type" className={linkClass}>INVALID_RCRD_TYPE</Link>: NetSuite did not accept the record type.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
