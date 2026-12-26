import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("celigo-invalid-login-attempt");

export const metadata = getPostMetadata(post);

const DOCS = "https://docs.celigo.com/hc/en-us/articles";
const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";

const detailTable = [
  ["token_rejected", "The token is wrong, inactive, or made for another application. Create a new token"],
  ["permission_denied", "The user or role is inactive, or the role lacks token permissions"],
  ["consumer_key_refused", "The integration record is Blocked. Set its State to Enabled"],
  ["consumer_key_unknown", "NetSuite cannot find the integration record"],
  ["FeatureDisabled", "Token-based Authentication is not enabled in this account"],
  ["temporary_locked", "The user is locked out after five failed logins"],
];

const checklist = [
  ["Token Application", "integrator.io for a standard connection"],
  ["Token account", "Created in the same account the connection points to, after any sandbox refresh"],
  ["Token status", "Active, and its user and role are active"],
  ["Integration record", "Exists and is Enabled under Setup > Integration > Manage Integrations"],
  ["Role permissions", "Web Services, plus REST Web Services if flows use REST or SuiteQL"],
  ["Connection type", "Token-based authentication, not a password"],
];

const faqs = [
  {
    question: "Why does Celigo only say \"Invalid login attempt\"?",
    answer:
      "NetSuite sends back the same short message for many different login problems. The real reason is in the Detail column of the Login Audit Trail in NetSuite.",
  },
  {
    question: "Why did the connection break after a sandbox refresh?",
    answer:
      "Oracle says tokens are not copied to sandbox accounts, and that you must create new tokens in the sandbox after each refresh. The integration record can also be missing or disabled after a refresh.",
  },
  {
    question: "Which application should the token be created for?",
    answer:
      "For a standard Celigo connection, select integrator.io as the Application when you create the access token. Celigo says a token for any other application is refused with Invalid login attempt.",
  },
  {
    question: "The connection shows Online, but some requests fail. Why?",
    answer:
      "Celigo notes that a role without the REST Web Services permission can connect and show Online, while every REST and SuiteQL request fails with a 401 Invalid login attempt error.",
  },
];

export default function CeligoInvalidLoginPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Is your Celigo connection still offline?"
      ctaText="We check the token, role and integration record in NetSuite, get the connection working again, and make sure your flows can run."
      ctaButton="Send us the error"
      service={{
        href: "/services/celigo-netsuite-integration",
        label: "Celigo integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> &quot;Invalid login attempt&quot; means NetSuite refused the login that Celigo tried. Open the Login Audit Trail in NetSuite and read the Detail column to see the real reason. The usual causes are a token made for the wrong application, a sandbox refresh, a disabled integration record, or a role that is missing permissions.
      </p>

      <H2>What the error looks like</H2>
      <p>
        In Celigo, the message often reads like this one from a <a href="https://connective.celigo.com/t/netsuite-connection-issue-post-sandbox-refresh/6214" className={linkClass}>Celigo community thread</a>:
      </p>
      <pre className="overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed" tabIndex={0} aria-label="Example of the Invalid login attempt error in Celigo">
        <code>{`NetSuite returned statusCode 400, while expected status code is 200.
Please view Login Audit Trail in NetSuite for more details.
{"error" : {"code" : "USER_ERROR", "message" : "Invalid login attempt."}}`}</code>
      </pre>
      <p>
        The message itself does not say what is wrong. NetSuite returns the same words for many problems, so do not start changing settings before you know the reason.
      </p>

      <H2>Step 1: read the Login Audit Trail</H2>
      <p>
        Oracle calls the Detail column of the <a href={`${ORACLE}/section_1534941538.html`} className={linkClass}>Login Audit Trail</a> a good place to start troubleshooting token logins.
      </p>
      <ol>
        <li>Go to <strong>Setup &gt; Users/Roles &gt; User Management &gt; View Login Audit Trail</strong>.</li>
        <li>Check <strong>Use Advanced Search</strong>.</li>
        <li>On the <strong>Results</strong> subtab, add <strong>Detail</strong>, <strong>Token-based Access Token Name</strong> and <strong>Token-based Application Name</strong>.</li>
        <li>Click <strong>Submit</strong> and find the failed login at the time of the Celigo error.</li>
      </ol>

      <H2>What the Detail column means</H2>
      <DataTable
        label="Login Audit Trail detail messages and what they mean"
        headers={["Detail", "Meaning and fix"]}
        rows={detailTable}
      />
      <p>
        These come from Oracle&apos;s <a href={`${ORACLE}/subsect_156935170194.html`} className={linkClass}>list of token error messages</a>, which also covers rarer cases.
      </p>

      <H2>Cause 1: the token was made for the wrong application</H2>
      <p>
        When you create the access token in NetSuite, you choose an Application. For a standard Celigo connection it must be <strong>integrator.io</strong>. Celigo&apos;s <a href={`${DOCS}/360057498872-Set-up-a-manual-token-based-auth-connection-to-NetSuite`} className={linkClass}>manual token setup guide</a> says a token created for any other application is refused with Invalid login attempt and no further detail. The fix is to create the token again for integrator.io.
      </p>
      <p>
        The exception is a connection that uses an iClient, such as an integration app&apos;s own integration record. Then the token must be created for that application instead.
      </p>

      <H2>Cause 2: the sandbox was refreshed</H2>
      <p>
        This is one of the most common times the error appears. Oracle says tokens from production are <a href={`${ORACLE}/section_1534941538.html`} className={linkClass}>not copied to sandbox accounts</a>, and you must create new tokens in the sandbox each time it is refreshed. Then update the Celigo sandbox connection with the new token.
      </p>
      <p>
        The integration record can be affected too. In the same community thread, the integration records were missing after a refresh. Reinstalling the integrator.io bundle brought most of them back, and the connection for the integration apps worked once the NetSuite admin enabled the <strong>eTail Connectors (Token-Based Auth)</strong> integration record.
      </p>

      <H2>Cause 3: the integration record is blocked or missing</H2>
      <p>
        Go to <strong>Setup &gt; Integration &gt; Manage Integrations</strong> and open the record the connection uses. If its State is Blocked, Oracle says to change it to Enabled and save. If the record is missing, the bundle or integration app that creates it may need to be installed again.
      </p>

      <H2>Cause 4: the role is missing permissions</H2>
      <p>
        The token&apos;s role decides what Celigo can do. Celigo&apos;s <a href={`${DOCS}/115000368671-NetSuite-connection-prerequisites`} className={linkClass}>connection prerequisites</a> list the permissions a non-administrator role needs, including <strong>Web Services</strong> and <strong>View Login Audit Trail</strong>. SuiteTalk (Web Services) and SuiteScript must also be enabled under Setup &gt; Company &gt; Enable Features.
      </p>
      <p>
        One case is easy to miss. Celigo notes that a role without <strong>REST Web Services</strong> can connect and show Online, but every REST and SuiteQL request then fails with a 401 Invalid login attempt error.
      </p>
      <p>
        In OneWorld accounts, check the role&apos;s subsidiary restrictions as well. Celigo says a restriction that is too narrow does not cause a login error. Instead, lookups find no match and lists come back empty.
      </p>

      <H2>Cause 5: an old connection still uses a password</H2>
      <p>
        Older connections that sign in with an email and password can fail after a password change. Celigo&apos;s <a href="https://connective.celigo.com/t/faq-how-do-i-fix-the-invalid-login-credentials-error-after-updating-my-password-in-netsuite/1495" className={linkClass}>answer for this case</a> is to move the connection to token-based authentication, because NetSuite requires two-factor authentication for highly privileged roles.
      </p>

      <H2>Quick checklist</H2>
      <DataTable
        label="Checklist for a Celigo NetSuite connection"
        headers={["Check", "What it should be"]}
        rows={checklist}
      />

      <H2>When you need a developer</H2>
      <ul>
        <li>The connection works, but flows fail with permission errors on certain records.</li>
        <li>You need a custom role with only the access the flows need, not an administrator role.</li>
        <li>After a sandbox refresh, integration apps still will not connect.</li>
        <li>Scripts or RESTlets in NetSuite that the flows call also stopped working.</li>
      </ul>

      <H2>Related reading</H2>
      <p>
        Once the connection is back, other errors may show up in the flows. See <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>Common Celigo NetSuite Errors and How to Fix Them</Link> and <Link href="/blogs/celigo-record-has-been-changed" className={linkClass}>how to fix the Record has been changed error</Link>.
      </p>
      <p>
        Building your own integration instead of using Celigo? Our guide to <Link href="/blogs/netsuite-invalid-login-attempt" className={linkClass}>INVALID_LOGIN_ATTEMPT in RESTlets, REST and SOAP</Link> covers signing, nonces, timestamps and OAuth 2.0 tokens.
      </p>
    </ArticleLayout>
  );
}
