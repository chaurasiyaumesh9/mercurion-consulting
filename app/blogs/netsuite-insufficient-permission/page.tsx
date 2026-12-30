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

const post = getBlogPost("netsuite-insufficient-permission");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const EXECUTE_AS_ROLE = `${ORACLE}/chapter_N2997500.html`;
const ROLE_SCRIPT_TYPES = `${ORACLE}/article_1212112429.html`;
const RUN_AS_ADMIN = `${ORACLE}/bridgehead_N2997678.html`;
const CLIENT_ROLES = `${ORACLE}/section_1512507167.html`;
const CLIENT_SEARCH = `${ORACLE}/section_0525064552.html`;
const RESTLET_AUTH = `${ORACLE}/section_N2971402.html`;

const messagesTable = [
  ["You need the '...' permission to access this page", "The role is missing a permission. The message names it"],
  ["You need a higher level of the '...' permission", "The role has the permission, but at View instead of Edit, or similar"],
  ["The restrictions on your role deny you access to this record", "Subsidiary, department, class or location restrictions on the role"],
  ["You do not have permissions to set a value for element ...", "The field is read-only, a feature is off, or the field works only on create or only on update"],
  ["You must have 'Transactions -> Fulfill Sales Orders' edit permission to fulfill sales orders", "A specific transaction permission is missing"],
  ["You are not allowed to approve your own transactions", "An approval rule, not a missing permission"],
  ["This folder does not exist or you do not have permission to access this folder", "File Cabinet folder access"],
];

const roleTable = [
  ["Client script", "The logged-in user's role"],
  ["User event, Suitelet, portlet, mass update, workflow action", "The Execute as Role set on the deployment"],
  ["A script triggered by another script", "The role of the script that triggered it"],
  ["RESTlet called from an outside system", "The role in the token or OAuth 2.0 setup"],
];

const faqs = [
  {
    question: "What does INSUFFICIENT_PERMISSION mean in a NetSuite script?",
    answer:
      "The role the script runs with is not allowed to do what the script tried. The rest of the message usually names the missing permission or the restriction, so read it first.",
  },
  {
    question: "Which role does my SuiteScript run as?",
    answer:
      "Client scripts use the logged-in user's role. User event scripts, Suitelets, portlets, mass updates and workflow action scripts use the Execute as Role set on the deployment, where Current User means the user's own role. A script triggered by another script runs with the first script's role.",
  },
  {
    question: "Should I set Execute as Role to Administrator?",
    answer:
      "Only when the script truly needs full access. Oracle says to use Administrator sparingly. A custom role with just the permissions the script needs is safer.",
  },
  {
    question: "Why does a script work for admins but fail for other users?",
    answer:
      "It is probably running with the user's own role: a client script, or a deployment set to Current User. Admins have every permission, so they never see the error. Test with the role your users actually have.",
  },
  {
    question: "Why does my RESTlet return INSUFFICIENT_PERMISSION?",
    answer:
      "A RESTlet called from outside NetSuite runs with the role used to authenticate, such as the role in the token or OAuth 2.0 setup. Add the missing permission to that role, not to your own.",
  },
];

export default function InsufficientPermissionPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script blocked by permissions?"
      ctaText="Send us the full error and the script. We find which role it runs with and fix the role or the deployment, without handing out Administrator."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">INSUFFICIENT_PERMISSION</code> means the role your script runs with is not allowed to do what it tried. First find which role that is: the user&apos;s own role, the deployment&apos;s Execute as Role, or the integration&apos;s role. Then add the permission named in the message to that role, or run the script with a role that has it.
      </p>

      <H2>Read the full message first</H2>
      <p>
        INSUFFICIENT_PERMISSION is one code with many messages. Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> has dozens under this code, and the message tells you what is wrong. These are some of the ones you meet in scripts:
      </p>
      <DataTable
        label="Common INSUFFICIENT_PERMISSION messages and what they mean"
        headers={["Message (shortened)", "What it usually means"]}
        rows={messagesTable}
        cardsOnPhone
      />
      <p>
        A related code, INSUFFICIENT_FLD_PERMISSION, appears when a script or search reads a field the role is not allowed to see.
      </p>

      <H2>Which role is your script running as?</H2>
      <p>
        This is the question that solves most cases. A script does not always run as the person who triggered it.
      </p>
      <DataTable
        label="Which role a SuiteScript runs with"
        headers={["Script", "Runs with"]}
        rows={roleTable}
        fitOnPhone
      />
      <p>
        Sources: Oracle&apos;s pages on <a href={EXECUTE_AS_ROLE} className={linkClass}>executing scripts using a specific role</a>, <a href={ROLE_SCRIPT_TYPES} className={linkClass}>script types that support Execute as Role</a>, <a href={CLIENT_ROLES} className={linkClass}>client script role restrictions</a> and <a href={RESTLET_AUTH} className={linkClass}>RESTlet authentication</a>.
      </p>
      <Diagram
        name="insufficient-permission-roles"
        alt="INSUFFICIENT_PERMISSION: whose role is it? Client script: it runs with the logged-in user's role; give the role access, or move the lookup to a Suitelet set to a role that has it. User event, Suitelet, portlet, mass update, workflow action: check Execute as Role on the deployment; Current User means the user's own role. A script started by another script: it runs with the first script's role, not its own deployment setting. RESTlet or other integration: it runs with the role in the token or OAuth 2.0 setup; add the permission to that role. The message names a permission or restriction: add that permission, or adjust the subsidiary, department, class or location restriction."
        caption="Find the role first, then fix that role. Based on Oracle's SuiteScript role and permission pages."
        desktop={{ width: 800, height: 711 }}
        mobile={{ width: 360, height: 1255 }}
      />

      <H2>Fix 1: give the right role the permission</H2>
      <p>
        Once you know the role, add the permission the message names, at the level it needs (View, Create, Edit or Full). Go to Setup &gt; Users/Roles &gt; Manage Roles, edit the role, and add it on the Permissions subtab. If the message is about restrictions, check the role&apos;s subsidiary, department, class and location settings.
      </p>
      <p>
        Change a custom role, not a standard one, and give only what the script needs.
      </p>

      <H2>Fix 2: set Execute as Role on the deployment</H2>
      <p>
        For user event scripts, Suitelets, portlets, mass updates and workflow action scripts, the deployment has an <strong>Execute as Role</strong> field. Choose a role with the permissions the script needs, and the script uses that role no matter who triggers it. Current User means the script uses the logged-in user&apos;s role.
      </p>
      <p>
        Oracle allows <a href={RUN_AS_ADMIN} className={linkClass}>Administrator</a> here but says to use it sparingly, because it gives unrestricted access. A custom role built for the script is the safer choice.
      </p>
      <p>
        One catch: when one script triggers another, the second script runs with the first script&apos;s role, not with its own deployment setting. If a user event fails only when a scheduled job or another script saves the record, this is often why.
      </p>

      <H2>Fix 3: client scripts need a different approach</H2>
      <p>
        Client scripts always use the user&apos;s own role, so Execute as Role does not help. Oracle&apos;s example is a sales order form that looks up the sales rep&apos;s email: it works for an administrator and fails for a role that cannot view employee records.
      </p>
      <p>
        Oracle suggests a few ways out: give the users the access, rewrite the script to use only records they can see, move the logic to a user event script with a suitable role, or have the client script call a <a href={CLIENT_SEARCH} className={linkClass}>Suitelet that runs the search</a> with a role that has access. If you use the Suitelet route, return only the fields the page needs.
      </p>

      <H2>Fix 4: RESTlets and integrations</H2>
      <p>
        A RESTlet called from another system runs with the role used to authenticate, for example the role in the token or OAuth 2.0 setup. Add the permission to that integration role. If you are changing how the integration logs in, note Oracle&apos;s dates: TBA for RESTlets ends in 2028.2 and user credentials end in 2027.1. See <Link href="/blogs/netsuite-tba-to-oauth-2" className={linkClass}>moving from TBA to OAuth 2.0</Link>.
      </p>

      <H2>Test with the real role</H2>
      <p>
        Most permission errors are missed because the developer tests as Administrator. Log in with the role your users have, or set the deployment status to Testing so it runs only for you and the selected role, as Oracle suggests.
      </p>

      <H2>Related SuiteScript errors</H2>
      <ul>
        <li><Link href="/blogs/netsuite-feature-disabled" className={linkClass}>FEATURE_DISABLED</Link>: the feature itself is turned off in the account.</li>
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: a required value is missing.</li>
        <li><Link href="/blogs/netsuite-rcrd-dsnt-exist" className={linkClass}>RCRD_DSNT_EXIST</Link>: no record with that ID for that type.</li>
        <li><Link href="/blogs/netsuite-rcrd-locked-by-wf" className={linkClass}>RCRD_LOCKED_BY_WF</Link>: a workflow has locked the record.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-col" className={linkClass}>SSS_INVALID_SRCH_COL</Link>: a search column is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-sublist-operation" className={linkClass}>SSS_INVALID_SUBLIST_OPERATION</Link>: a sublist line operation is not allowed.</li>
      </ul>
    </ArticleLayout>
  );
}
