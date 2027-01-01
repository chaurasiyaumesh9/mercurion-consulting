import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-wrong-parameter-type");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const GET_PARAMETER = `${ORACLE}/section_4296661592.html`;
const ERROR_CREATE = `${ORACLE}/section_4243803203.html`;
const RESPONSE_WRITE = `${ORACLE}/section_4567651956.html`;
const DIALOG_CREATE = `${ORACLE}/section_4497804898.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const writeCode = `// Fails: WRONG_PARAMETER_TYPE, output is an object
context.response.write({ output: { ok: true, id: 42 } });

// Works: send a string
context.response.setHeader({ name: 'Content-Type', value: 'application/json' });
context.response.write({ output: JSON.stringify({ ok: true, id: 42 }) });`;

const paramCode = `// Fails if PARAM is undefined or an object
const PARAM = { name: 'custscript_threshold' };
runtime.getCurrentScript().getParameter({ name: PARAM });

// Works: the parameter's script ID as a string
const threshold = runtime.getCurrentScript()
  .getParameter({ name: 'custscript_threshold' });`;

const errorCode = `// Fails: message is an object
throw error.create({ name: 'ORDER_CHECK', message: { id: 42 } });

// Works: name and message are strings
throw error.create({
  name: 'ORDER_CHECK',
  message: 'Order 42 has no shipping address',
  notifyOff: true
});`;

const faqs = [
  {
    question: "What does WRONG_PARAMETER_TYPE mean in NetSuite?",
    answer:
      "A SuiteScript call got a parameter of the wrong type, such as an object where a string is expected. Oracle's message on dialog.create reads 'Wrong parameter type: {1} is expected as {2}.'",
  },
  {
    question: "Why does response.write throw WRONG_PARAMETER_TYPE?",
    answer:
      "Oracle says options.output must be a string. Convert objects with JSON.stringify before you write them.",
  },
  {
    question: "Why does getParameter throw WRONG_PARAMETER_TYPE?",
    answer:
      "Oracle says the options.name value must be a string: the script ID of the parameter, such as custscript_threshold.",
  },
  {
    question: "What is the difference between WRONG_PARAMETER_TYPE and SSS_INVALID_TYPE_ARG?",
    answer:
      "Both mean a value had the wrong type. Oracle lists different codes on different API pages, so the code you see depends on which call failed. The fix is the same: check the type Oracle's page expects.",
  },
];

export default function WrongParameterTypePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Still getting WRONG_PARAMETER_TYPE?"
      ctaText="Send us the error and the script. We find the call that fails and fix the value it is given."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">WRONG_PARAMETER_TYPE</code> means a SuiteScript call got a value of the wrong type. The common cases are a Suitelet writing an object with <code>response.write</code> instead of a string, <code>getParameter</code> with a name that is not a string, and <code>error.create</code> with a non-string name or message.
      </p>

      <H2>What Oracle says</H2>
      <p>
        There is no single page for this code. Oracle lists it in the error table of each API that checks its parameters, for example:
      </p>
      <ul>
        <li><a href={RESPONSE_WRITE} className={linkClass}>ServerResponse.write</a>: &quot;The value input for options.output is not a string.&quot;</li>
        <li><a href={GET_PARAMETER} className={linkClass}>Script.getParameter</a>: &quot;The value for the options.name parameter is not a string.&quot;</li>
        <li><a href={ERROR_CREATE} className={linkClass}>error.create</a>: one of the parameters is not the correct type, for example options.message must be a string.</li>
        <li><a href={DIALOG_CREATE} className={linkClass}>dialog.create</a>: &quot;Wrong parameter type: {"{1}"} is expected as {"{2}"}&quot;, when options.buttons is not an array.</li>
      </ul>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-wrong-parameter-type-fix"
        alt="WRONG_PARAMETER_TYPE: what to check. If runtime getParameter fails, pass the parameter ID as a string. If error.create fails, name and message must be strings. If a Suitelet response.write fails, write a string: JSON.stringify objects. If dialog.create fails, buttons must be an array. If another call names a parameter, check its type on Oracle's page."
        caption="What to check for WRONG_PARAMETER_TYPE. Based on Oracle's SuiteScript API pages."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 989 }}
      />

      <H2>Case 1: a Suitelet response</H2>
      <pre className={codeClass} tabIndex={0} aria-label="response.write with a string">
        <code>{writeCode}</code>
      </pre>

      <H2>Case 2: script parameters</H2>
      <pre className={codeClass} tabIndex={0} aria-label="getParameter with a string name">
        <code>{paramCode}</code>
      </pre>
      <p>Store parameter IDs as plain strings in one place at the top of the script, so a refactor cannot turn one into an object or undefined.</p>

      <H2>Case 3: custom errors</H2>
      <pre className={codeClass} tabIndex={0} aria-label="error.create with string values">
        <code>{errorCode}</code>
      </pre>
      <p>
        Oracle notes that <code>error.create</code> creates the error but does not throw it, so add <code>throw</code> yourself. When the message comes from a caught error, use <code>e.message</code>, not the error object.
      </p>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-invalid-type-arg" className={linkClass}>SSS_INVALID_TYPE_ARG</Link>: the same kind of problem on other APIs, such as file.create and runSuiteQL.</li>
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: the parameter was not passed at all.</li>
        <li><Link href="/blogs/netsuite-sss-author-must-be-employee" className={linkClass}>SSS_AUTHOR_MUST_BE_EMPLOYEE</Link>: the email sender is not an employee.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
