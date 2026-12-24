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

const post = getBlogPost("netsuite-sss-invalid-sublist-operation");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const INSERT_LINE = `${ORACLE}/section_4273158210.html`;
const REMOVE_LINE = `${ORACLE}/section_4273165479.html`;
const GET_SUBLIST_VALUE = `${ORACLE}/section_4637583237.html`;
const STATIC_SUBLIST = `${ORACLE}/article_6165011367.html`;
const RECORDS_BROWSER = `${ORACLE}/chapter_N3169369.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const methodsTable = [
  ["Record.insertLine(options)", "A required argument is invalid or the sublist is not editable"],
  ["Record.removeLine(options)", "A required argument is invalid or the sublist is not editable"],
  ["CurrentRecord.getSublistValue(options)", "A required argument is invalid or the sublist is not editable"],
];

const removeWrong = `// Fails or skips lines: indexes shift after each remove
for (let i = 0; i < rec.getLineCount({ sublistId: 'item' }); i++) {
  if (shouldRemove(rec, i)) {
    rec.removeLine({ sublistId: 'item', line: i });
  }
}`;

const removeRight = `// Safe: go from the last line down to 0
const count = rec.getLineCount({ sublistId: 'item' });
for (let i = count - 1; i >= 0; i--) {
  if (shouldRemove(rec, i)) {
    rec.removeLine({ sublistId: 'item', line: i });
  }
}`;

const guardCode = `const count = rec.getLineCount({ sublistId: 'item' });
if (line >= 0 && line < count) {
  const qty = rec.getSublistValue({ sublistId: 'item', fieldId: 'quantity', line });
}`;

const faqs = [
  {
    question: "What does SSS_INVALID_SUBLIST_OPERATION mean in NetSuite?",
    answer:
      "The script tried a sublist or line operation that is not allowed. Oracle's message says you are either trying to access a field on a line that does not exist, or trying to add or remove lines from a static sublist.",
  },
  {
    question: "Do SuiteScript 2.x line numbers start at 0 or 1?",
    answer:
      "At 0. Oracle notes this on the N/record line methods. SuiteScript 1.0 line numbers start at 1, so code moved from 1.0 often points one line too far.",
  },
  {
    question: "What is a static sublist in NetSuite?",
    answer:
      "A sublist where lines cannot be added or removed, only updated. Oracle gives the Locations sublist on the item record as an example.",
  },
  {
    question: "Why do I get this error when removing lines in a loop?",
    answer:
      "Removing a line moves every line after it up by one, and the line count drops. A loop going forward then reaches an index that no longer exists. Loop from the last line down to 0 instead.",
  },
  {
    question: "Can an integration cause SSS_INVALID_SUBLIST_OPERATION?",
    answer:
      "Yes. If a connector or RESTlet sends line data for a sublist that cannot take new lines, or refers to a line that is not there, the script that handles it can throw this error. Check which sublist and line the payload targets.",
  },
];

export default function InvalidSublistOperationPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Sublist code still failing?"
      ctaText="Send us the error and the script. We find the line or sublist that breaks and fix the logic."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_SUBLIST_OPERATION</code> means your script used a sublist line that does not exist, or tried to add or remove lines on a sublist that does not allow it. Check the line number against getLineCount (lines start at 0 in SuiteScript 2.x), remove lines from the last one down, and confirm the sublist ID.
      </p>

      <H2>What the error means</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> gives this message: <em>You have attempted an invalid sublist or line item operation. You are either trying to access a field on a non-existent line or you are trying to add or remove lines from a static sublist.</em>
      </p>
      <p>
        So there are two families of causes: the <strong>line</strong> is wrong, or the <strong>sublist</strong> does not allow the operation.
      </p>

      <H2>Which methods throw it</H2>
      <DataTable
        label="SuiteScript methods that throw SSS_INVALID_SUBLIST_OPERATION"
        headers={["Method", "When Oracle says it is thrown"]}
        rows={methodsTable}
        fitOnPhone
      />
      <p>
        Sources: <a href={INSERT_LINE} className={linkClass}>insertLine</a>, <a href={REMOVE_LINE} className={linkClass}>removeLine</a> and <a href={GET_SUBLIST_VALUE} className={linkClass}>getSublistValue</a> in Oracle&apos;s reference. Oracle&apos;s error message names a line that does not exist as one of the two causes, and in practice an out-of-range line number is the most common one.
      </p>

      <H2>How to fix it</H2>
      <Diagram
        name="sss-invalid-sublist-operation-fixes"
        alt="SSS_INVALID_SUBLIST_OPERATION: what to check. If the line number is past the last line, check getLineCount first; in SuiteScript 2.x lines start at 0. If lines are removed in a forward loop, loop from the last line down to 0, so the next index does not shift. If the sublist ID is wrong, copy the sublist ID from the SuiteScript Records Browser. If lines are added to or removed from a static sublist, note that static sublists only let you update existing lines. If code moved from SuiteScript 1.0, remember 1.0 line numbers start at 1; subtract 1 for 2.x."
        caption="Most cases are a line number that is off by one or out of range. Based on Oracle's N/record reference."
        desktop={{ width: 800, height: 667 }}
        mobile={{ width: 360, height: 1199 }}
      />

      <H2>1. The line does not exist</H2>
      <p>
        In SuiteScript 2.x, line numbers start at 0, so a sublist with 3 lines has lines 0, 1 and 2. Asking for line 3 fails. Check the count before you read or write a line:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Check the line count before reading a sublist line">
        <code>{guardCode}</code>
      </pre>
      <p>
        This also catches the case where the record simply has no lines, for example a sales order created without items by an integration.
      </p>

      <H2>2. Lines removed in a forward loop</H2>
      <p>
        When you remove a line, the lines after it move up and the count goes down. A loop that goes forward then skips lines or runs past the end.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Removing lines in a forward loop, which fails">
        <code>{removeWrong}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="Removing lines from the last line down, which works">
        <code>{removeRight}</code>
      </pre>
      <p>
        The same applies to insertLine: Oracle notes that inserting a line moves every line after it and increases the count.
      </p>

      <H2>3. The sublist does not allow adding or removing lines</H2>
      <p>
        Some sublists are <strong>static</strong>: you can update the lines that are there, but not add or remove any. Oracle&apos;s <a href={STATIC_SUBLIST} className={linkClass}>example</a> is the Locations sublist on the item record, under the Purchase/Inventory subtab. On a static sublist, set values on existing lines instead of inserting new ones.
      </p>
      <p>
        A sublist can also be read-only in a given context. If insertLine or removeLine fails on a line number you know is valid, check whether that sublist can be edited on this record type and form.
      </p>

      <H2>4. The sublist ID is wrong</H2>
      <p>
        Use the sublist ID from the <a href={RECORDS_BROWSER} className={linkClass}>SuiteScript Records Browser</a>, not the tab label. A typo or a sublist from another record type means NetSuite cannot find the lines you asked for.
      </p>

      <H2>5. Code moved from SuiteScript 1.0</H2>
      <p>
        SuiteScript 1.0 counted lines from 1. When 1.0 code is moved to 2.x without changing the loops, every line number is one too high, and the last one does not exist. This is one of the checks in our <Link href="/blogs/suitescript-2-0-vs-2-1" className={linkClass}>SuiteScript migration notes</Link> and our guide to <Link href="/blogs/find-scripts-not-on-suitescript-2-1" className={linkClass}>finding scripts that are not on 2.1</Link>.
      </p>

      <H2>Related SuiteScript errors</H2>
      <ul>
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: a required value is missing.</li>
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: the script&apos;s role is not allowed to do this.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-col" className={linkClass}>SSS_INVALID_SRCH_COL</Link>: a search column is not valid.</li>
      </ul>
    </ArticleLayout>
  );
}
