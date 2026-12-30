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

const post = getBlogPost("netsuite-unique-cust-id-reqd");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const AUTO_NUMBERS_IMPORT = `${ORACLE}/section_N452342.html`;
const SET_AUTO_NUMBERS = `${ORACLE}/section_N252198.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const related = [
  ["UNIQUE_CUST_ID_REQD", "A customer record with this ID already exists. You must enter a unique customer ID for each record you create."],
  ["UNIQUE_CUST_EMAIL_REQD", "A customer record with this email address already exists. You must enter a unique customer email address for each record you create."],
  ["UNIQUE_CONTACT_NAME_REQD", "Contact names must be unique."],
];

const autoNumbers = [
  ["Off", "The Customer ID you send is used, so two customers with the same ID clash"],
  ["On, Allow Override off", "Oracle says ID values in a CSV file are ignored and NetSuite assigns its own number"],
  ["On, Allow Override on", "Oracle says ID values can be imported, so duplicates can clash again"],
];

const upsertCode = `// Find the customer by external ID before creating one
const findCustomer = (externalId) => {
  const results = search.create({
    type: search.Type.CUSTOMER,
    filters: [['externalid', 'anyof', externalId]],
    columns: ['internalid']
  }).run().getRange({ start: 0, end: 1 });
  return results.length ? results[0].id : null;
};

const existingId = findCustomer('shop-' + order.customerId);
const customer = existingId
  ? record.load({ type: record.Type.CUSTOMER, id: existingId })
  : record.create({ type: record.Type.CUSTOMER });

customer.setValue({ fieldId: 'externalid', value: 'shop-' + order.customerId });
customer.setValue({ fieldId: 'companyname', value: order.companyName });
customer.save();`;

const faqs = [
  {
    question: "What does UNIQUE_CUST_ID_REQD mean?",
    answer:
      "You tried to create a customer with a Customer ID that another customer already has. Oracle's error list gives the message “A customer record with this ID already exists. You must enter a unique customer ID for each record you create.”",
  },
  {
    question: "Why does my integration hit it on the same customer every day?",
    answer:
      "It is creating the customer instead of finding the existing one. Match the customer first, best on an external ID that comes from the other system, and update the record if it exists. Only create a new customer when no match is found.",
  },
  {
    question: "Do auto-generated numbers stop this error?",
    answer:
      "They can. Oracle says that with auto-generated numbering on and Allow Override off, ID values in a CSV import are ignored and NetSuite assigns its own numbers. With Allow Override on, your IDs are used, so duplicates can still clash.",
  },
  {
    question: "What is UNIQUE_CUST_EMAIL_REQD?",
    answer:
      "Its partner error. Oracle's message says a customer record with this email address already exists. The fix is the same: find the existing customer by email or external ID before creating one.",
  },
  {
    question: "How do I find the customer that already has the ID?",
    answer:
      "Search customers on the ID from the error in the global search, or run a customer saved search with a filter on the ID or Name field. Include inactive customers in the search, because they do not show in most lists.",
  },
];

export default function UniqueCustIdReqdPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Duplicate customers from your integration?"
      ctaText="Send us the flow and a sample error. We set up matching on external ID or email, so customers are updated instead of created twice."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">UNIQUE_CUST_ID_REQD</code> means you tried to create a customer with a Customer ID another customer already has. Usually an integration or import is creating the customer again instead of updating it. Match on external ID first and update the existing record, or let auto-generated numbers assign the ID.
      </p>

      <Diagram
        name="unique-cust-id-reqd-fixes"
        alt="UNIQUE_CUST_ID_REQD: stop creating duplicates. The integration creates the customer twice: search on external ID first, then update. Two sources send the same customer ID: add a source prefix, or let NetSuite number it. A CSV import adds customers that exist: use Update, keyed on external ID. Auto-generated numbers are on: do not send an ID, or turn on Allow Override. The error is about the email: UNIQUE_CUST_EMAIL_REQD, match on email first."
        caption="Find before you create. Based on Oracle's error list and auto-generated numbers pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1162 }}
      />

      <H2>What Oracle says about UNIQUE_CUST_ID_REQD</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has three related &quot;unique&quot; errors:
      </p>
      <DataTable
        label="Unique value errors for customers and contacts in Oracle's error list"
        headers={["Code", "Oracle's message"]}
        rows={related}
        cardsOnPhone
      />

      <H2>Why it happens</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>The integration always creates.</strong> An order sync creates a customer for every order, so the second order from the same buyer fails.</li>
        <li><strong>Two sources use the same IDs.</strong> Two web stores both start their customer numbers at 1001.</li>
        <li><strong>An import adds instead of updating.</strong> A CSV import set to Add runs on customers that already exist.</li>
        <li><strong>An inactive customer has the ID.</strong> It does not show in most lists, so check inactive records too when you search.</li>
      </ul>

      <H2>Fix 1: find the customer before you create it</H2>
      <p>
        Give every customer an external ID from the source system and look it up first. Update the record if it exists, create one only if it does not:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that searches for a customer by external ID and updates it, or creates one if none is found">
        <code>{upsertCode}</code>
      </pre>
      <p>
        A prefix such as <code>shop-</code> keeps IDs from different sources apart. In SOAP and REST web services, an upsert keyed on external ID does the same in one call. Integration tools such as Celigo have a lookup step for this.
      </p>

      <H2>Fix 2: let NetSuite number customers</H2>
      <p>
        With auto-generated numbering on, NetSuite assigns each customer its own number (Setup &gt; Company &gt; Auto-Generated Numbers, see Oracle&apos;s <a href={SET_AUTO_NUMBERS} className={linkClass}>Set Auto-Generated Numbers</a>). Oracle&apos;s page on <a href={AUTO_NUMBERS_IMPORT} className={linkClass}>auto-generated numbers during imports</a> explains how it affects the IDs you send:
      </p>
      <DataTable
        label="How auto-generated numbering affects customer IDs you import, according to Oracle"
        headers={["Auto-generated numbering", "What happens to the ID you send"]}
        rows={autoNumbers}
        cardsOnPhone
      />
      <p>
        Oracle also recommends the external ID as the key for matching records during updates when auto-generated numbering is on.
      </p>

      <H2>Fix 3: imports</H2>
      <p>
        For a CSV import of customers that may already exist, use Update or Add or Update, keyed on external ID. See our guide to <Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link> for how to read the error file.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-dup-entity" className={linkClass}>DUP_ENTITY</Link>: duplicate detection found a matching entity.</li>
        <li><Link href="/blogs/netsuite-rcrd-dsnt-exist" className={linkClass}>RCRD_DSNT_EXIST</Link>: the record you tried to update does not exist.</li>
        <li><Link href="/services/shopify-netsuite-integration" className={linkClass}>Shopify NetSuite integration</Link>: how we set up customer and order sync.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
