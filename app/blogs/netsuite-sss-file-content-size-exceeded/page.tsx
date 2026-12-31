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

const post = getBlogPost("netsuite-sss-file-content-size-exceeded");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const N_FILE = `${ORACLE}/section_4205693274.html`;
const GET_CONTENTS = `${ORACLE}/section_4229269811.html`;
const CREATE = `${ORACLE}/section_4223861820.html`;
const APPEND_LINE = `${ORACLE}/section_4769938149.html`;
const LINES_ITERATOR = `${ORACLE}/section_4769955095.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const whereThrown = [
  ["File.getContents()", "The file is larger than 10 MB", "Read it line by line with File.lines.iterator(), if it is a CSV or text file"],
  ["file.create(options)", "The contents you pass are larger than 10 MB", "Create a smaller file and add lines with File.appendLine(), or split the data into several files"],
  ["File.appendLine(options)", "One line is larger than 10 MB", "Break the data into shorter lines"],
  ["File.lines.iterator()", "One line is larger than 10 MB", "Fix the file at the source so each line is a record"],
];

const readCode = `// Reads a large CSV without loading it all into memory
const csv = file.load({ id: fileId });
let total = 0;
let isHeader = true;

csv.lines.iterator().each((line) => {
  if (isHeader) {         // skip the header row
    isHeader = false;
    return true;
  }
  const cols = line.value.split(',');
  total += parseFloat(cols[1]) || 0;
  return true;            // true = keep reading, false = stop
});`;

const writeCode = `// Builds a large CSV line by line instead of in one string
const out = file.create({
  name: 'orders-export.csv',
  fileType: file.Type.CSV,
  contents: 'id,total\\n',  // start with the header only
  folder: FOLDER_ID
});

results.forEach((r) => {
  out.appendLine({ value: r.id + ',' + r.total });
});

const savedId = out.save();`;

const faqs = [
  {
    question: "What does SSS_FILE_CONTENT_SIZE_EXCEEDED mean?",
    answer:
      "A SuiteScript N/file method tried to hold more than 10 MB of file content in memory. Oracle's File.getContents page gives the message “The file content you are attempting to access exceeds the maximum allowed size of 10 MB.”",
  },
  {
    question: "What is the file size limit in SuiteScript?",
    answer:
      "Oracle's N/file page says methods that load content in memory, such as File.getContents(), have a 10 MB limit. The limit does not apply when content is streamed, such as when File.save() is called, and CSV or text files over 10 MB can be read with File.lines.iterator().",
  },
  {
    question: "How do I read a CSV file larger than 10 MB?",
    answer:
      "Load the file and loop over it with File.lines.iterator(). Each call passes one line to your function, so only that line is in memory. Each line must still be under 10 MB.",
  },
  {
    question: "How do I write a file larger than 10 MB?",
    answer:
      "Create the file with a small starting content, such as the header row, then add each row with File.appendLine() and save. Do not build the whole content in one string first. Oracle also suggests splitting large files into smaller ones if uploads get slow.",
  },
  {
    question: "Why do I get an error when I read a file I just wrote?",
    answer:
      "Oracle lists two related errors: you cannot read from a file after you began writing to it, and you cannot write after you began reading. Call File.resetStream() or save the file between the two.",
  },
];

export default function SssFileContentSizeExceededPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Large files breaking your scripts?"
      ctaText="Send us the script and the size of the files. We change it to stream the data, or split the work so it runs within NetSuite's limits."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_FILE_CONTENT_SIZE_EXCEEDED</code> means a script tried to hold more than 10 MB of file content in memory, usually with <code>File.getContents()</code> or <code>file.create()</code>. For CSV and text files, read with <code>File.lines.iterator()</code> and write with <code>File.appendLine()</code>, which work one line at a time. Oracle says the limit does not apply to streamed content.
      </p>

      <Diagram
        name="sss-file-content-size-exceeded-fixes"
        alt="SSS_FILE_CONTENT_SIZE_EXCEEDED: stay under 10 MB. You read a big CSV or text file: File.lines.iterator(), one line at a time. You write a big CSV or text file: File.appendLine(), then save the file. You read a big file of another kind: File.getReader() or File.getSegments(). One line is over 10 MB: split the data before it reaches NetSuite. You build the content in a string: write it in parts, or split it into several files."
        caption="Stream the file instead of loading it all. Based on Oracle's N/file pages."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1087 }}
      />

      <H2>What Oracle says about the 10 MB limit</H2>
      <p>
        Oracle&apos;s <a href={N_FILE} className={linkClass}>N/file module</a> page says methods that load content in memory, such as <a href={GET_CONTENTS} className={linkClass}>File.getContents()</a>, have a 10 MB size limit, and that the limit does not apply when content is streamed, such as when File.save() is called. Each method&apos;s page lists the error when the limit is passed:
      </p>
      <DataTable
        label="N/file methods that throw SSS_FILE_CONTENT_SIZE_EXCEEDED, according to Oracle"
        headers={["Method", "Thrown when", "What to do instead"]}
        rows={whereThrown}
        cardsOnPhone
      />
      <p>
        A similar code, SSS_FILE_SIZE_EXCEEDED, is in Oracle&apos;s error list with the message &quot;The file you are trying to load exceeds the maximum allowed file size&quot;. The fixes below apply to both.
      </p>

      <H2>Fix 1: read large CSV and text files line by line</H2>
      <p>
        Oracle&apos;s <a href={LINES_ITERATOR} className={linkClass}>File.lines.iterator()</a> passes one line at a time to your function, so the whole file is never in memory. Return <code>true</code> to keep reading and <code>false</code> to stop:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that reads a large CSV file line by line with File.lines.iterator">
        <code>{readCode}</code>
      </pre>

      <H2>Fix 2: write large files line by line</H2>
      <p>
        Building a whole export in one string and passing it to <a href={CREATE} className={linkClass}>file.create()</a> fails once it passes 10 MB. Start the file with the header, add rows with <a href={APPEND_LINE} className={linkClass}>File.appendLine()</a>, and save it:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that writes a large CSV file line by line with File.appendLine">
        <code>{writeCode}</code>
      </pre>
      <p>
        Oracle notes that every file is screened when it is uploaded or updated, and that big files slow this down, so it suggests splitting large files into several smaller ones if you see performance problems.
      </p>

      <H2>Fix 3: other file types</H2>
      <p>
        Line-by-line reading suits CSV and text files. For other content, Oracle&apos;s N/file page describes <code>File.getReader()</code> for special read operations and <code>File.getSegments(options)</code> to read custom segments of a file. If the file comes from another system, ask for it in smaller parts, such as one file per day instead of one per month.
      </p>

      <H2>Fix 4: watch the other limits</H2>
      <p>
        A large file usually means many records, and each record you create or update costs governance units and time. Process big files in a map/reduce script, with one line or a batch of lines per map call. See <Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>, or estimate the cost with our <Link href="/blogs/suitescript-governance-calculator" className={linkClass}>SuiteScript governance calculator</Link>.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-memory-usage-exceeded" className={linkClass}>SSS_MEMORY_USAGE_EXCEEDED</Link>: the script held too much data in memory.</li>
        <li><Link href="/blogs/netsuite-sss-instruction-count-exceeded" className={linkClass}>SSS_INSTRUCTION_COUNT_EXCEEDED</Link>: the script did too much work in one run.</li>
        <li><Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>: the script ran too long.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-type-arg" className={linkClass}>SSS_INVALID_TYPE_ARG</Link>: a wrong file.Type passed to file.create.</li>
        <li><Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link>: when you import the file instead.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
