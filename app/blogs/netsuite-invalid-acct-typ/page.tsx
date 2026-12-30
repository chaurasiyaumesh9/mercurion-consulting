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

const post = getBlogPost("netsuite-invalid-acct-typ");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const TYPES = `${ORACLE}/section_3947502870.html`;
const CREATING = `${ORACLE}/section_N1440518.html`;
const CHANGES = `${ORACLE}/section_N1442743.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messages = [
  ["Invalid account type [ {1} ].", "The type sent is not one NetSuite accepts."],
  ["There is no account of type: {1}", "The account needs an account of that type, and there isn't one."],
  ["The account and its parent have different account type.", "The parent account (Subaccount of) is of another type."],
  ["You cannot change an account to or from A/R or A/P", "Accounts Receivable and Accounts Payable types can't be switched."],
];

const types = [
  ["Accounts Receivable, Bank, Deferred Expense, Fixed Asset, Other Asset, Other Current Asset, Unbilled Receivable", "Asset", "Debit"],
  ["Cost of Goods Sold, Expense, Other Expense", "Expense", "Debit"],
  ["Equity", "Equity", "Credit"],
  ["Income, Other Income", "Income", "Credit"],
  ["Accounts Payable and other liability types", "Liability", "Credit"],
];

const checkCode = `// Check the type of the account and its parent before you save
const acct = record.create({ type: record.Type.ACCOUNT });
acct.setValue({ fieldId: 'accttype', value: 'Expense' });
acct.setValue({ fieldId: 'acctname', value: 'Shipping supplies' });

const parentType = search.lookupFields({
  type: search.Type.ACCOUNT, id: parentId, columns: ['type'],
}).type[0]?.value;

if (parentType !== 'Expense') throw new Error('Parent must be an Expense account, not ' + parentType);
acct.setValue({ fieldId: 'parent', value: parentId });
acct.save();`;

const faqs = [
  {
    question: "What does INVALID_ACCT_TYP mean in NetSuite?",
    answer:
      "Something is wrong with an account's type. Oracle's error list gives four messages: an invalid account type, no account of the needed type, an account whose parent has a different type, and a change to or from A/R or A/P.",
  },
  {
    question: "Why does “The account and its parent have different account type” appear?",
    answer:
      "Oracle's Creating Accounts page says a child account must be of the same type as its parent. For example, you can't choose Accounts Payable, a liability, as the parent of an expense account. Choose a parent of the same type in the Subaccount of field.",
  },
  {
    question: "Can I change an account's type in NetSuite?",
    answer:
      "Only in some cases. Oracle says you can't change the type of an account that has posting or non-posting transactions, such as a sales order or revenue commit, and the error list says you can't change an account to or from A/R or A/P. Create a new account of the right type instead.",
  },
  {
    question: "What does “There is no account of type” mean?",
    answer:
      "The transaction or setup needs an account of a type your chart of accounts doesn't have, such as an Accounts Receivable or Bank account. Create one of that type at Lists > Accounting > Accounts > New, or pick a different account in the field.",
  },
  {
    question: "Where can I see NetSuite's account types?",
    answer:
      "Oracle's Account Types page lists them with their category (asset, expense, equity, income or liability) and normal balance (debit or credit).",
  },
];

export default function InvalidAcctTypPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Account errors from your imports?"
      ctaText="Send us the error and what you are importing. We map accounts to the right types and fix the setup so records post."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> INVALID_ACCT_TYP means there is a problem with an account&apos;s type. The four Oracle messages are: the type sent is not valid, there is no account of the needed type, the account and its parent have different types, or you tried to change an account to or from A/R or A/P. Use a parent of the same type, create a new account of the right type, and send type values NetSuite has.
      </p>

      <Diagram
        name="invalid-acct-typ-fixes"
        alt="INVALID_ACCT_TYP: what is wrong with the account. Invalid account type: send a type NetSuite has, such as Bank or Expense. There is no account of type: create that account, or pick another field. Account and its parent have different types: choose a parent of the same type. You cannot change an account to or from A/R or A/P: create a new account instead. Account already has transactions: its type can't change, make a new one."
        caption="Match the message to the fix. Based on Oracle's error list and chart of accounts pages."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1132 }}
      />

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has these messages for INVALID_ACCT_TYP:
      </p>
      <DataTable
        label="INVALID_ACCT_TYP messages in Oracle's error list and what each means"
        headers={["Oracle's message", "What it means"]}
        rows={messages}
        cardsOnPhone
      />

      <H2>NetSuite account types</H2>
      <p>
        Oracle&apos;s <a href={TYPES} className={linkClass}>Account Types</a> page says each account must have a type, and each type has a category and a normal balance:
      </p>
      <DataTable
        label="NetSuite account types with category and normal balance, from Oracle's Account Types page"
        headers={["Account types", "Category", "Normal balance"]}
        rows={types}
        cardsOnPhone
      />

      <H2>The rules behind the error</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Same type as the parent:</strong> <a href={CREATING} className={linkClass}>Oracle says</a> a child account must be of the same type as its parent account.
        </li>
        <li>
          <strong>No type change with transactions:</strong> <a href={CHANGES} className={linkClass}>Oracle says</a> you can&apos;t change the type of an account that has posting or non-posting transactions, such as a sales order or revenue commit.
        </li>
        <li>
          <strong>No change to or from A/R or A/P:</strong> from the error list. Create a new account instead and make the old one inactive if it is no longer used.
        </li>
      </ul>

      <H2>Fix it in imports and scripts</H2>
      <p>
        When you import a chart of accounts, import parents before children and check each child has its parent&apos;s type. In scripts, check the parent&apos;s type before you set it:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Script that checks the parent account's type before creating a subaccount">
        <code>{checkCode}</code>
      </pre>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link>: such as an invalid account reference key on a transaction.</li>
        <li><Link href="/blogs/netsuite-invalid-sub" className={linkClass}>INVALID_SUB</Link>: the account&apos;s subsidiaries don&apos;t fit the record.</li>
        <li><Link href="/blogs/netsuite-trans-unbalncd" className={linkClass}>TRANS_UNBALNCD</Link>: debits and credits don&apos;t add up.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
