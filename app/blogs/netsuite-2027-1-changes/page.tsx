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

const post = getBlogPost("netsuite-2027-1-changes");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const AUTH_NOTES = `${ORACLE}/section_158921905537.html`;

const changes = [
  ["NLAuth", "Integrations that log in with NLAuth stop working", "Existing integrations break"],
  ["Token-based authentication (TBA)", "New integrations can no longer use TBA, for SOAP, REST web services or RESTlets", "New work only. Existing TBA keeps working for now"],
  ["SOAP web services", "New SOAP integrations can no longer be built. Version 2020.1 is disabled", "New work, and integrations on 2020.1"],
  ["OAuth 2.0 PKCE", "New authorization code integrations must send PKCE parameters", "New work only"],
  ["2FA for all roles", "Turned on automatically for Employee, Vendor and Partner roles", "Users and service logins without 2FA"],
  ["SuiteScript 1.0", "Moves to support for critical issues only", "No break, but less help when something goes wrong"],
];

const checks = [
  {
    title: "NLAuth: the one that breaks running integrations",
    body: "NLAuth is the old way of calling a RESTlet with an email and password in the Authorization header. From 2027.1, every integration that uses it stops working. Search your own code, middleware and scheduled jobs for the text NLAuth or nlauth_account. Ask each vendor that calls your RESTlets how it logs in. Oracle notes that existing integrations using the IssueToken endpoint are not part of this change.",
  },
  {
    title: "TBA: no new integrations",
    body: "From 2027.1 you cannot create a new integration that uses token-based authentication. Existing TBA integrations keep working until support ends, which Oracle tentatively plans for 2028.2. The risk in 2027.1 is a project that plans to add a new TBA connection next year. Set new ones up on OAuth 2.0.",
  },
  {
    title: "SOAP: no new integrations, and old versions start to switch off",
    body: "New SOAP integrations cannot be built from 2027.1, because SOAP needs TBA. Existing SOAP integrations keep running if their version is still available, but version 2020.1 is disabled in 2027.1, and support narrows to the last version, 2025.2, in 2027.1 or 2027.2. Oracle's pages give both releases.",
  },
  {
    title: "PKCE: only for new OAuth 2.0 integrations",
    body: "If you build a new integration on the OAuth 2.0 authorization code flow, it must send PKCE parameters from 2027.1. Existing integrations without PKCE keep working. The client credentials (machine to machine) flow does not use an authorization code, so this does not apply to it.",
  },
  {
    title: "2FA: every Employee, Vendor and Partner role",
    body: "The Require 2FA for All Roles feature switches on automatically in 2027.1. Users who sign in with SAML single sign-on or OpenID Connect are not affected, because that login takes precedence. Check shared or service accounts that log in with a user name and password, and any tool that signs in as a person. Administrators can turn the feature off, but Oracle warns that this reduces security.",
  },
  {
    title: "SuiteScript 1.0: critical fixes only",
    body: "Nothing stops running in 2027.1, but SuiteScript 1.0 gets support for critical issues only. All scripts must use SuiteScript 2.1 by 2028.2. If you still run 1.0 scripts, 2027.1 is a good point to list them and plan the move.",
  },
];

const faqs = [
  {
    question: "What breaks in NetSuite 2027.1?",
    answer:
      "Integrations that log in with NLAuth stop working. New integrations can no longer use token-based authentication, so new SOAP integrations cannot be built either. SOAP version 2020.1 is disabled. Existing TBA, SOAP and OAuth 2.0 integrations without PKCE keep working.",
  },
  {
    question: "Will my existing TBA integration stop in 2027.1?",
    answer:
      "No. In 2027.1 only new TBA integrations are blocked. Oracle tentatively plans to end support for existing TBA integrations in 2028.2, excluding SuiteAnalytics Connect.",
  },
  {
    question: "Is 2FA required for all users in NetSuite 2027.1?",
    answer:
      "The Require 2FA for All Roles feature is enabled automatically for Employee, Vendor and Partner roles. It does not cover Customer Center roles, and users who log in with SAML SSO or OpenID Connect follow that login instead. Administrators can disable the feature.",
  },
  {
    question: "Do existing OAuth 2.0 integrations need PKCE in 2027.1?",
    answer:
      "No. PKCE is required for new integrations that use the authorization code grant flow. Existing integrations without PKCE remain functional.",
  },
  {
    question: "When is NetSuite 2027.1 released?",
    answer:
      "There is no single date. NetSuite upgrades accounts one by one. Your upgrade date is in the New Release portlet on your production home page, and your sandbox is upgraded within 7 days after production.",
  },
];

export default function NetSuite20271Post() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Not sure what 2027.1 means for your account?"
      ctaText="We check your integrations and scripts for NLAuth, TBA, SOAP and old SuiteScript, and fix what will break before the upgrade."
      ctaButton="Ask about your account"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> In NetSuite 2027.1, integrations that log in with NLAuth stop working. Apart from SOAP version 2020.1, which is switched off, that is the only change that breaks running integrations. New integrations can no longer use token-based authentication (TBA), so new SOAP integrations cannot be built, and new OAuth 2.0 integrations need PKCE. 2FA is switched on for all Employee, Vendor and Partner roles. Check for NLAuth first.
      </p>

      <H2>The six changes at a glance</H2>
      <p>
        These come from Oracle&apos;s <a href={AUTH_NOTES} className={linkClass}>authentication release notes</a>, its <a href={`${ORACLE}/article_2104046421.html`} className={linkClass}>SOAP removal FAQ</a> and its SuiteScript 2.1 timeline. Oracle can change them, so check before you plan.
      </p>
      <DataTable
        label="NetSuite 2027.1 changes"
        headers={["Area", "What changes in 2027.1", "Who is affected"]}
        rows={changes}
        cardsOnPhone
      />

      <Diagram
        name="netsuite-2027-1-checklist"
        alt="NetSuite 2027.1 checklist. Does anything call a RESTlet with NLAuth? It stops working: move it to OAuth 2.0. Planning a new TBA or SOAP integration? Not possible: use REST and OAuth 2.0. Building a new OAuth 2.0 authorization code integration? Add PKCE. Any user or service login without 2FA? Set up 2FA or SSO. Still running SuiteScript 1.0? Plan the move to 2.1."
        caption="Five questions to ask before your 2027.1 upgrade. Based on Oracle's release notes."
        desktop={{ width: 800, height: 584 }}
        mobile={{ width: 360, height: 976 }}
      />

      <H2>What to check for each change</H2>
      {checks.map((check) => (
        <div key={check.title} className="flex flex-col gap-2">
          <h3 className="font-heading text-[20px] font-bold text-[#12201F]">{check.title}</h3>
          <p>{check.body}</p>
        </div>
      ))}

      <H2>What does not change in 2027.1</H2>
      <ul>
        <li>Existing TBA integrations keep authenticating.</li>
        <li>Existing SOAP integrations on a version that is still available keep running.</li>
        <li>Existing OAuth 2.0 integrations without PKCE keep working.</li>
        <li>SuiteScript 1.0, 2.0 and 2.x scripts keep running.</li>
      </ul>
      <p>
        That makes 2027.1 a warning, not a deadline, for most accounts. The bigger date is 2028.2, when SOAP is removed, all scripts must use SuiteScript 2.1, and TBA support is planned to end.
      </p>

      <H2>When does NetSuite 2027.1 reach your account?</H2>
      <p>
        NetSuite upgrades accounts one by one, so there is no single release date. Oracle gives each account its own date. Here is where to find yours and how to prepare, from Oracle&apos;s <a href={`${ORACLE}/article_1120120832.html`} className={linkClass}>upgrade FAQ</a> and <a href={`${ORACLE}/section_4471776042.html`} className={linkClass}>Release Preview guide</a>.
      </p>
      <ul>
        <li><strong>Your upgrade date:</strong> shown in the New Release portlet on your production home page. If you do not see it, click Personalize on the home page and add New Release from the Standard Content tab.</li>
        <li><strong>Your current version:</strong> shown at the bottom of your home page.</li>
        <li><strong>Release Preview:</strong> an administrator requests it at Setup &gt; Company &gt; Release Preview. Oracle says it takes about 5 to 7 calendar days to create, and it ends on the day your production account is upgraded.</li>
        <li><strong>Sandbox:</strong> upgraded within 7 days after production. A sandbox refresh fails if it does not finish before the scheduled upgrade starts, so do not request one close to the date.</li>
        <li><strong>A different date:</strong> you can reschedule the upgrade with Customer-Scheduled Maintenance.</li>
      </ul>

      <H2>Where are the NetSuite 2027.1 release notes?</H2>
      <p>
        Oracle publishes the release notes for each version in the NetSuite Help Center, under What&apos;s New. Before a release, it first posts <a href={`${ORACLE}/chapter_N3859207.html`} className={linkClass}>Sneak Peeks</a>, which Oracle says are subject to change. The 2027.1 changes on this page come from Oracle&apos;s <a href={AUTH_NOTES} className={linkClass}>authentication notes</a>, which are already published. Check the full release notes again when your Release Preview is ready.
      </p>

      <H2>A simple order of work</H2>
      <ol>
        <li><strong>Before the upgrade:</strong> find and replace every NLAuth login.</li>
        <li><strong>Before the upgrade:</strong> make sure admins and shared accounts can pass 2FA.</li>
        <li><strong>From now on:</strong> build every new integration on REST or RESTlets with OAuth 2.0 and PKCE.</li>
        <li><strong>During 2027:</strong> move SOAP and TBA integrations, oldest SOAP version first.</li>
        <li><strong>During 2027:</strong> move SuiteScript 1.0 scripts to 2.1, then 2.0 and 2.x.</li>
      </ol>
      <p>
        Test each change in your Release Preview account when it is available. OAuth 2.0 authorizations are not copied to Release Preview or sandbox accounts, so set them up there before you test.
      </p>

      <H2>Guides for each step</H2>
      <ul>
        <li><Link href="/blogs/netsuite-tba-to-oauth-2" className={linkClass}>Moving from TBA to OAuth 2.0</Link></li>
        <li><Link href="/blogs/netsuite-oauth-2-invalid-grant" className={linkClass}>Fixing OAuth 2.0 invalid_grant errors</Link></li>
        <li><Link href="/blogs/netsuite-soap-to-rest-migration" className={linkClass}>NetSuite SOAP to REST migration</Link></li>
        <li><Link href="/blogs/find-scripts-not-on-suitescript-2-1" className={linkClass}>How to find scripts that are not on SuiteScript 2.1</Link></li>
        <li><Link href="/blogs/suitescript-1-0-upgrade-same-file" className={linkClass}>Upgrading a SuiteScript 1.0 script in the same file</Link></li>
      </ul>
    </ArticleLayout>
  );
}
