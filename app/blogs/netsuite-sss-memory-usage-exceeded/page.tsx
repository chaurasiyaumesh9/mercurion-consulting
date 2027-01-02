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

const post = getBlogPost("netsuite-sss-memory-usage-exceeded");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const LINES_ITERATOR = `${ORACLE}/section_4769955095.html`;
const FILE_CREATE = `${ORACLE}/section_4223861820.html`;
const MAP_REDUCE_GOV = `${ORACLE}/section_4480364878.html`;
const INPUT_DATA = `${ORACLE}/section_0801064715.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const limitsTable = [
  ["File content held in memory (file.create, File.lines.iterator)", "10 MB", "Oracle's N/file pages"],
  ["One line read with File.lines.iterator()", "Under 10 MB", "Oracle's N/file pages"],
  ["Persisted data in a map/reduce script, at any time", "200 MB", "Oracle's map/reduce governance"],
  ["One value written with mapContext.write or reduceContext.write", "10 MB", "Oracle's map/reduce reference"],
  ["One key written between map/reduce stages", "3,000 characters", "Oracle's map/reduce reference"],
];

const relatedTable = [
  ["SSS_MEMORY_USAGE_EXCEEDED", "Script Out Of Memory.", "Too much data held at once"],
  ["SSS_FILE_CONTENT_SIZE_EXCEEDED", "File content over the 10 MB limit", "A big file read or built in one go"],
  ["PERSISTED_DATA_LIMIT_FOR_MAPREDUCE_SCRIPT_EXCEEDED", "Map/reduce over 200 MB of persisted data", "Too much data waiting between stages"],
  ["SSS_INSTRUCTION_COUNT_EXCEEDED", "Script Execution Instruction Count Exceeded.", "Too much JavaScript work"],
  ["SSS_USAGE_LIMIT_EXCEEDED", "Script Execution Usage Limit Exceeded", "Too many governance units"],
];

const badCode = `// Risky: every result stays in memory until the end
const all = [];
const paged = search.create({ type: 'salesorder', filters, columns })
  .runPaged({ pageSize: 1000 });
paged.pageRanges.forEach((range) => {
  const page = paged.fetch({ index: range.index });
  page.data.forEach((r) => all.push(r)); // grows with your data
});
all.forEach(processResult);`;

const goodCode = `// Safer: handle each page, keep only what you need
const paged = search.create({ type: 'salesorder', filters, columns })
  .runPaged({ pageSize: 1000 });
let total = 0;
paged.pageRanges.forEach((range) => {
  const page = paged.fetch({ index: range.index });
  page.data.forEach((r) => {
    processResult(r);
    total += 1; // a small summary, not the whole result
  });
});`;

const inputCode = `// Map/reduce: return the search, not its results
function getInputData() {
  return search.create({
    type: 'invoice',
    filters: [['status', 'anyof', 'CustInvc:A']],
    columns: ['entity', 'amount'], // only the columns you use
  });
}`;

const faqs = [
  {
    question: "What does SSS_MEMORY_USAGE_EXCEEDED mean in NetSuite?",
    answer:
      "The script held more data in memory than NetSuite allows, so NetSuite stopped it. Oracle's error message is Script Out Of Memory. It usually comes from collecting large search results, files or strings in one execution.",
  },
  {
    question: "What is the memory limit for a SuiteScript script?",
    answer:
      "We could not find a single published memory number for all script types in Oracle's documentation. Oracle does publish related limits: 10 MB of file content held in memory, 200 MB of persisted data in a map/reduce script, and 10 MB for one value passed between map/reduce stages.",
  },
  {
    question: "How do I fix Script Out Of Memory in a scheduled script?",
    answer:
      "Process search results one page at a time instead of storing them all, read files line by line, and write large output in chunks. If the data keeps growing, move the job to a map/reduce script so each map or reduce call handles a small piece.",
  },
  {
    question: "Does map/reduce prevent memory errors?",
    answer:
      "It helps, because each call handles a small piece of data. But getInputData should return a search object or a saved search reference, not an array of results. Oracle also limits persisted data to 200 MB and each value to 10 MB.",
  },
  {
    question: "Is SSS_MEMORY_USAGE_EXCEEDED the same as SSS_USAGE_LIMIT_EXCEEDED?",
    answer:
      "No. The usage limit counts governance units spent on NetSuite API calls. The memory error is about how much data the script holds at once, so it can happen even with few API calls.",
  },
];

export default function MemoryUsagePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script running out of memory?"
      ctaText="Send us the error and the script. We find where the data piles up and rewrite that part, or move the job to map/reduce."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_MEMORY_USAGE_EXCEEDED</code> (&quot;Script Out Of Memory.&quot;) means your script kept too much data in memory at once and NetSuite stopped it. Do not collect every search result in one array: process each page and keep only a small summary. Read big files line by line, write large output in chunks, and for large jobs use map/reduce with a search object returned from <code>getInputData</code>.
      </p>

      <H2>What the error means</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>SuiteScript error code list</a> gives the message <em>Script Out Of Memory.</em> for this code. The script asked for more memory than the script engine allows, and NetSuite ended the execution.
      </p>
      <p>
        Unlike governance units, memory is about how much data your script holds at the same time: arrays of search results, loaded records, file contents, long strings and parsed JSON. A script can make very few NetSuite API calls and still hit this error if it keeps everything it reads.
      </p>

      <H2>Is there a published memory limit?</H2>
      <p>
        We could not find one memory number for every script type in Oracle&apos;s help. Oracle does publish the limits around it, and they are a good guide to how much data one execution should handle:
      </p>
      <DataTable
        label="Memory-related limits Oracle publishes"
        headers={["What", "Limit", "Source"]}
        rows={limitsTable}
        cardsOnPhone
      />
      <p>
        Sources: <a href={FILE_CREATE} className={linkClass}>file.create</a>, <a href={LINES_ITERATOR} className={linkClass}>File.lines.iterator()</a> and <a href={MAP_REDUCE_GOV} className={linkClass}>map/reduce governance</a>.
      </p>

      <H2>How to fix it</H2>
      <Diagram
        name="sss-memory-usage-fixes"
        alt="SSS_MEMORY_USAGE_EXCEEDED: what to check. If all search results are pushed into one array, process each page, then let it go. If a big file is read with getContents(), stream it with File.lines.iterator(). If one huge string or JSON is built for export, write in chunks or smaller files. If map/reduce getInputData returns an array of results, return the search object instead. If many records are loaded and kept, read only the fields you need."
        caption="Find where the data piles up. Based on Oracle's N/file and map/reduce pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1075 }}
      />

      <H2>1. Stop collecting every search result</H2>
      <p>
        The most common cause we see is a script that pages through a search correctly but pushes every result into one array before doing anything with it. Paging only helps if you let each page go after you use it.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Search results collected in one array">
        <code>{badCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="Search results handled one page at a time">
        <code>{goodCode}</code>
      </pre>
      <p>
        Ask for fewer columns, too. Every column on every result takes memory. For more on reading results, see <Link href="/blogs/netsuite-saved-search-vs-suiteql" className={linkClass}>saved search vs SuiteQL</Link>.
      </p>

      <H2>2. Read big files line by line</H2>
      <p>
        <code>File.getContents()</code> puts the whole file in memory. For CSV and text files, Oracle&apos;s <a href={LINES_ITERATOR} className={linkClass}>File.lines.iterator()</a> passes one line at a time to your function, so you can keep a running total instead of the whole file. Oracle notes that content held in memory is limited to 10 MB, so each line must be under 10 MB. If the file itself is the problem, see <Link href="/blogs/netsuite-sss-file-content-size-exceeded" className={linkClass}>SSS_FILE_CONTENT_SIZE_EXCEEDED</Link>.
      </p>

      <H2>3. Build output in pieces</H2>
      <p>
        Exports often build one giant CSV string or JSON object and save it at the end. Oracle&apos;s <a href={FILE_CREATE} className={linkClass}>file.create</a> page says content held in memory is limited to 10 MB. Split the export into several files, or add lines as you go with <code>File.appendLine()</code>, instead of holding the whole output in one string.
      </p>

      <H2>4. In map/reduce, return the search from getInputData</H2>
      <p>
        Oracle&apos;s guide on <a href={INPUT_DATA} className={linkClass}>passing search data to getInputData</a> says to return a search object, created with <code>search.create</code> or <code>search.load</code>, or a reference to a saved search. Running the search yourself and returning the results as an array is the approach Oracle warns against.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="getInputData returning a search object">
        <code>{inputCode}</code>
      </pre>
      <p>
        Oracle also caps persisted map/reduce data at 200 MB at any time, and says a large number of columns can increase data use a lot. Keys passed between stages must stay under 3,000 characters and values under 10 MB. Pass record IDs and the few fields you need, not whole records. Our <Link href="/blogs/suitescript-map-reduce-vs-scheduled-script" className={linkClass}>map/reduce vs scheduled script</Link> guide explains when to move a job.
      </p>

      <H2>5. Do not keep loaded records around</H2>
      <p>
        Loading a record brings in all of its fields and sublists. If you only need a few values, use <code>search.lookupFields</code> or add the fields as search columns. If you must load records, use each one and move on rather than storing them in a list.
      </p>

      <H2>Related SuiteScript limit errors</H2>
      <DataTable
        label="SuiteScript limit errors compared"
        headers={["Error", "What it says", "What it usually means"]}
        rows={relatedTable}
        cardsOnPhone
      />
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-file-content-size-exceeded" className={linkClass}>SSS_FILE_CONTENT_SIZE_EXCEEDED</Link>: a file over the 10 MB limit.</li>
        <li><Link href="/blogs/netsuite-sss-instruction-count-exceeded" className={linkClass}>SSS_INSTRUCTION_COUNT_EXCEEDED</Link>: the script did too much JavaScript work.</li>
        <li><Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>: too many governance units.</li>
        <li><Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>: the script ran too long.</li>
        <li><Link href="/blogs/netsuite-suiteql-pagination" className={linkClass}>SuiteQL pagination</Link>: read large query results a page at a time.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have guides for.</li>
      </ul>
    </ArticleLayout>
  );
}
