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

const post = getBlogPost("netsuite-sss-instruction-count-exceeded");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const STATEMENT_LIMITS = `${ORACLE}/article_1118114507.html`;
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const MAP_REDUCE = `${ORACLE}/section_4480364878.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const versionTable = [
  ["SuiteScript 1.0, 2.0 and 2.x", "SSS_INSTRUCTION_COUNT_EXCEEDED", "Low-level instructions run by the script engine"],
  ["SuiteScript 2.1", "SSS_STATEMENT_COUNT_EXCEEDED", "JavaScript statements run"],
];

const mapReduceTable = [
  ["getInputData", "1 billion instructions", "Same as scheduled scripts"],
  ["map (each call)", "100 million instructions", "Same as user event scripts"],
  ["reduce (each call)", "100 million instructions", "Same as user event scripts"],
  ["summarize", "1 billion instructions", "Same as scheduled scripts"],
];

const relatedTable = [
  ["SSS_INSTRUCTION_COUNT_EXCEEDED", "Script Execution Instruction Count Exceeded.", "Too much work in plain JavaScript"],
  ["SSS_STACK_FRAME_DEPTH_EXCEEDED", "Script Stack Frame Depth Exceeded.", "Functions calling each other too deep, often recursion"],
  ["SSS_MEMORY_USAGE_EXCEEDED", "Script Out Of Memory.", "Too much data held at once"],
  ["SSS_USAGE_LIMIT_EXCEEDED", "Script Execution Usage Limit Exceeded", "Too many NetSuite API calls (units)"],
  ["SSS_TIME_LIMIT_EXCEEDED", "Script Execution Time Exceeded.", "The script ran too long"],
];

const slowCode = `// Slow: for each line, scan every price row
lines.forEach((line) => {
  const price = prices.find((p) => p.itemId === line.itemId);
  // ...
});`;

const fastCode = `// Faster: build the lookup once, then read from it
const priceByItem = {};
prices.forEach((p) => { priceByItem[p.itemId] = p; });

lines.forEach((line) => {
  const price = priceByItem[line.itemId];
  // ...
});`;

const loopCode = `// Risky: stops only if the condition is ever met
let page = 0;
while (hasMore) {
  // if hasMore is never set to false, this never ends
  page++;
}

// Safer: add a hard stop you can see in the logs
const MAX_PAGES = 500;
while (hasMore && page < MAX_PAGES) {
  page++;
}`;

const faqs = [
  {
    question: "What does SSS_INSTRUCTION_COUNT_EXCEEDED mean in NetSuite?",
    answer:
      "The script ran more low-level instructions than NetSuite allows in one execution, so NetSuite stopped it. Oracle's message is Script Execution Instruction Count Exceeded. It applies to SuiteScript 1.0, 2.0 and 2.x scripts.",
  },
  {
    question: "What is SSS_STATEMENT_COUNT_EXCEEDED?",
    answer:
      "It is the SuiteScript 2.1 version of the same limit. Instead of low-level instructions, NetSuite counts JavaScript statements. The causes and fixes are the same.",
  },
  {
    question: "What usually causes SSS_INSTRUCTION_COUNT_EXCEEDED?",
    answer:
      "Oracle points to loops first: check every loop for a terminating condition that can actually be met. Other common causes are a loop inside a loop over large arrays, and one execution trying to handle too much data.",
  },
  {
    question: "Is this the same as SSS_USAGE_LIMIT_EXCEEDED?",
    answer:
      "No. The usage limit counts governance units spent on NetSuite API calls such as searches and record saves. The instruction count limit counts plain JavaScript work, so a script can hit it without calling NetSuite APIs much at all.",
  },
  {
    question: "What are the instruction limits in a map/reduce script?",
    answer:
      "Oracle's map/reduce governance lists 1 billion instructions for getInputData and summarize, and 100 million for each map and reduce call. Each call should do a small piece of work.",
  },
];

export default function InstructionCountPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script stopped by the instruction limit?"
      ctaText="Send us the error and the script. We find the loop or the heavy step and rewrite it, or move the work to map/reduce."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INSTRUCTION_COUNT_EXCEEDED</code> means your script did too much JavaScript work in one execution and NetSuite stopped it. Check every loop for an end condition that can really be met, replace loops inside loops with a lookup object, and move large jobs to map/reduce. In SuiteScript 2.1 the same problem shows as <code className="[overflow-wrap:anywhere]">SSS_STATEMENT_COUNT_EXCEEDED</code>.
      </p>

      <H2>What the error means</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> gives the message <em>Script Execution Instruction Count Exceeded.</em> NetSuite limits how much work a script can do so that it cannot run forever or use too many resources. When the limit is reached, NetSuite throws the error and stops the script.
      </p>
      <p>
        This limit is about plain JavaScript work: loops, sorting, string building, parsing. It is separate from governance units, which count NetSuite API calls. That is why a script can fail here even when it calls very few NetSuite APIs.
      </p>

      <H2>SSS_INSTRUCTION_COUNT_EXCEEDED vs SSS_STATEMENT_COUNT_EXCEEDED</H2>
      <p>
        According to Oracle&apos;s page on <a href={STATEMENT_LIMITS} className={linkClass}>statement and instruction limits</a>, the error name depends on the script version:
      </p>
      <DataTable
        label="Which error each SuiteScript version throws"
        headers={["Script version", "Error", "What NetSuite counts"]}
        rows={versionTable}
        cardsOnPhone
      />
      <p>
        Oracle notes that one line of your code can be many instructions inside the engine. Its example is <code>Array.sort</code>: one call in your code, many instructions underneath. So a short-looking script can still hit the limit if it sorts or searches large arrays.
      </p>
      <p>
        The same Oracle page asks you to move scripts to SuiteScript 2.1 by the 2028.2 release. If you do that, expect this error to show up under its 2.1 name. See <Link href="/blogs/suitescript-2-0-vs-2-1" className={linkClass}>SuiteScript 2.0 vs 2.1</Link> for what else changes.
      </p>

      <H2>How to fix it</H2>
      <Diagram
        name="sss-instruction-count-fixes"
        alt="SSS_INSTRUCTION_COUNT_EXCEEDED: what to check. If a loop never meets its end condition, check every while and for loop; Oracle says each needs a condition that can be met. If a loop runs inside another loop over big lists, build a lookup object once, then read from it inside the loop. If one execution handles too much data, process in chunks, or move the work to map/reduce. If a function keeps calling itself, look for recursion with no exit; that can also raise SSS_STACK_FRAME_DEPTH_EXCEEDED. If the script is on SuiteScript 2.1, the same problem shows as SSS_STATEMENT_COUNT_EXCEEDED, and the fixes are the same."
        caption="Start with the loops. Based on Oracle's statement and instruction limits."
        desktop={{ width: 800, height: 734 }}
        mobile={{ width: 360, height: 1289 }}
      />

      <H2>1. Check every loop for an end it can reach</H2>
      <p>
        This is Oracle&apos;s own advice for this error: examine all loops and make sure each has a terminating condition, and that the condition can actually be met. Watch for while loops that wait for a flag, paging loops that never get an empty page, and loops whose counter is changed inside the body.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Example of a loop with a hard stop">
        <code>{loopCode}</code>
      </pre>
      <p>
        A hard stop does not fix the logic, but it turns a silent endless loop into a clear log entry you can investigate.
      </p>

      <H2>2. Replace loops inside loops</H2>
      <p>
        Looking up a value with <code>find</code> or <code>filter</code> inside a loop scans the whole list every time. With 2,000 lines and 2,000 price rows, that is millions of comparisons. Build a lookup object once instead.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Slow lookup inside a loop">
        <code>{slowCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="Faster lookup with an object built once">
        <code>{fastCode}</code>
      </pre>

      <H2>3. Do less in one execution</H2>
      <p>
        If the work grows with your data, it will hit a limit sooner or later. Process records in chunks, or move the job to a map/reduce script so each map or reduce call handles a small piece. Oracle&apos;s <a href={MAP_REDUCE} className={linkClass}>map/reduce governance</a> gives these instruction limits for each call:
      </p>
      <DataTable
        label="Instruction limits in a map/reduce script"
        headers={["Stage", "Instruction limit", "Oracle compares it to"]}
        rows={mapReduceTable}
        cardsOnPhone
      />

      <H2>4. Look for recursion</H2>
      <p>
        A function that calls itself, directly or through other functions, can run up the count fast. If the calls go too deep, you may see SSS_STACK_FRAME_DEPTH_EXCEEDED instead. Oracle&apos;s advice for that error is to simplify the code or check it for recursive call loops.
      </p>

      <H2>Related SuiteScript limit errors</H2>
      <DataTable
        label="SuiteScript limit errors compared"
        headers={["Error", "Oracle message", "What it usually means"]}
        rows={relatedTable}
        cardsOnPhone
      />
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-memory-usage-exceeded" className={linkClass}>SSS_MEMORY_USAGE_EXCEEDED</Link>: the script held too much data in memory.</li>
        <li><Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>: too many governance units.</li>
        <li><Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>: the script ran too long.</li>
        <li><Link href="/blogs/netsuite-sss-search-timeout" className={linkClass}>SSS_SEARCH_TIMEOUT</Link>: one search took too long.</li>
      </ul>
    </ArticleLayout>
  );
}
