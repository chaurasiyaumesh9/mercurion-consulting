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

const post = getBlogPost("netsuite-sss-invalid-scriptlet-id");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const DEPLOYMENT_FIELDS = `${ORACLE}/bridgehead_1524082857.html`;
const URL_ERRORS = `${ORACLE}/bridgehead_1524084097.html`;
const WITHOUT_LOGIN = `${ORACLE}/bridgehead_1524083777.html`;
const RESOLVE_SCRIPT = `${ORACLE}/section_4358672433.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const resolveCode = `// Build the Suitelet URL at runtime instead of typing it
const suiteletUrl = url.resolveScript({
  scriptId: 'customscript_order_form',
  deploymentId: 'customdeploy_order_form',
  returnExternalUrl: false   // true only for Available Without Login
});`;

const urlRows = [
  ["Internal URL, Testing, user in the audience", "Runs"],
  ["Internal URL, Testing, user not in the audience", "Runs"],
  ["Internal URL, Released, user not in the audience", "You do not have privileges to view this page."],
  ["Internal URL, Released, user in the audience", "Runs"],
  ["External URL, Testing", "You are not allowed to go directly to this page."],
  ["External URL, Released, Online Form User selected", "Runs"],
  ["External URL, Released, Online Form User not selected", "You do not have privileges to view this page."],
];

const faqs = [
  {
    question: "What does SSS_INVALID_SCRIPTLET_ID mean in NetSuite?",
    answer:
      "NetSuite could not run the Suitelet the URL points to. Oracle's message is 'That Suitelet is invalid, disabled, or no longer exists.'",
  },
  {
    question: "How do I get the right Suitelet URL?",
    answer:
      "Open the script deployment and copy its URL, or build it in code with url.resolveScript, using the script ID and the deployment ID.",
  },
  {
    question: "Why does the Suitelet work for me but not for other users?",
    answer:
      "That is usually a different error. Oracle's table shows that with the status Released, users outside the deployment's audience get 'You do not have privileges to view this page.'",
  },
  {
    question: "Why does the external URL say 'You are not allowed to go directly to this page'?",
    answer:
      "Oracle's table shows that message when the external URL is used while the deployment status is Testing. Set it to Released and select the Online Form User role in External Roles.",
  },
];

export default function InvalidScriptletIdPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Suitelet still not opening?"
      ctaText="Send us the error and the URL. We check the deployment, the audience and the code that builds the link."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_SCRIPTLET_ID</code> means the URL points to a Suitelet NetSuite cannot run: the script or deployment ID in it is wrong, the deployment is not active, or it was deleted. Copy the URL from the current deployment, check that <strong>Deployed</strong> is ticked, and build URLs in code with <code>url.resolveScript</code> instead of typing them.
      </p>

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> gives the message &quot;That Suitelet is invalid, disabled, or no longer exists.&quot; The three words map to three checks: the IDs in the URL (invalid), the deployment&apos;s Deployed box (disabled) and whether the script and deployment still exist.
      </p>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-sss-invalid-scriptlet-id-fix"
        alt="SSS_INVALID_SCRIPTLET_ID: what to check. If the URL was typed or copied by hand, build it with url.resolveScript. If the deployment Deployed box is cleared, check it and save the deployment. If the script or deployment was deleted, find the current script and deploy IDs. If the URL came from another account, IDs and domains differ: resolve at runtime. If you get a privileges error instead, check Status and the Audience subtab."
        caption="What to check for SSS_INVALID_SCRIPTLET_ID. Based on Oracle's Suitelet deployment pages."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1124 }}
      />

      <H2>Check 1: the IDs in the URL</H2>
      <p>
        A Suitelet URL carries a <code>script</code> and a <code>deploy</code> parameter. If either one does not match an existing script and deployment, the Suitelet is invalid. This often happens with links saved in emails, saved searches, custom fields or another script, after a script was redeployed or moved from a sandbox. Build the link at runtime instead:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Building a Suitelet URL with url.resolveScript">
        <code>{resolveCode}</code>
      </pre>
      <p>
        Oracle&apos;s <a href={RESOLVE_SCRIPT} className={linkClass}>url.resolveScript</a> page also recommends finding these URLs at runtime, because account domains differ.
      </p>

      <H2>Check 2: the deployment is active</H2>
      <p>
        Oracle&apos;s <a href={DEPLOYMENT_FIELDS} className={linkClass}>Suitelet deployment fields</a> page says the <strong>Deployed</strong> box shows whether the deployment is active, and must be checked for the script to run. Someone may have cleared it while testing, or a deployment may have been copied without it.
      </p>

      <H2>Check 3: the script still exists</H2>
      <p>
        If the script or deployment was deleted and created again, it has new IDs, and every old link breaks. Search for the old <code>customdeploy</code> ID in your scripts, saved searches and email templates, and replace the links.
      </p>

      <H2>A different message? Check the audience</H2>
      <p>
        When the Suitelet exists but the user may not run it, NetSuite shows a different message. Oracle&apos;s page on <a href={URL_ERRORS} className={linkClass}>errors related to the Available Without Login URL</a> sums it up:
      </p>
      <DataTable
        label="Suitelet URL, deployment status, audience and result"
        headers={["URL, status and audience", "Result"]}
        rows={urlRows}
      />
      <p>
        To use the external URL, tick <a href={WITHOUT_LOGIN} className={linkClass}>Available Without Login</a>, set the status to Released, and select Online Form User in External Roles. Oracle notes that only some SuiteScript APIs work without a login, and that data in these Suitelets is less secure.
      </p>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-invalid-url" className={linkClass}>SSS_INVALID_URL</Link>: an https call got a URL that is not complete.</li>
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: the role running the script is not allowed to do this.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
