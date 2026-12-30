import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-sss-stack-frame-depth-exceeded");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const SET_VALUE = `${ORACLE}/section_4637577499.html`;
const FIELD_CHANGED = `${ORACLE}/section_4410692508.html`;
const UE_EXECUTION = `${ORACLE}/section_1512409310.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const loopCode = `// Client script: each setValue fires fieldChanged again
function fieldChanged(context) {
  const rec = context.currentRecord;
  if (context.fieldId === 'custbody_discount') {
    rec.setValue({ fieldId: 'custbody_net', value: calcNet(rec) });
  }
  if (context.fieldId === 'custbody_net') {
    rec.setValue({ fieldId: 'custbody_discount', value: calcDiscount(rec) });
  }
}`;

const fixedCode = `// Fixed: the script's own changes do not fire fieldChanged
rec.setValue({
  fieldId: 'custbody_net',
  value: calcNet(rec),
  ignoreFieldChange: true
});`;

const treeCode = `// Recursion over a deep hierarchy: can run out of stack
function collect(id) {
  return [id, ...getChildren(id).flatMap(collect)];
}

// Same result with a loop and a list: no deep call stack
function collectAll(rootId) {
  const result = [];
  const todo = [rootId];
  while (todo.length) {
    const id = todo.pop();
    result.push(id);
    todo.push(...getChildren(id));
  }
  return result;
}`;

const faqs = [
  {
    question: "What does SSS_STACK_FRAME_DEPTH_EXCEEDED mean?",
    answer:
      "The script called functions inside functions until it hit the call stack limit. Oracle's description says you need to simplify the code or check it for recursive call loops.",
  },
  {
    question: "Can a client script cause SSS_STACK_FRAME_DEPTH_EXCEEDED?",
    answer:
      "Yes. A common case is fieldChanged setting a field, which fires fieldChanged again, and so on. Pass ignoreFieldChange: true to setValue for changes the script makes itself.",
  },
  {
    question: "Can a user event script trigger itself and cause this error?",
    answer:
      "Not through another user event. Oracle documents that user event scripts are not run by actions taken in another user event script, so the loop is usually inside one script's own functions.",
  },
  {
    question: "Is SSS_STACK_FRAME_DEPTH_EXCEEDED the same as SSS_INSTRUCTION_COUNT_EXCEEDED?",
    answer:
      "No. The stack frame error is about how deep function calls go. The instruction count error is about how much work the script does in total, usually a long or endless loop.",
  },
];

export default function StackFrameDepthExceededPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Can't find the loop?"
      ctaText="Send us the error and the script. We find the recursion and fix it without changing what the script does."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_STACK_FRAME_DEPTH_EXCEEDED</code> means a script called functions inside functions until it ran out of call stack, almost always because of recursion that never stops. Look for a function that calls itself with no exit, two functions that call each other, or a client script whose <code>fieldChanged</code> keeps firing itself. Add an exit condition, use <code>ignoreFieldChange: true</code>, or replace deep recursion with a loop.
      </p>

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> describes it as: &quot;Script Stack Frame Depth Exceeded. It means that somewhere in your code, you are calling a function which in turn calls another function and so forth, until you hit the call stack limit. You need to simplify your code or check it for recursive call loops.&quot;
      </p>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-sss-stack-frame-depth-exceeded-fix"
        alt="SSS_STACK_FRAME_DEPTH_EXCEEDED: what to check. If a function calls itself with no exit condition, add a base case or rewrite it as a loop. If fieldChanged sets a field that fires fieldChanged, set it with ignoreFieldChange true. If two functions call each other, break the cycle with a guard or a flag. If recursion walks a deep tree of records, use a loop with a list of items to process. If you cannot find the loop, log the function name at the start of each call."
        caption="What to check for SSS_STACK_FRAME_DEPTH_EXCEEDED. Based on Oracle's error code list and client script pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1154 }}
      />

      <H2>Cause 1: fieldChanged that fires itself</H2>
      <p>
        In a client script, setting a field with <code>setValue</code> fires the <a href={FIELD_CHANGED} className={linkClass}>fieldChanged</a> entry point for that field. If two fields update each other, each change triggers the other without end:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Two fields that update each other">
        <code>{loopCode}</code>
      </pre>
      <p>
        <a href={SET_VALUE} className={linkClass}>CurrentRecord.setValue</a> has an <code>ignoreFieldChange</code> option, false by default. Set it to true for changes the script makes itself:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="setValue with ignoreFieldChange">
        <code>{fixedCode}</code>
      </pre>
      <p>The same option exists on <code>setCurrentSublistValue</code> for sublist fields.</p>

      <H2>Cause 2: recursion with no exit</H2>
      <p>
        A function that calls itself needs a case where it stops. Check that the exit condition can actually be reached with real data, for example when a value is empty or a record points back to itself.
      </p>

      <H2>Cause 3: recursion over deep data</H2>
      <p>
        Walking a deep hierarchy, such as parent and child records, nested categories or a bill of materials, can hit the limit even when the code is correct. A loop with a list of items to process does the same job without building a deep call stack:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Recursion compared with a loop">
        <code>{treeCode}</code>
      </pre>

      <H2>What is usually not the cause</H2>
      <p>
        A user event script that saves another record does not start an endless chain of user events. Oracle&apos;s <a href={UE_EXECUTION} className={linkClass}>How User Event Scripts are Executed</a> page explains that user event scripts are not run by actions taken in another user event script. So in a user event, look for the loop inside the script&apos;s own functions or shared modules.
      </p>

      <H2>How to find the loop</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Note the script and entry point named in the error, or in the script execution log.</li>
        <li>Add a <code>log.debug</code> (or <code>console.log</code> in a client script) with the function name at the start of each suspect function.</li>
        <li>Run it again in a sandbox. The name that repeats hundreds of times is the loop.</li>
      </ol>

      <H2>Related SuiteScript errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-request-loop-detected" className={linkClass}>SSS_REQUEST_LOOP_DETECTED</Link>: scripts calling each other in a loop over HTTPS.</li>
        <li><Link href="/blogs/netsuite-sss-instruction-count-exceeded" className={linkClass}>SSS_INSTRUCTION_COUNT_EXCEEDED</Link>: the script did too much work in one run.</li>
        <li><Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>: the script ran too long.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
