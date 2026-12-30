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

const post = getBlogPost("netsuite-invalid-script-deployment-id");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const REQUEST_RESTLET = `${ORACLE}/section_159139340774.html`;
const REQUEST_SUITELET = `${ORACLE}/section_44162330742.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const errors = [
  ["INVALID_SCRIPT_DEPLOYMENT_ID_1", "options.deploymentId does not reference a valid deployment for the script"],
  ["SSS_INVALID_SCRIPT_ID_1", "options.scriptId does not reference a RESTlet (for requestRestlet) or a Suitelet (for requestSuitelet)"],
  ["SSS_MISSING_REQD_ARGUMENT", "options.scriptId or options.deploymentId is not given (and options.body, for requestRestlet)"],
];

const params = [
  ["options.scriptId", "The internal ID or the script ID of the script record", "A number for the internal ID, a string such as customscript_order_sync for the script ID"],
  ["options.deploymentId", "The script ID of the script deployment record", "A string such as customdeploy_order_sync"],
];

const badCode = `// Throws INVALID_SCRIPT_DEPLOYMENT_ID_1
https.requestRestlet({
  scriptId: 'customscript_order_sync',
  deploymentId: 1234,                 // internal ID of the deployment: not accepted
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ id: orderId })
});`;

const goodCode = `// Both IDs as script IDs: the same in sandbox and production
https.requestRestlet({
  scriptId: 'customscript_order_sync',
  deploymentId: 'customdeploy_order_sync',
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ id: orderId })
});`;

const faqs = [
  {
    question: "What does INVALID_SCRIPT_DEPLOYMENT_ID_1 mean?",
    answer:
      "Oracle's https.requestRestlet and https.requestSuitelet pages say it is thrown when options.deploymentId does not reference a valid deployment for the script. Either the ID is wrong, or the deployment does not belong to the script you named.",
  },
  {
    question: "Should deploymentId be a number or a string?",
    answer:
      "A string. Oracle describes options.deploymentId as the script ID of the script deployment record, such as customdeploy_order_sync. options.scriptId can be a number (the internal ID) or a string (the script ID).",
  },
  {
    question: "What is SSS_INVALID_SCRIPT_ID_1?",
    answer:
      "Its partner error. Oracle says it is thrown when options.scriptId does not reference a RESTlet script (for requestRestlet) or a Suitelet script (for requestSuitelet). Check that you are calling the right method for the script type.",
  },
  {
    question: "Why does it work in sandbox but not in production?",
    answer:
      "Internal IDs often differ between accounts, and a deployment created by hand in sandbox may not exist in production. Use script IDs, which you control, and check that the script and its deployment were moved to the account, for example with SDF.",
  },
  {
    question: "Does the deployment need any settings?",
    answer:
      "Check that the deployment record is the one for that script, that it is deployed, and that its status and audience let the calling user's role run it. A deployment that the role cannot use will not behave as you expect.",
  },
];

export default function InvalidScriptDeploymentIdPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="RESTlet calls failing between scripts?"
      ctaText="Send us the scripts and the error. We check the IDs, deployments and roles, and make the calls work the same in sandbox and production."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">INVALID_SCRIPT_DEPLOYMENT_ID_1</code> means <code>https.requestRestlet</code> or <code>https.requestSuitelet</code> got a deployment ID that is not a valid deployment for that script. Pass the deployment&apos;s script ID as a string, such as <code>customdeploy_order_sync</code>, pair it with the right script, and check the deployment exists in the account you are running in.
      </p>

      <Diagram
        name="invalid-script-deployment-id-fixes"
        alt="INVALID_SCRIPT_DEPLOYMENT_ID_1: check the IDs. You passed a number as deploymentId: use the deployment's script ID, customdeploy. The deployment belongs to a different script: pair it with that script's own script ID. The deployment is not deployed or is inactive: tick Deployed and check its status. SSS_INVALID_SCRIPT_ID_1 instead: the script ID is not a RESTlet or a Suitelet. It works in sandbox, not production: check the deployment exists in that account."
        caption="Most cases are a wrong ID or a wrong pair. Based on Oracle's https.requestRestlet and https.requestSuitelet pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1199 }}
      />

      <H2>What Oracle says about INVALID_SCRIPT_DEPLOYMENT_ID_1</H2>
      <p>
        Oracle lists the error on the pages for <a href={REQUEST_RESTLET} className={linkClass}>https.requestRestlet</a> and <a href={REQUEST_SUITELET} className={linkClass}>https.requestSuitelet</a>, with two related errors:
      </p>
      <DataTable
        label="Script and deployment ID errors on Oracle's requestRestlet and requestSuitelet pages"
        headers={["Error", "Thrown when"]}
        rows={errors}
        cardsOnPhone
      />
      <p>The same pages say what each ID should be:</p>
      <DataTable
        label="What scriptId and deploymentId should hold, according to Oracle"
        headers={["Parameter", "Oracle's description", "Example"]}
        rows={params}
        cardsOnPhone
      />

      <H2>Step 1: pass the deployment&apos;s script ID</H2>
      <p>
        Open the script record, go to the Deployments subtab and open the deployment. Its ID field holds the script ID, such as <code>customdeploy_order_sync</code>. Pass that string, not the internal ID number in the URL:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="requestRestlet call with a number as the deployment ID, which throws INVALID_SCRIPT_DEPLOYMENT_ID_1">
        <code>{badCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="requestRestlet call with the script ID and deployment ID as strings">
        <code>{goodCode}</code>
      </pre>

      <H2>Step 2: check the pair</H2>
      <p>
        A deployment belongs to one script. If the script has several deployments, or you copied the IDs from another script, the pair may not match. Check that the deployment is listed on the Deployments subtab of the script you pass as <code>scriptId</code>.
      </p>

      <H2>Step 3: check the deployment itself</H2>
      <p>
        On the deployment record, check that Deployed is ticked, the status is right for how you use it, and the audience includes the role the calling script runs as. Oracle&apos;s requestRestlet page says the RESTlet runs with the same privileges as the calling script.
      </p>

      <H2>Step 4: check every account</H2>
      <p>
        Internal IDs often differ between sandbox and production, which is another reason to use script IDs. If the script works in sandbox only, check that the script and its deployment exist in production with the same script IDs, for example after an SDF deploy.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-authorization-header-not-allowed" className={linkClass}>SSS_AUTHORIZATION_HEADER_NOT_ALLOWED</Link>: an Authorization header was set on the same call.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-scriptlet-id" className={linkClass}>SSS_INVALID_SCRIPTLET_ID</Link>: a Suitelet URL points to a script NetSuite cannot run.</li>
        <li><Link href="/blogs/netsuite-sss-request-loop-detected" className={linkClass}>SSS_REQUEST_LOOP_DETECTED</Link>: the scripts call each other in a loop.</li>
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: a required option is missing.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
