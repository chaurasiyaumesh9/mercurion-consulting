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

const post = getBlogPost("netsuite-sss-invalid-srch-filter");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const SEARCH_FILTERS = `${ORACLE}/section_459415222167.html`;
const FILTER_EXPRESSION = `${ORACLE}/section_458440490721.html`;
const CREATE_FILTER = `${ORACLE}/section_4345777107.html`;
const OPERATORS = `${ORACLE}/article_4094344956.html`;
const RECORDS_BROWSER = `${ORACLE}/chapter_N3169369.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const familyTable = [
  ["SSS_INVALID_SRCH_FILTER", "An nlobjSearchFilter contains invalid search criteria", "The value does not fit the filter"],
  ["SSS_INVALID_SRCH_OPERATOR", "An nlobjSearchFilter contains an invalid operator, or is not in proper syntax", "The operator is not valid"],
  ["SSS_INVALID_SRCH_FILTER_EXPR", "Malformed search filter expression", "The filters array is built wrong"],
  ["SSS_INVALID_SRCH_FILTER_JOIN", "An nlobjSearchFilter contains an invalid join ID, or is not in proper syntax", "The join on a filter is wrong"],
];

const operatorTable = [
  ["List/Record", "anyof, noneof"],
  ["Multi Select", "anyof, noneof, allof, notallof"],
  ["Date", "on, before, after, within, onorbefore, onorafter, noton, notwithin, isempty, isnotempty"],
  ["Number, currency, time of day", "equalto, notequalto, greaterthan, lessthan, between, notbetween, any, isempty"],
  ["Text, email, phone, percent and similar", "is, isnot, contains, doesnotcontain, startswith, haskeywords, any, isempty"],
  ["Check box", "is, equalto"],
  ["Document, image", "anyof, noneof"],
];

const wrongCode = `// Fails: a list field filtered by its text, and 'between' on a date
filters: [
  ['status', search.Operator.IS, 'Pending Fulfillment'],
  'and',
  ['trandate', search.Operator.BETWEEN, '1/1/2026', '1/31/2026']
]`;

const rightCode = `// Works: list field by internal ID, date range with 'within'
filters: [
  ['status', search.Operator.ANYOF, 'SalesOrd:B'],
  'and',
  ['trandate', search.Operator.WITHIN, '1/1/2026', '1/31/2026']
]`;

const exprCode = `// Malformed: two operators in a row (Oracle's own example)
[ f1, 'and', 'and', f2 ]

// Correct: filter, operator, filter, and groups in their own array
[
  ['email', search.Operator.STARTSWITH, 'kwolff'],
  'and',
  [
    ['id', search.Operator.EQUALTO, 107], 'or',
    ['id', search.Operator.EQUALTO, 2508]
  ]
]`;

const faqs = [
  {
    question: "What does SSS_INVALID_SRCH_FILTER mean in NetSuite?",
    answer:
      "A filter in your search has criteria NetSuite cannot use. Oracle's message is An nlobjSearchFilter contains invalid search criteria, and the Search.filters reference says it is thrown for an invalid value for the search filter type.",
  },
  {
    question: "Which operator should I use for a date range in a NetSuite search?",
    answer:
      "within, with a start and end date. Oracle's operator table lists between for number, currency and time of day fields, not for dates.",
  },
  {
    question: "Why does filtering a list field by its name fail?",
    answer:
      "List and record fields are filtered by internal ID with anyof or noneof. Oracle notes you cannot create a filter for a list/record field by passing its text value. If you must match the text, use a formula filter with formulatext.",
  },
  {
    question: "What is SSS_INVALID_SRCH_FILTER_EXPR?",
    answer:
      "The filter expression array cannot be parsed. Oracle's example is two 'and' operators in a row. Filters and the words and, or must alternate, and grouped conditions go in their own nested array.",
  },
  {
    question: "How do I find which fields can be used as search filters?",
    answer:
      "Open the record in the SuiteScript Records Browser and look at its Search Filters table. A field that is on the record but not in that table cannot be used as a filter.",
  },
];

export default function InvalidSearchFilterPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Search filter still failing?"
      ctaText="Send us the error and the search code. We fix the filter and check the rest of the search while we are there."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_SRCH_FILTER</code> means a search filter has a value, operator or field NetSuite cannot use. The usual causes: a list field filtered by its name instead of its internal ID, an operator that does not fit the field type (such as between on a date), or a field that is not a search filter for that record. Match the operator to the field type using Oracle&apos;s table below.
      </p>

      <H2>The search filter error family</H2>
      <p>
        Four related errors come from search filters. Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> and the <a href={FILTER_EXPRESSION} className={linkClass}>filterExpression</a> reference give these messages:
      </p>
      <DataTable
        label="NetSuite search filter errors and their messages"
        headers={["Error", "Oracle message", "What is wrong"]}
        rows={familyTable}
        cardsOnPhone
      />
      <p>
        The message ends with the filter that failed. Start there. The messages say nlobjSearchFilter even in SuiteScript 2.x, so that does not mean your script is on 1.0.
      </p>

      <H2>Which operator fits which field type</H2>
      <p>
        Most filter errors come from an operator that the field type does not support. This is a shortened version of Oracle&apos;s <a href={OPERATORS} className={linkClass}>SuiteScript 2.1 Search Operators</a> table:
      </p>
      <Diagram
        name="netsuite-search-operators-by-field"
        alt="Which search operator fits which field? List/Record fields: anyof, noneof; pass internal IDs, not names. Multi Select fields: anyof, noneof, allof, notallof. Date fields: on, before, after, within, onorbefore, onorafter, isempty; not between. Number, currency, time of day: equalto, greaterthan, lessthan, between, any, isempty. Text, email, phone, percent: is, isnot, contains, startswith, haskeywords, isempty. Check box: is or equalto."
        caption="The main operators for each field type. Based on Oracle's SuiteScript 2.1 Search Operators table."
        desktop={{ width: 800, height: 729 }}
        mobile={{ width: 360, height: 1232 }}
      />
      <DataTable
        label="Search operators by field type"
        headers={["Field type", "Operators"]}
        rows={operatorTable}
        fitOnPhone
      />

      <H2>Cause 1: a list field filtered by its text</H2>
      <p>
        Status, customer, item, subsidiary and other list or record fields store an internal ID. Oracle&apos;s <a href={CREATE_FILTER} className={linkClass}>search.createFilter</a> reference says you cannot filter a list/record field by its text value: use the internal ID, or a formula filter with <code>formulatext</code> if you really need the text.
      </p>

      <H2>Cause 2: the operator does not fit the field</H2>
      <p>
        The common ones: <strong>between</strong> on a date field (dates use <strong>within</strong>), <strong>is</strong> on a list field (lists use <strong>anyof</strong>), and <strong>contains</strong> on a number. A wrong operator can show up as SSS_INVALID_SRCH_OPERATOR or as SSS_INVALID_SRCH_FILTER.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Search filters that fail">
        <code>{wrongCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="Search filters that work">
        <code>{rightCode}</code>
      </pre>
      <p>
        The status value <code>SalesOrd:B</code> is the internal ID form for a sales order status. Check the exact values for your record in the Records Browser or by building the filter in a saved search first.
      </p>

      <H2>Cause 3: the value has the wrong type or format</H2>
      <p>
        Oracle&apos;s <a href={SEARCH_FILTERS} className={linkClass}>Search.filters</a> reference lists &quot;invalid value for search filter type&quot; as the reason for this error. Watch for an empty value from a variable that was never set, text where a number is expected, and a date string that does not match the date format in the account&apos;s preferences.
      </p>

      <H2>Cause 4: the field is not a search filter</H2>
      <p>
        A field can be on a record and still not be available as a filter. In the <a href={RECORDS_BROWSER} className={linkClass}>SuiteScript Records Browser</a>, each record has a separate Search Filters table. Use IDs from that table. For a field on a linked record, add the join, and use the join ID from the Search Joins table, or you get SSS_INVALID_SRCH_FILTER_JOIN.
      </p>

      <H2>Cause 5: a malformed filter expression</H2>
      <p>
        Filter expressions are arrays: a filter, then &apos;and&apos; or &apos;or&apos;, then another filter. Groups go inside their own array. Oracle&apos;s example of a broken one is two operators in a row:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Malformed and correct filter expressions">
        <code>{exprCode}</code>
      </pre>
      <p>
        Do not mix search.Filter objects and filter expressions in the same array. Pick one style per search.
      </p>

      <H2>The quickest way to get a working filter</H2>
      <p>
        Build the search in the NetSuite UI, where the criteria list only shows valid operators for each field. Save it, then load it in a script and read <code>filterExpression</code>. You get the exact field IDs, operators and value formats NetSuite expects.
      </p>

      <H2>Related SuiteScript errors</H2>
      <ul>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-filter-join" className={linkClass}>SSS_INVALID_SRCH_FILTER_JOIN</Link>: the filter&apos;s join is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-operator" className={linkClass}>SSS_INVALID_SRCH_OPERATOR</Link>: the operator does not suit the field type, with Oracle&apos;s operator table.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-col" className={linkClass}>SSS_INVALID_SRCH_COL</Link>: a search column is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-column-join" className={linkClass}>SSS_INVALID_SRCH_COLUMN_JOIN</Link>: a column&apos;s join is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-search-timeout" className={linkClass}>SSS_SEARCH_TIMEOUT</Link>: the search took too long.</li>
      </ul>
    </ArticleLayout>
  );
}
