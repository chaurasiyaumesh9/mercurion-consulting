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

const post = getBlogPost("netsuite-sss-invalid-srch-operator");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const OPERATOR_TABLE = `${ORACLE}/article_4094344956.html`;
const OPERATOR_ENUM = `${ORACLE}/section_4345782273.html`;
const CREATE_FILTER = `${ORACLE}/section_4345777107.html`;
const ERRORS = `${ORACLE}/section_N3539978.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const operatorsByType = [
  ["List/Record, Document, Image", "anyof, noneof"],
  ["Multi Select", "anyof, noneof, allof, notallof"],
  ["Currency, Decimal Number, Time of Day", "equalto, notequalto, greaterthan, greaterthanorequalto, lessthan, lessthanorequalto, between, notbetween, any, isempty, isnotempty, and the not… forms of greater and less"],
  ["Date", "on, noton, before, notbefore, after, notafter, onorbefore, onorafter, notonorbefore, notonorafter, within, notwithin, isempty, isnotempty"],
  ["Check Box", "is, equalto"],
  ["Text fields: Free-Form Text, Long Text, Text Area, Rich Text, Email Address, Phone Number, Password, Percent", "is, isnot, contains, doesnotcontain, startswith, doesnotstartwith, haskeywords, any, isempty, isnotempty"],
];

const mistakes = [
  ["is on a List/Record field", "status, entity, subsidiary, item", "anyof with the internal ID"],
  ["contains on a List/Record field", "Looking for part of a customer name", "Join to the record and use contains on its name, or anyof with IDs"],
  ["equalto on a date", "trandate", "on, or within for a range"],
  ["anyof on a text field", "A free-form custom field", "is, or contains"],
  ["A typo or wrong case in a string operator", "'anyOf', 'equals', 'EQUAL'", "The search.Operator enum"],
];

const badCode = `// Throws SSS_INVALID_SRCH_OPERATOR: 'is' does not work on a List/Record field
search.createFilter({
  name: 'subsidiary',
  operator: search.Operator.IS,
  values: 'Parent Company'
});`;

const goodCode = `// List/Record field: anyof with internal IDs
search.createFilter({
  name: 'subsidiary',
  operator: search.Operator.ANYOF,
  values: [1]
});

// Date field: within a range
search.createFilter({
  name: 'trandate',
  operator: search.Operator.WITHIN,
  values: ['1/1/2027', '1/31/2027']
});

// Check box: is, with true or false
search.createFilter({
  name: 'isinactive',
  operator: search.Operator.IS,
  values: false
});`;

const faqs = [
  {
    question: "What does SSS_INVALID_SRCH_OPERATOR mean?",
    answer:
      "A search filter uses an operator that is not valid, or is written the wrong way. Oracle's createFilter page gives the message “A search.Filter object contains an invalid operator, or is not in proper syntax” and says it is thrown when options.operator is not a valid operator type.",
  },
  {
    question: "Which operator should I use for a List/Record field?",
    answer:
      "Oracle's SuiteScript 2.1 Search Operators table lists anyof and noneof for List/Record fields. Pass internal IDs as the values, not the names you see in the user interface.",
  },
  {
    question: "Can I use contains on a select field?",
    answer:
      "Not on the select field itself. Oracle's table does not list contains for List/Record fields. Join to the record the field points to and use contains on a text field there, such as the name, or search with anyof and internal IDs.",
  },
  {
    question: "Should I write operators as strings or use search.Operator?",
    answer:
      "Use the search.Operator enum, such as search.Operator.ANYOF. It holds the exact values NetSuite expects, so a typo shows up as undefined in testing instead of an error in production.",
  },
  {
    question: "Why does the same filter work in the UI but not in my script?",
    answer:
      "The saved search screen only offers operators that suit the field, so you cannot pick a wrong one there. In a script you can type any operator. Compare your filter with the saved search, or load the saved search and log its filters to see the operator it uses.",
  },
];

export default function SssInvalidSrchOperatorPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Searches failing in your scripts?"
      ctaText="Send us the search and the error. We fix the filters and joins, and check the search is fast enough for the data you have."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_SRCH_OPERATOR</code> means a search filter uses an operator that does not work for that field type, or is spelled wrong. The usual mistake is <code>is</code> or <code>contains</code> on a List/Record field, which needs <code>anyof</code> with internal IDs. Check the field type, pick an operator from Oracle&apos;s table below, and use the <code>search.Operator</code> enum.
      </p>

      <Diagram
        name="sss-invalid-srch-operator-fixes"
        alt="SSS_INVALID_SRCH_OPERATOR: pick the operator for the field. A List/Record or Multi Select field: use anyof or noneof with internal IDs. A text field: use is, contains, startswith or haskeywords. A number or currency field: use equalto, greaterthan, lessthan or between. A date field: use on, before, after, within or onorafter. A checkbox: use is, with true or false."
        caption="The field type decides the operator. Based on Oracle's SuiteScript 2.1 Search Operators table."
        desktop={{ width: 800, height: 633 }}
        mobile={{ width: 360, height: 1087 }}
      />

      <H2>What Oracle says about SSS_INVALID_SRCH_OPERATOR</H2>
      <p>
        Oracle&apos;s <a href={CREATE_FILTER} className={linkClass}>search.createFilter</a> page lists the error with the message &quot;A search.Filter object contains an invalid operator, or is not in proper syntax&quot;, thrown when <code>options.operator</code> is not a valid operator type. The older <a href={ERRORS} className={linkClass}>error status codes</a> list has the SuiteScript 1.0 wording, which names nlobjSearchFilter. The valid values are in the <a href={OPERATOR_ENUM} className={linkClass}>search.Operator</a> enum.
      </p>

      <H2>Which operators work on which field types?</H2>
      <p>
        This is Oracle&apos;s <a href={OPERATOR_TABLE} className={linkClass}>SuiteScript 2.1 Search Operators</a> table, grouped by field type:
      </p>
      <DataTable
        label="Search operators each field type supports, from Oracle's SuiteScript 2.1 Search Operators table"
        headers={["Field type", "Operators"]}
        rows={operatorsByType}
        cardsOnPhone
      />

      <H2>Common mistakes and the fix</H2>
      <DataTable
        label="Common search operator mistakes and the operator to use"
        headers={["Mistake", "Typical field", "Use instead"]}
        rows={mistakes}
        cardsOnPhone
      />

      <H2>Step 1: find the field type</H2>
      <p>
        Open the Records Browser for the record type and find the field in the Search Filters table, which shows its type. For a custom field, open the field and check its Type. Many fields that look like text in the user interface, such as status, customer or subsidiary, are List/Record fields.
      </p>

      <H2>Step 2: change the operator</H2>
      <p>This filter fails because <code>is</code> does not work on a List/Record field, and the value is a name instead of an ID:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Search filter that uses is on a List/Record field and throws SSS_INVALID_SRCH_OPERATOR">
        <code>{badCode}</code>
      </pre>
      <p>Use the operator that suits each field type:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Search filters that use anyof, within and is with the right field types">
        <code>{goodCode}</code>
      </pre>
      <p>
        Date values must match the user&apos;s date format preference when you pass strings. If the error moves on to the value, see <Link href="/blogs/netsuite-sss-invalid-srch-filter" className={linkClass}>SSS_INVALID_SRCH_FILTER</Link>.
      </p>

      <H2>Step 3: copy from a saved search</H2>
      <p>
        If you are not sure, build the filter in a saved search in the user interface, where only valid operators are offered. Then load the search in a script and log its <code>filterExpression</code>, and copy the operator from there.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-invalid-srch-filter" className={linkClass}>SSS_INVALID_SRCH_FILTER</Link>: the filter&apos;s field or value is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-col" className={linkClass}>SSS_INVALID_SRCH_COL</Link>: a search column is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-column-join" className={linkClass}>SSS_INVALID_SRCH_COLUMN_JOIN</Link>: a join NetSuite does not recognise.</li>
        <li><Link href="/blogs/netsuite-sss-search-timeout" className={linkClass}>SSS_SEARCH_TIMEOUT</Link>: the search took too long.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
