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

const post = getBlogPost("suitecommerce-gulp-deploy-errors");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const TROUBLESHOOTING = `${ORACLE}/section_4404434060.html`;
const NODE_VERSIONS = `${ORACLE}/section_4183926623.html`;
const ROLES = `${ORACLE}/section_161004948870.html`;
const CUSTOM_ROLE = `${ORACLE}/subsect_161005120428.html`;
const TBA_UPDATES = `${ORACLE}/article_9132912150.html`;
const DEPLOY_PATCH = `${ORACLE}/section_159976491934.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const nodeTable = [
  ["SuiteCommerce and SuiteCommerce MyAccount", "20.10.0"],
  ["SuiteCommerce Advanced 2025.2 and 2026.a", "20.10.0"],
  ["SuiteCommerce Advanced 2022.2.1", "14.19.0"],
  ["SuiteCommerce Advanced 2021.1 to 2022.2", "12.21.x"],
  ["SuiteCommerce Advanced 2020.2", "12.16.x"],
  ["SuiteCommerce Advanced 2020.1", "12.14.x"],
  ["SuiteCommerce Advanced 2019.2", "10.16.x"],
  ["SuiteCommerce Advanced 2019.1", "10.15.x"],
  ["SuiteCommerce Advanced 2018.2", "8.11.4"],
  ["SuiteCommerce Advanced Aconcagua", "8.9.x LTS"],
  ["SuiteCommerce Advanced Kilimanjaro", "6.11.x"],
];

const errorTable = [
  ["startDeploy Errored: Cannot Read Property 'files' of Undefined", "A RESTlet upload ran out of governance units on a deep folder structure", "Lower chunk_size in gulp/config/config.json from the default 80"],
  ["Error INVALID_LOGIN_ATTEMPT Invalid login attempt", "The role used needs two-factor authentication", "Use token-based authentication with a role that can deploy"],
  ["Error INSUFFICIENT_PERMISSION You do not have privileges to view this page", "The role is on the employee, but not in the Audience of the RESTlet deployments", "Add the role to the deployment Audience"],
  ["Invalid Assignment Left-Hand Side (Vinson)", "Node.js and the installed xmlbuilder do not match", "Install xmlbuilder@11.0.0 in node_modules/xml2js"],
  ["TypeError: out.writeUint32LE is not a function (Vinson)", "Node.js and the font converter tools do not match", "Install ttf2woff@2.0.2 and ttf2eot@2.0.0"],
  ["gyp ERR! build error (Sass)", "An unsupported Node.js version for that release", "Use the Node.js version for your release"],
  ["You may not @extend an outer selector from within @media", "A node-sass version mismatch (Mont Blanc and later)", "Reinstall node-sass@3.4.1 and gulp-sass@2.1.0"],
  ["ENOSPC with gulp local", "Too many files to watch (UNIX)", "Raise fs.inotify.max_user_watches"],
  ["EMFILE with gulp local", "Too many open files (UNIX)", "ulimit -n 2048"],
];

const chunkCode = `// gulp/config/config.json (in your theme or extension tools)
{
  ...
  "chunk_size": 40
}`;

const faqs = [
  {
    question: "Which Node.js version do I need for SuiteCommerce developer tools?",
    answer:
      "It depends on the release. Oracle lists 20.10.0 for SuiteCommerce, SuiteCommerce MyAccount and SuiteCommerce Advanced 2025.2 and 2026.a. Older SuiteCommerce Advanced releases need older versions, down to 0.12.x for Denali. Use the most recent minor release of the version listed.",
  },
  {
    question: "How do I fix INVALID_LOGIN_ATTEMPT when deploying a SuiteCommerce extension?",
    answer:
      "Oracle says this happens when you deploy with a role that requires two-factor authentication. The developer tools use token-based authentication, so generate a token with a role that can fetch and deploy, such as Administrator, SCDeployer or a custom role with the same permissions.",
  },
  {
    question: "Why does gulp deploy say I do not have privileges?",
    answer:
      "According to Oracle, the role has deploy permissions on the employee record, but it is not in the Audience of the developer tools RESTlet script deployments. Add the role to those deployments.",
  },
  {
    question: "What does chunk_size do in SuiteCommerce developer tools?",
    answer:
      "It sets how many files each RESTlet request uploads to the File Cabinet. The default is 80. Lowering it helps when a theme or extension with deep folders runs out of units; raising it can speed up simple deployments.",
  },
  {
    question: "Are the gulp version mismatch and Git warnings a problem?",
    answer:
      "No. Oracle says both warnings are expected and do not cause problems with the developer tools.",
  },
];

export default function GulpDeployErrorsPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Deploy still failing?"
      ctaText="Send us the full gulp output and your SuiteCommerce release. We get your developer tools working and the change deployed."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> most SuiteCommerce gulp errors come from three things: the wrong Node.js version for your release, a role or token that cannot deploy, or a deployment that uploads too many files per request. Check Node.js first, then the role and token, then <code>chunk_size</code>. The table below maps each known error to Oracle&apos;s fix.
      </p>

      <H2>Step 1: check your Node.js version</H2>
      <p>
        The developer tools only work with the Node.js version for your release. Many odd errors (Sass build failures, syntax errors in packages, font tool errors) disappear once the version is right. These are the versions from Oracle&apos;s <a href={NODE_VERSIONS} className={linkClass}>Install Node.js</a> page:
      </p>
      <DataTable
        label="Supported Node.js versions for SuiteCommerce developer tools"
        headers={["Implementation", "Node.js"]}
        rows={nodeTable}
        fitOnPhone
      />
      <p>
        Older releases (Elbrus, Vinson, Mont Blanc, Denali) need Node.js 4.x or 0.12.x. If you work on several sites, a Node version manager saves a lot of time. Run <code>node -v</code> in the same terminal you run gulp from.
      </p>

      <H2>Known errors and their fixes</H2>
      <Diagram
        name="suitecommerce-gulp-errors-fixes"
        alt="SuiteCommerce gulp errors: what to do. Errors about node-sass, gyp or odd syntax: install the Node.js version Oracle lists for your release, then reinstall packages. INVALID_LOGIN_ATTEMPT: the role needs 2FA; use token-based authentication with Administrator, SCDeployer or a custom deploy role. INSUFFICIENT_PERMISSION during deploy: add the role to the Audience of the developer tools RESTlet deployments. startDeploy errored, cannot read property files: lower chunk_size in gulp/config/config.json from the default 80. ENOSPC or EMFILE with gulp local: raise the file watch or open file limit on the machine."
        caption="The five errors we see most. Based on Oracle's Troubleshooting the Developer Tools page."
        desktop={{ width: 800, height: 711 }}
        mobile={{ width: 360, height: 1277 }}
      />
      <p>
        The full list from Oracle&apos;s <a href={TROUBLESHOOTING} className={linkClass}>Troubleshooting the Developer Tools</a> page:
      </p>
      <DataTable
        label="SuiteCommerce developer tools errors, causes and fixes"
        headers={["Error", "Cause", "Fix"]}
        rows={errorTable}
        cardsOnPhone
      />

      <H2>startDeploy errored: lower chunk_size</H2>
      <p>
        gulp theme:deploy and gulp extension:deploy upload files through a RESTlet, and every RESTlet request has a governance limit. Files in deeply nested folders cost more units to upload. If one request tries to upload too many, it fails with the startDeploy error. Lower <code>chunk_size</code> so each request carries fewer files:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="chunk_size setting in config.json">
        <code>{chunkCode}</code>
      </pre>
      <p>
        Oracle notes the opposite works too: for a simple project, a higher value means fewer requests and a faster deploy.
      </p>

      <H2>Login and permission errors</H2>
      <p>
        Since NetSuite 2018.2, two-factor authentication is required, so the developer tools use token-based authentication for fetch and deploy. Generate the token with a role that has the right permissions. Oracle&apos;s <a href={ROLES} className={linkClass}>developer tool roles</a> page names Administrator and SCDeployer, or a <a href={CUSTOM_ROLE} className={linkClass}>custom role with fetch and deploy permissions</a>.
      </p>
      <p>
        If you get INSUFFICIENT_PERMISSION even with that role, the role is usually missing from the Audience of the developer tools RESTlet deployments. Oracle also notes that a role like SCDeployer must have the same permissions and be on the same script deployments as a custom role would. For permission errors in your own scripts, see <Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION in NetSuite scripts</Link>.
      </p>

      <H2>Older SuiteCommerce Advanced sites: two patches to know</H2>
      <ul>
        <li><strong>Token-based authentication update.</strong> Support for the NLAuth authorization header ended with SuiteCommerce and SuiteCommerce Advanced 2022.2.1. Oracle&apos;s <a href={TBA_UPDATES} className={linkClass}>TBA update for developer tools</a> lists the changes to <code>net.js</code>, a new integration record, a new .env file and a new token.</li>
        <li><strong>Deploy fails on 2019.2 and 2020.1.</strong> Oracle has a <a href={DEPLOY_PATCH} className={linkClass}>patch</a> for these two releases: a change to <code>handleOverrides</code> in the gulp files. It is fixed from 2020.2.</li>
      </ul>
      <p>
        If you keep patching tools on an old release, it may be time to look at <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>upgrading SuiteCommerce Advanced</Link> or <Link href="/blogs/suitecommerce-advanced-to-suitecommerce" className={linkClass}>moving to SuiteCommerce</Link>.
      </p>

      <H2>Warnings you can ignore</H2>
      <p>
        Oracle lists two messages that look like problems but are not: a gulp version mismatch warning (between your global gulp and the one the tools use) and warnings about Git from the Sass compiler. Both are expected.
      </p>

      <H2>Deployed, but the change does not show?</H2>
      <p>
        If gulp says it deployed and the site still looks the same, the problem is usually activation, not deployment. See <Link href="/blogs/suitecommerce-extension-not-showing" className={linkClass}>SuiteCommerce extension not showing</Link>.
      </p>
      <p>
        Stuck on a deploy for an SCA site? We work as a <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce Advanced developer</Link> for brands and NetSuite agencies.
      </p>
    </ArticleLayout>
  );
}
