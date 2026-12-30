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

const post = getBlogPost("netsuite-sss-invalid-srch-filter-join");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const CREATE_FILTER = `${ORACLE}/section_4345777107.html`;
const RECORDS_BROWSER = `${ORACLE}/chapter_N3169369.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const parts = [
  ["join", "The field on the record you are searching that links to the other record", "role on an employee, customer on a transaction"],
  ["name", "The field on the joined record that you filter on", "iscustom on the role, email on the customer"],
];

const causes = [
  ["The join ID is not a join for this search type", "Joining to customer from an item search", "The Search Joins table for the search type in the Records Browser"],
  ["The label was used instead of the ID", "'Sales Rep' or 'Customer Name'", "The join ID, such as salesrep or customer"],
  ["name and join are swapped", "name: 'customer', join: 'email'", "join is the link field, name is the field on the joined record"],
  ["A dotted name and a join together", "name: 'customer.email', join: 'customer'", "One form only: name and join, or the dotted form in a filter expression"],
  ["The join needs a feature or permission", "A join to a record the role cannot see, or a feature that is off", "The role's permissions and the feature for that record"],
];

const badCode = `// Throws SSS_INVALID_SRCH_FILTER_JOIN: 'Customer' is a label, not a join ID
search.create({
  type: search.Type.SALES_ORDER,
  filters: [
    search.createFilter({
      name: 'email',
      join: 'Customer',
      operator: search.Operator.IS,
      values: 'buyer@example.com'
    })
  ]
});`;

const goodCode = `// join = the link field on the sales order, name = the field on the customer
search.create({
  type: search.Type.SALES_ORDER,
  filters: [
    search.createFilter({
      name: 'email',
      join: 'customer',
      operator: search.Operator.IS,
      values: 'buyer@example.com'
    })
  ]
});

// The same filter as a filter expression
search.create({
  type: search.Type.SALES_ORDER,
  filters: [['customer.email', 'is', 'buyer@example.com']]
});`;

const faqs = [
  {
    question: "What does SSS_INVALID_SRCH_FILTER_JOIN mean?",
    answer:
      "A search filter uses a join ID NetSuite does not recognise for that search, or the join is written the wrong way. Oracle's error list gives the message “An nlobjSearchFilter contains an invalid join ID, or is not in proper syntax.” The same code appears in SuiteScript 2.x.",
  },
  {
    question: "Where do I find valid join IDs?",
    answer:
      "In the SuiteScript Records Browser. Open the record type you are searching and look at its Search Joins table. Each row gives the join ID and the record it joins to. Then check the joined record's Search Filters table for the field you want.",
  },
  {
    question: "What goes in name and what goes in join?",
    answer:
      "Oracle's createFilter example explains it: join is the field on the record you are searching that points to the other record, and name is the field on the joined record you filter on. For employees with a custom role, join is role and name is iscustom.",
  },
  {
    question: "Can I write a joined filter as 'customer.email'?",
    answer:
      "Yes, in a filter expression: ['customer.email', 'is', value]. With search.createFilter, put the two parts in join and name instead. Do not mix the two forms in one filter.",
  },
  {
    question: "Why does the join work in a saved search but not in my script?",
    answer:
      "The saved search screen shows joins by their labels, such as Customer Fields. The script needs the join ID. Load the saved search in a script and log its filterExpression to see the IDs NetSuite uses.",
  },
];

export default function SssInvalidSrchFilterJoinPost() {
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
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_SRCH_FILTER_JOIN</code> means a search filter uses a join NetSuite does not recognise for that search. Put the linking field&apos;s ID in <code>join</code> and the field on the joined record in <code>name</code>, take the join ID from the Search Joins table in the Records Browser, and do not use labels such as &quot;Customer&quot;.
      </p>

      <Diagram
        name="sss-invalid-srch-filter-join-fixes"
        alt="SSS_INVALID_SRCH_FILTER_JOIN: check the join. The join ID is not in the Search Joins table: take it from the Records Browser. You used the label, not the ID: use the ID, such as customer or salesrep. name and join are swapped: join is the link field, name is the field on the joined record. The join exists, the field does not: check the field in the joined record's filters. Still not sure: build it in a saved search and copy filterExpression."
        caption="Check the join first, then the field. Based on Oracle's search.createFilter page and the Records Browser."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>What Oracle says about SSS_INVALID_SRCH_FILTER_JOIN</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list gives the message &quot;An nlobjSearchFilter contains an invalid join ID, or is not in proper syntax&quot;. The wording names the SuiteScript 1.0 object, but the same code comes up with <code>search.createFilter</code> in SuiteScript 2.x. Oracle&apos;s <a href={CREATE_FILTER} className={linkClass}>search.createFilter</a> page explains the two parts of a joined filter:
      </p>
      <DataTable
        label="The two parts of a joined search filter, from Oracle's createFilter page"
        headers={["Property", "What it holds", "Example"]}
        rows={parts}
      />

      <H2>Common causes</H2>
      <DataTable
        label="Common causes of SSS_INVALID_SRCH_FILTER_JOIN"
        headers={["Cause", "Example", "What to check"]}
        rows={causes}
        cardsOnPhone
      />

      <H2>Step 1: find the join in the Records Browser</H2>
      <p>
        Open the <a href={RECORDS_BROWSER} className={linkClass}>SuiteScript Records Browser</a> and pick the record type you are searching, not the record you are joining to. Its Search Joins table lists every join ID it supports. Then open the joined record and check that your field is in its Search Filters table.
      </p>

      <H2>Step 2: fix the filter</H2>
      <p>This filter fails because the join is a label, not an ID:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Search filter that uses a label as the join and throws SSS_INVALID_SRCH_FILTER_JOIN">
        <code>{badCode}</code>
      </pre>
      <p>With the join ID it works, and the same filter can be written as a filter expression:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Search filter with a valid join ID, and the same filter as a filter expression">
        <code>{goodCode}</code>
      </pre>

      <H2>Step 3: copy the join from a saved search</H2>
      <p>
        If you cannot find the right join, build the criteria in a saved search in the user interface, where only valid joins are offered. Save it, load it in a script, and log its <code>filterExpression</code>. The output shows the join IDs in the dotted form.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-invalid-srch-column-join" className={linkClass}>SSS_INVALID_SRCH_COLUMN_JOIN</Link>: the same problem in a search column.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-filter" className={linkClass}>SSS_INVALID_SRCH_FILTER</Link>: the filter&apos;s field or value is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-operator" className={linkClass}>SSS_INVALID_SRCH_OPERATOR</Link>: the operator does not suit the field.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
