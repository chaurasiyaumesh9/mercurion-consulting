import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-tba-to-oauth-2");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";

const dateTable = [
  ["2027.1", "No new TBA integrations for SOAP, REST web services or RESTlets. Existing ones keep working"],
  ["2028.2 (tentative)", "TBA support ends for existing integrations. SuiteAnalytics Connect is excluded"],
];

const flowTable = [
  ["A server job with no person involved, such as a nightly order sync", "Client credentials (machine to machine)"],
  ["An app where a user signs in and gives access", "Authorization code grant"],
];

const channelTable = [
  ["RESTlet or REST web services", "Keep the integration and change how it logs in"],
  ["SOAP web services", "Rebuild it on REST. SOAP does not work with OAuth 2.0"],
  ["A connector or app from a vendor", "Ask the vendor for its OAuth 2.0 version and date"],
];

const faqs = [
  {
    question: "Is NetSuite removing token-based authentication?",
    answer:
      "Yes. From NetSuite 2027.1 you cannot create new integrations that use it for SOAP, REST web services or RESTlets. Oracle plans to end support for existing ones later, tentatively in 2028.2.",
  },
  {
    question: "Will my current TBA integration stop working in 2027.1?",
    answer:
      "Not because of the TBA change. Existing integrations continue to work after 2027.1. Check SOAP integrations separately, because some older SOAP versions are disabled earlier.",
  },
  {
    question: "Can I use OAuth 2.0 with NetSuite SOAP web services?",
    answer:
      "No. SOAP web services need TBA. A SOAP integration has to move to REST web services, or to a RESTlet where REST does not cover the job.",
  },
  {
    question: "Does this affect Celigo?",
    answer:
      "Yes, if your NetSuite connection uses token-based authentication. Oracle names Celigo among the connectors that may need a new configuration or version. Check with Celigo which of your connections can use OAuth 2.0 before you change them.",
  },
];

export default function TbaToOauthPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Not sure which integrations use TBA?"
      ctaText="We list what connects to your NetSuite account, then help you move RESTlets, REST and SOAP integrations to OAuth 2.0."
      ctaButton="Discuss your integrations"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integrations",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> From NetSuite 2027.1 you cannot create new integrations with token-based authentication (TBA). Existing ones keep working for now, with support tentatively ending in 2028.2. List every integration that uses TBA, choose an OAuth 2.0 flow for each one, and test in a sandbox before you switch.
      </p>

      <H2>When TBA ends</H2>
      <p>
        These dates come from Oracle&apos;s <a href={`${ORACLE}/section_0525020842.html`} className={linkClass}>TBA end of support page</a>:
      </p>
      <DataTable
        label="NetSuite token-based authentication end of support dates"
        headers={["NetSuite release", "What changes"]}
        rows={dateTable}
      />
      <p>
        The first date matters even if your current integrations are fine. If you plan to connect a new warehouse, store or payment tool in 2027, ask now whether it supports OAuth 2.0.
      </p>

      <H2>Step 1: find what uses TBA</H2>
      <p>
        Start with the login history, because it shows what is really in use. Oracle suggests a <a href={`${ORACLE}/section_0525022007.html`} className={linkClass}>saved search on the Login Audit Trail</a>:
      </p>
      <ol>
        <li>In the criteria, set <strong>Token-based Access Token Name</strong> to is not empty.</li>
        <li>Add <strong>Date</strong>, and go back up to 12 months. This catches jobs that run once a quarter.</li>
        <li>In the results, add <strong>Token-based Application Name</strong> with the summary type Group.</li>
      </ol>
      <p>
        You get one line for each application. For each one, write down who owns it, whether it uses SOAP, REST or a RESTlet, and which role it uses.
      </p>

      <H2>Step 2: decide what each one needs</H2>
      <DataTable
        label="What to do with each type of NetSuite integration"
        headers={["Type of integration", "What to do"]}
        rows={channelTable}
      />
      <p>
        SOAP is the biggest job, because the login is only part of it. It also has its own end dates. See <Link href="/blogs/netsuite-soap-to-rest-migration" className={linkClass}>the SOAP to REST dates and steps</Link>, and do both changes in one project.
      </p>

      <H2>Step 3: choose the OAuth 2.0 flow</H2>
      <p>
        NetSuite has two flows, and Oracle says <a href={`${ORACLE}/section_0525032151.html`} className={linkClass}>which one fits</a>:
      </p>
      <DataTable
        label="Which NetSuite OAuth 2.0 flow to use"
        headers={["Your integration", "OAuth 2.0 flow"]}
        rows={flowTable}
      />
      <p>
        Most order, stock and customer syncs run without a person, so they need client credentials.
      </p>

      <H2>Step 4: set up client credentials</H2>
      <ol>
        <li>Go to <strong>Setup &gt; Company &gt; Enable Features</strong>, open the SuiteCloud subtab, and enable <strong>OAuth 2.0</strong>.</li>
        <li>Open the integration record under <strong>Setup &gt; Integration &gt; Manage Integrations</strong>. On the Authentication subtab, check <strong>Client Credentials (Machine to Machine) Grant</strong>.</li>
        <li>Create a certificate. Keep the private key with the system that connects to NetSuite.</li>
        <li>Go to <strong>Setup &gt; Integration &gt; Manage Authentication &gt; OAuth 2.0 Client Credentials (M2M) Setup</strong> and click Create New.</li>
        <li>Choose the entity, role and application, upload the public part of the certificate, and save.</li>
      </ol>
      <p>
        Then change the code that calls NetSuite. It now asks for an access token and sends that token with each request, in place of the signed TBA header.
      </p>

      <H2>Three things that catch people out</H2>
      <ul>
        <li><strong>The role.</strong> A TBA role does not always work as it is. The role needs the <strong>Log in using OAuth 2.0 Access Tokens</strong> permission. The TBA permission has a similar name.</li>
        <li><strong>Sandbox refresh.</strong> The client credentials setup is not copied between accounts, and <a href={`${ORACLE}/section_162686838198.html`} className={linkClass}>a sandbox refresh clears it</a>. Keep the steps written down.</li>
        <li><strong>Certificate expiry.</strong> When the certificate expires, the integration stops until you create a new mapping. Put the date in a shared calendar.</li>
      </ul>
      <p>
        Getting an invalid_grant error after the switch? See <Link href="/blogs/netsuite-oauth-2-invalid-grant" className={linkClass}>what NetSuite invalid_grant means and how to fix it</Link>. For everything else that changes in the same release, see <Link href="/blogs/netsuite-2027-1-changes" className={linkClass}>what will break in NetSuite 2027.1</Link>.
      </p>

      <H2>If you use Celigo</H2>
      <p>
        Oracle names Celigo, Boomi, MuleSoft and Informatica as connectors that may need a new configuration or a newer version. Do not delete a working TBA connection. First ask Celigo which of your connection types can use OAuth 2.0, then test a new connection with one flow in a sandbox.
      </p>
      <p>
        Include the integration apps and any custom RESTlets your flows call. If a connection fails during the change, see <Link href="/blogs/celigo-invalid-login-attempt" className={linkClass}>how to fix the Celigo invalid login attempt error</Link>.
      </p>

      <H2>Step 5: test, then switch</H2>
      <p>
        Move one integration at a time and watch the first runs closely. When you think everything has moved, prove it. On an integration record that you own, clear the boxes in the Token-based Authentication section and see if anything fails. Copy the Callback URL first, so you can turn TBA back on.
      </p>
      <p>
        Do this in a sandbox, or in a quiet hour that your team has agreed on. The integration stops as soon as you save.
      </p>
    </ArticleLayout>
  );
}
