import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-ai-connector-permissions");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";

const permissionTable = [
  ["MCP Server Connection", "Always"],
  ["Log in using OAuth 2.0 Access Tokens", "Always"],
  ["REST Web Services", "To create, read and update records with the MCP Standard Tools SuiteApp"],
  ["Access to the records themselves", "For each record type the assistant should see or change"],
];

const problemTable = [
  ["You cannot connect as an administrator", "Administrator roles and roles with full permissions are blocked"],
  ["You cannot connect with a custom role", "Check for Log in using Access Tokens. It must be the OAuth 2.0 one"],
  ["It says connected, but the connector is disconnected", "The URL has no /all at the end, or the SuiteApp is not installed"],
  ["Connected, but there are no tools", "The SuiteApp is missing, or the role cannot use it"],
  ["Too Many Requests", "The account reached its concurrency limit"],
];

const faqs = [
  {
    question: "Can I use the NetSuite AI Connector with the Administrator role?",
    answer:
      "No. Oracle blocks Administrator roles and roles with full permissions. Create a custom role, or use an existing role that is not an administrator.",
  },
  {
    question: "Can the AI assistant see all our NetSuite data?",
    answer:
      "No. It works with the permissions of the role you connect with. If the role cannot see payroll, the assistant cannot see it through the connector.",
  },
  {
    question: "Does the NetSuite AI Connector cost extra?",
    answer:
      "Oracle says the connector service is not a paid feature and the MCP Standard Tools SuiteApp is free. You may need a paid plan for the AI assistant.",
  },
  {
    question: "Can I check what the AI assistant did in NetSuite?",
    answer:
      "Yes. Open the integration record and its Execution Log. It shows the time, user, status and request. Oracle keeps these entries for 21 days in production and 7 days in sandbox.",
  },
];

export default function AiConnectorPermissionsPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Need help connecting a tool to NetSuite?"
      ctaText="We work on NetSuite roles, integration records and custom scripts for systems that read and write NetSuite data."
      ctaButton="Discuss your integration"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integrations",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> The role needs two permissions: <strong>MCP Server Connection</strong> and <strong>Log in using OAuth 2.0 Access Tokens</strong>. It cannot be an Administrator role. Add REST Web Services if the assistant should work with records, and give the role access only to the data it needs.
      </p>

      <H2>What the NetSuite AI Connector does</H2>
      <p>
        The NetSuite AI Connector Service lets an AI assistant, such as Claude or ChatGPT, work with your NetSuite data through a standard called MCP. You ask a question in plain language, and the assistant uses tools installed in your account to find the answer or change a record.
      </p>
      <p>
        What it can do depends on two things: the tools you install and the role you connect with. The role is your main control, so plan it before you connect anything.
      </p>

      <H2>Step 1: turn on the features</H2>
      <p>
        Go to <strong>Setup &gt; Company &gt; Enable Features</strong>, open the SuiteCloud subtab, and enable <strong>Server SuiteScript</strong> and <strong>OAuth 2.0</strong>. If you plan to use Oracle&apos;s free MCP Standard Tools SuiteApp, enable <strong>REST Web Services</strong> as well. These come from Oracle&apos;s <a href={`${ORACLE}/section_0714080625.html`} className={linkClass}>list of requirements</a>.
      </p>

      <H2>Step 2: create a role for it</H2>
      <p>
        We suggest a separate role, not one that people already use for daily work. It is easier to limit and easier to switch off. Go to <strong>Setup &gt; Users/Roles &gt; Manage Roles</strong>, and add these:
      </p>
      <DataTable
        label="Permissions a role needs for the NetSuite AI Connector"
        headers={["Permission", "When you need it"]}
        rows={permissionTable}
      />
      <p>
        The first two are under <strong>Permissions &gt; Setup</strong>. Watch the second one. NetSuite also has a permission called Log in using Access Tokens, without &quot;OAuth 2.0&quot;, and that one does not work here.
      </p>

      <H2>Step 3: start with read access</H2>
      <p>
        At first, set the record permissions to <strong>View</strong>. Let people ask about orders, stock and customers, and see how good the answers are. Move to Create or Edit later, one record type at a time, when there is a clear reason.
      </p>
      <p>
        Oracle&apos;s <a href={`${ORACLE}/article_9002708453.html`} className={linkClass}>risk guidance</a> explains why this matters. An assistant can produce wrong information, and hidden text in a document or web page can try to give it instructions. NetSuite cannot prevent that inside the assistant, but a role that can only view records limits the damage.
      </p>

      <H2>Step 4: connect and test</H2>
      <ol>
        <li>Log in to NetSuite with the new role, not as an administrator.</li>
        <li>Add the NetSuite connector in the AI assistant, with your account&apos;s <a href={`${ORACLE}/section_0714082142.html`} className={linkClass}>server URL</a>.</li>
        <li>Approve the access request.</li>
        <li>Ask for something the role can see, and check the answer in NetSuite.</li>
        <li>Ask for something the role should not see, and confirm that it fails.</li>
      </ol>

      <H2>When the connection does not work</H2>
      <p>
        Oracle&apos;s <a href={`${ORACLE}/article_4160616848.html`} className={linkClass}>connector FAQ</a> covers the usual setup problems. In short:
      </p>
      <DataTable
        label="NetSuite AI Connector problems and their usual cause"
        headers={["What you see", "What to check"]}
        rows={problemTable}
      />
      <p>
        The last one affects more than the assistant. The connector shares its limit with your other integrations, so heavy use can cause errors there too. See <Link href="/blogs/netsuite-sss-request-limit-exceeded" className={linkClass}>how the NetSuite request limit works</Link>.
      </p>

      <H2>Before you roll it out</H2>
      <ul>
        <li>Decide which AI assistants are allowed, and write it down.</li>
        <li>Read the assistant&apos;s data policy. Data sent to it leaves NetSuite.</li>
        <li>Be careful with health data. Oracle says the service has not been assessed for HIPAA and must not be used for protected health information unless you have confirmed that it meets your obligations.</li>
        <li>Review the Execution Log often at the start.</li>
      </ul>
    </ArticleLayout>
  );
}
