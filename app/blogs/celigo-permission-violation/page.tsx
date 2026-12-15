import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("celigo-permission-violation");

export const metadata = getPostMetadata(post);

const DOCS = "https://docs.celigo.com/hc/en-us/articles";
const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed";

const whereTable = [
  ["Export or lookup fails", "The role cannot run the saved search, or see the records in it"],
  ["Import fails on save", "The role cannot create or edit that record type"],
  ["Import fails only on some records", "A NetSuite script on the record needs access the role does not have"],
  ["No error, but lookups find nothing", "In OneWorld, the role is limited to some subsidiaries"],
];

const faqs = [
  {
    question: "Which role does Celigo use in NetSuite?",
    answer:
      "The role of the access token behind the connection. Every export, lookup and import runs with that role's permissions, so that is the role to fix.",
  },
  {
    question: "Should I just give the connection the Administrator role?",
    answer:
      "It usually stops the error, but it gives the integration full access to everything. Celigo documents the permissions a non-administrator role needs, so add the missing permission to a dedicated role instead.",
  },
  {
    question: "The error names a permission the role already has. Why?",
    answer:
      "Check the level. A role with View cannot create or edit. Also check whether a NetSuite script on the record is reading another record type, because the script runs with the same role.",
  },
  {
    question: "Why do lookups return nothing, with no error?",
    answer:
      "In OneWorld accounts, Celigo says a role limited to some subsidiaries cannot see records in the others. Lookups report no match instead of a permission error.",
  },
];

export default function CeligoPermissionViolationPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Still hitting permission errors?"
      ctaText="We set up a NetSuite role with the access your Celigo flows need, check the scripts that run on each record, and keep the integration away from full admin access."
      ctaButton="Send us the error"
      service={{
        href: "/services/celigo-netsuite-integration",
        label: "Celigo integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> &quot;Permission Violation: You need the &apos;...&apos; permission&quot; means the NetSuite role behind your Celigo connection is missing the permission named in the message. Add that permission, at the right level, to the token&apos;s role. If the role already has it, look for a NetSuite script on the record that needs access to something else.
      </p>

      <H2>What the error looks like</H2>
      <p>
        Celigo&apos;s guide to <a href={`${DOCS}/4415332748699-Review-request-and-response-errors-in-NetSuite`} className={linkClass}>reviewing NetSuite request and response errors</a> shows examples like these:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Examples of NetSuite permission errors in Celigo">
        <code>{`Failed to run saved search because Permission Violation:
You need the 'Lists -> Items' permission to access this page.

INSUFFICIENT_PERMISSION: Permission Violation: You need the
'Transactions -> Sales Order' permission to access this page.

INVALID_ROLE: Your role does not give you permission to view
this page.`}</code>
      </pre>
      <p>
        The good news is that the first two tell you exactly what is missing: the section and the permission, such as <strong>Lists &gt; Items</strong> or <strong>Transactions &gt; Sales Order</strong>.
      </p>

      <H2>Where the error comes from</H2>
      <DataTable
        label="Where Celigo permission errors come from"
        headers={["What you see", "Usual reason"]}
        rows={whereTable}
      />

      <H2>Step 1: find the role behind the connection</H2>
      <p>
        Celigo signs in to NetSuite with an access token, and the token belongs to one user and one role. Every flow on that connection runs with that role. Open the token in NetSuite, or check the Login Audit Trail, to see which role it is. Fixing a different role, such as your own, changes nothing for the flow.
      </p>

      <H2>Step 2: add the missing permission</H2>
      <p>
        Celigo&apos;s <a href={`${DOCS}/115000368671-NetSuite-connection-prerequisites`} className={linkClass}>connection prerequisites</a> give the steps and a full list of permissions for a non-administrator role:
      </p>
      <ol>
        <li>Go to <strong>Setup &gt; Users/Roles &gt; Manage Roles</strong>.</li>
        <li>Find the role and select <strong>Customize</strong>.</li>
        <li>On the <strong>Permissions</strong> tab, open the section named in the error, such as Transactions or Lists.</li>
        <li>Add the permission and set the level. Celigo&apos;s list sets most transaction and list permissions to <strong>Full</strong>.</li>
        <li>Save, then retry the failed records.</li>
      </ol>
      <p>
        Check the level, not only the name. A role that can only view sales orders still fails when the flow tries to create or update one.
      </p>

      <H2>When a NetSuite script causes it</H2>
      <p>
        Sometimes the role has the permission for the record Celigo is saving, but the import still fails. A user event script on that record may be reading or changing another record type, and it runs with the same role.
      </p>
      <p>
        Oracle gives this kind of case as an example: a script that runs after a sales order is saved and needs to read employee records that many roles cannot access. Oracle&apos;s fix is to set <strong>Execute as Role</strong> on the script deployment to <a href={`${ORACLE}/bridgehead_N2997678.html`} className={linkClass}>Administrator</a>, under Customization &gt; Scripting &gt; Script Deployments. Oracle also warns to use this sparingly, because the Administrator role gives unrestricted access.
      </p>
      <p>
        So you have two options: add the extra permission to the connection&apos;s role, or change how the script runs. Which is safer depends on what the script does. Test either change in a sandbox first.
      </p>

      <H2>No error, but records are missing</H2>
      <p>
        In NetSuite OneWorld, a role can also be limited by subsidiary. Celigo&apos;s prerequisites explain that a custom role defaults to the user&apos;s own subsidiary. A connection that moves from Administrator to a custom role can test online and then find no items, customers or orders from other subsidiaries.
      </p>
      <p>
        This shows up as empty lookups, not as a permission error, and raising permissions to Full does not change it. Set the role&apos;s Subsidiary Restrictions to cover every subsidiary the integration works in. Celigo notes that NetSuite applies the change after the user signs out and in again.
      </p>

      <H2>Why not just use Administrator?</H2>
      <p>
        Giving the connection the Administrator role usually makes the error go away. It also lets the integration read and change anything in your account. Celigo documents how to run the connection without administrator access, and a dedicated role makes it clear what the integration can touch.
      </p>

      <H2>When you need a developer</H2>
      <ul>
        <li>The error comes from a script, and nobody knows what the script does.</li>
        <li>You want a role with only the access the flows need, not Full on everything.</li>
        <li>Fixing one permission keeps revealing the next one.</li>
        <li>Flows work in sandbox but fail in production, or the other way round.</li>
      </ul>

      <H2>Related reading</H2>
      <p>
        If the connection cannot sign in at all, see <Link href="/blogs/celigo-invalid-login-attempt" className={linkClass}>how to fix Celigo Invalid login attempt</Link>. For field errors on import, see <Link href="/blogs/celigo-invalid-field-value" className={linkClass}>how to fix the Celigo Invalid Field Value error</Link>.
      </p>
    </ArticleLayout>
  );
}
