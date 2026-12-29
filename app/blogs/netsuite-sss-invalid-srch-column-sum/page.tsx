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

const post = getBlogPost("netsuite-sss-invalid-srch-column-sum");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const CREATE_COLUMN = `${ORACLE}/section_4345776927.html`;
const SUMMARY = `${ORACLE}/section_4345777923.html`;
const SUMMARY_TYPES = `${ORACLE}/section_N659383.html`;
const GET_VALUE = `${ORACLE}/section_46917053222.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const summaryTable = [
  ["GROUP", "Rolls up results by this field", "Group sales orders by customer"],
  ["COUNT", "Counts the results for this column", "Count items bought by each customer"],
  ["SUM", "Adds up the values", "Total sales order amount per customer"],
  ["AVG", "Calculates the average", "Average order amount per customer"],
  ["MIN", "The lowest amount, or the earliest date", "Smallest order per customer"],
  ["MAX", "The highest amount, or the latest date", "Largest order per customer"],
];

const badCode = `// Throws SSS_INVALID_SRCH_COLUMN_SUM: 'total' is not a summary type
search.createColumn({ name: 'amount', summary: 'total' });`;

const goodCode = `const salesSearch = search.create({
  type: search.Type.SALES_ORDER,
  filters: [['mainline', 'is', 'T']],
  columns: [
    search.createColumn({ name: 'entity', summary: search.Summary.GROUP }),
    search.createColumn({ name: 'amount', summary: search.Summary.SUM }),
    search.createColumn({ name: 'internalid', summary: search.Summary.COUNT })
  ]
});

salesSearch.run().each((result) => {
  // Pass the same summary when you read a summarised column
  const customer = result.getValue({ name: 'entity', summary: search.Summary.GROUP });
  const total = result.getValue({ name: 'amount', summary: search.Summary.SUM });
  const orders = result.getValue({ name: 'internalid', summary: search.Summary.COUNT });
  log.debug(customer, { total, orders });
  return true;
});`;

const faqs = [
  {
    question: "What does SSS_INVALID_SRCH_COLUMN_SUM mean?",
    answer:
      "Oracle's createColumn page says it is thrown when “the options.summary parameter is not a valid search summary type.” The column has a summary value NetSuite does not recognise, or one written in the wrong form.",
  },
  {
    question: "Which summary types can a search column use?",
    answer:
      "The search.Summary enum has six values: GROUP, COUNT, SUM, AVG, MIN and MAX. Use the enum, for example search.Summary.SUM, rather than typing your own string.",
  },
  {
    question: "Can I use Sum on a formula text column?",
    answer:
      "No. Sum and Average work on numbers. For a text formula, use Group, Count, Minimum or Maximum, or change the formula to a numeric one (formulanumeric) if you need a total.",
  },
  {
    question: "Why do I get no value for a column after I add grouping?",
    answer:
      "Oracle's Result.getValue page says that when you apply grouping, all return columns must include a summary. Give every column a summary, and pass the same summary to getValue when you read it.",
  },
  {
    question: "Is this the same as the saved search error “Invalid column summary type”?",
    answer:
      "It is the same kind of problem. In the saved search UI it usually means a summary type that does not fit the field, such as Sum on a text field. In a script, it can also be a misspelled summary value.",
  },
];

export default function SssInvalidSrchColumnSumPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="A summary search is failing in your script?"
      ctaText="Send us the error and the search code. We fix the columns and summaries, and check the totals against the same saved search in the UI."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_SRCH_COLUMN_SUM</code> means a search column has a summary type NetSuite does not accept. Use the <code>search.Summary</code> enum (GROUP, COUNT, SUM, AVG, MIN, MAX) instead of a typed string, use Sum and Average only on numbers, and when you group, give every column a summary.
      </p>

      <Diagram
        name="sss-invalid-srch-column-sum-fixes"
        alt="SSS_INVALID_SRCH_COLUMN_SUM: what to check. summary 'sum' or a typo: use search.Summary.SUM, not a string. Sum or Average on a text field: use Count, Group, Minimum or Maximum. A formula column with a summary: match the formula type to the summary. Grouping with some columns unsummarised: give every column a summary. Reading a grouped or summed value: pass the same summary to getValue."
        caption="Most cases are a wrong summary value or a summary that does not fit the field. Based on Oracle's N/search pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1113 }}
      />

      <H2>What Oracle says about this error</H2>
      <p>
        The error table on <a href={CREATE_COLUMN} className={linkClass}>search.createColumn</a> lists <code>SSS_INVALID_SRCH_COLUMN_SUM</code> with the message &quot;A search.Column object contains an invalid column summary type, or is not in proper syntax.&quot; It is thrown when &quot;the options.summary parameter is not a valid search summary type.&quot;
      </p>

      <H2>The six summary types</H2>
      <p>
        <a href={SUMMARY} className={linkClass}>search.Summary</a> holds the only values a column summary can take. Oracle&apos;s <a href={SUMMARY_TYPES} className={linkClass}>summary type descriptions</a> explain what each one does:
      </p>
      <DataTable
        label="Search summary types, according to Oracle"
        headers={["search.Summary", "What it does", "Example on a sales order search"]}
        rows={summaryTable}
        cardsOnPhone
      />

      <H2>Fix 1: use the enum, not your own string</H2>
      <p>
        A word that is not one of the six values causes the error at once:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that passes an invalid summary type and throws SSS_INVALID_SRCH_COLUMN_SUM">
        <code>{badCode}</code>
      </pre>
      <p>
        Using <code>search.Summary.SUM</code> and the other enum values removes typos and wrong words such as &quot;total&quot; or &quot;average&quot;.
      </p>

      <H2>Fix 2: match the summary to the field</H2>
      <p>
        Sum adds up values and Average calculates an average, so both need a number or an amount. On a text field, a list field or a <code>formulatext</code> column, use Group, Count, Minimum or Maximum. If you need a total from a formula, write it as <code>formulanumeric</code> or <code>formulacurrency</code>.
      </p>

      <H2>Fix 3: summarise every column when you group</H2>
      <p>
        Oracle&apos;s <a href={GET_VALUE} className={linkClass}>Result.getValue</a> page says: &quot;If you have multiple search return columns and you apply grouping, all columns must include a summary property.&quot; When you read the result, pass the same <code>summary</code>:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code for a grouped sales order search that reads each summarised column with its summary">
        <code>{goodCode}</code>
      </pre>

      <H2>Tip: build it in the UI first</H2>
      <p>
        Create the same search as a saved search with the Summary column filled in. If the UI will not let you pick a summary type for a field, the script will not work with it either. Then load the saved search in the script, or copy its columns.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-invalid-srch-col" className={linkClass}>SSS_INVALID_SRCH_COL</Link>: the column name itself is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-column-join" className={linkClass}>SSS_INVALID_SRCH_COLUMN_JOIN</Link>: the column&apos;s join is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-filter" className={linkClass}>SSS_INVALID_SRCH_FILTER</Link>: a filter has a value, operator or field NetSuite cannot use.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
      <p>
        The message comes from Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> and the createColumn error table.
      </p>
    </ArticleLayout>
  );
}
