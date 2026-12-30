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

const post = getBlogPost("suitecommerce-extensions");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const DEVELOP_EXTENSIONS = `${ORACLE}/chapter_1519429344.html`;
const ANATOMY = `${ORACLE}/article_161858972640.html`;
const SET_UP_TOOLS = `${ORACLE}/section_1518824336.html`;
const GET_STARTED = `${ORACLE}/section_162584169250.html`;
const DEVELOP = `${ORACLE}/section_1520797970.html`;
const DEPLOY = `${ORACLE}/section_1510870586.html`;
const BEST_PRACTICES = `${ORACLE}/section_164633548113.html`;
const API_COMPONENTS = `${ORACLE}/section_163215257564.html`;

const parts = [
  ["Entry point", "The JavaScript file that runs when the extension loads. Every JavaScript file is an AMD module (RequireJS and almond)."],
  ["Views", "Tell the site how to build part of a page. Use SCView on SuiteCommerce and SCA 2020.2 or later, Backbone.View on older SCA."],
  ["Templates", "Handlebars files (.tpl) that hold the HTML. No raw JavaScript inside."],
  ["Models", "The data layer between the page and NetSuite. Use SCModel on 2020.1 or later."],
  ["SuiteScript services", "Server code that works like a REST endpoint for the extension. SuiteScript 1.0 and 2.0 services are both possible."],
  ["Manifest", "manifest.json: what the extension contains, its version and which products and versions it supports."],
];

const faqs = [
  {
    question: "What is a SuiteCommerce extension?",
    answer:
      "A package of JavaScript, SuiteScript, configuration JSON, templates and Sass that adds or changes what a SuiteCommerce site does. It is deployed to NetSuite and switched on for a domain with the Manage Extensions wizard.",
  },
  {
    question: "What is the difference between a theme and an extension?",
    answer:
      "A theme changes how the site looks: templates, Sass and assets. An extension changes what the site does: new features, checkout rules, data from NetSuite or other systems. A domain has one active theme and can have several active extensions.",
  },
  {
    question: "Can I use extensions on SuiteCommerce Advanced?",
    answer:
      "Yes, on Aconcagua and later, and Oracle calls it a best practice. On Kilimanjaro and older versions the Extensibility API is not available, so you customize with the SCA developer tools or migrate to a newer release first.",
  },
  {
    question: "Why does my extension not show after deploying?",
    answer:
      "Deploying only uploads the files to the File Cabinet. Nothing changes on the site until you activate the extension for a domain, and the activation finishes. After that, clear the cache and check again.",
  },
  {
    question: "Do extensions survive a SuiteCommerce upgrade?",
    answer:
      "That is their main benefit. Extensions that use the Extensibility API, and do not touch core modules, are designed to keep working across releases. Extensions that extend or wrap core modules are the ones that usually break.",
  },
];

export default function SuiteCommerceExtensionsPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Need a SuiteCommerce extension built?"
      ctaText="Tell us what the extension should do and which SuiteCommerce version you are on. We build it with the Extensibility API, test it, and hand over the code."
      ctaButton="Discuss your extension"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development services",
      }}
    >
      <p>
        <strong>Short answer:</strong> a SuiteCommerce extension is a package of JavaScript, SuiteScript, configuration, templates and Sass that adds a feature to a NetSuite web store. You build it with Oracle&apos;s extension developer tools and the Extensibility API, upload it with <code>gulp extension:deploy</code>, and then activate it for a domain. Extensions work on SuiteCommerce and on SuiteCommerce Advanced from Aconcagua onwards.
      </p>
      <p>
        This guide is based on Oracle&apos;s <a href={DEVELOP_EXTENSIONS} className={linkClass}>Develop Extensions</a> documentation. It covers when to use an extension, what is inside one, and how it gets from your computer to the live site.
      </p>

      <H2>Do you need an extension, a theme or a customization?</H2>
      <p>
        Oracle&apos;s first <a href={BEST_PRACTICES} className={linkClass}>best practice</a> is to configure before you customize. Many changes can be made with settings on the website setup record, the configuration record or Site Management Tools. Configured features keep Oracle&apos;s support and testing, so check them first.
      </p>
      <Diagram
        name="suitecommerce-extensions-which-way"
        alt="Choosing how to change a SuiteCommerce store. If a built-in feature or setting already does it, configure it. If only the look changes, build or edit a theme. For new behaviour such as checkout rules, data or integrations, build an extension with the Extensibility API. On SuiteCommerce Advanced, if the API does not reach the code you need, customize with the SCA developer tools. On SCA Kilimanjaro or older there are no extensions: use the SCA tools or migrate first."
        caption="Which way to change your store. Based on Oracle's Develop Extensions and best practices pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1177 }}
      />
      <p>
        On SuiteCommerce Advanced, Oracle&apos;s <a href={DEVELOP} className={linkClass}>Develop Your Extension</a> page sets out the rule by version. From Aconcagua onwards extensions are the best practice. If you need JavaScript, SuiteScript or configuration objects that the API does not expose, you use the SCA developer tools instead. Kilimanjaro and older versions have no Extensibility API at all. Our <Link href="/blogs/suitecommerce-customization" className={linkClass}>SuiteCommerce customization guide</Link> compares all four ways in more detail, and our <Link href="/blogs/suitecommerce-theme-development" className={linkClass}>theme development guide</Link> covers the design side.
      </p>

      <H2>What is inside a SuiteCommerce extension?</H2>
      <p>
        Oracle&apos;s <a href={ANATOMY} className={linkClass}>Anatomy of an Extension</a> lists the usual files. A baseline extension created with the developer tools contains most of them:
      </p>
      <DataTable
        label="Files in a SuiteCommerce extension"
        headers={["Part", "What it does"]}
        rows={parts}
        cardsOnPhone
      />
      <p>
        The extension talks to the site through the <a href={API_COMPONENTS} className={linkClass}>Extensibility API components</a>, such as PDP for the product page, Cart, Checkout, Layout and Environment. Many components fire &quot;before&quot; events that can be cancelled. For example, an extension can check a quantity or a promotion code and stop the change if it is not valid.
      </p>

      <H2>How to build and deploy an extension, step by step</H2>
      <p>These steps follow Oracle&apos;s <a href={GET_STARTED} className={linkClass}>Get Started with Extensions</a> and <a href={SET_UP_TOOLS} className={linkClass}>Set Up Extension Developer Tools</a> pages:</p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>
          <strong>Check what is installed.</strong> You need SuiteCommerce or SuiteCommerce Advanced, the SuiteCommerce Extension Management SuiteApp, Node.js and Gulp.js.
        </li>
        <li>
          <strong>Download the developer tools.</strong> Go to <strong>Documents &gt; Files &gt; File Cabinet</strong> and open the SuiteBundles folder Oracle names in its setup page, download the ExtensionDevelopmentTools .zip, extract it and run <code>npm install</code>. Aconcagua and 2018.2 sites must use the 18.2.1 tools only. Oracle also recommends separate folders for sandbox and production, so you never deploy to the wrong account.
        </li>
        <li>
          <strong>Create a baseline extension</strong> with <code>gulp extension:create</code>. This gives you a working &quot;Hello World&quot; module, the folders and a manifest.
        </li>
        <li>
          <strong>Fetch the active theme</strong> with <code>gulp extension:fetch</code>. Oracle requires this before you can test locally or deploy.
        </li>
        <li>
          <strong>Write the feature</strong> in JavaScript, SuiteScript, JSON, templates and Sass, using the Extensibility API.
        </li>
        <li>
          <strong>Test on a local server</strong> with <code>gulp extension:local</code>. It rebuilds automatically when you save a file. Note that the extension must be deployed and activated once before local testing works.
        </li>
        <li>
          <strong>Deploy</strong> with <code>gulp extension:deploy</code>. The first time, you choose the website and enter the vendor, name, version (in the format dd.dd.dd), supported products and target versions.
        </li>
        <li>
          <strong>Activate</strong> the extension for a domain at <strong>Commerce &gt; Extensions &gt; Extension Manager</strong>.
        </li>
      </ol>

      <H2>What deploy does, and what it does not do</H2>
      <p>
        According to Oracle&apos;s <a href={DEPLOY} className={linkClass}>Deploy an Extension to NetSuite</a> page, <code>gulp extension:deploy</code> validates the code, copies it into a DeployDistribution folder and uploads it to the File Cabinet. <strong>Nothing is compiled or switched on at this point.</strong> Your change reaches the website only after you activate the extension for a domain. This is the most common reason for &quot;I deployed, but nothing changed&quot;. Our guide to an <Link href="/blogs/suitecommerce-extension-not-showing" className={linkClass}>extension not showing after activation</Link> covers the next checks.
      </p>
      <p>Three details from the same page that save time:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>The manifest is overwritten.</strong> Deploy rewrites manifest.json. If you edited it by hand, use <code>gulp extension:deploy --preserve-manifest</code>.
        </li>
        <li>
          <strong>Use the right role.</strong> Administrator and SCDeployer have the permissions to deploy. Other roles need the developer tool permissions added.
        </li>
        <li>
          <strong>Files go up in chunks</strong> of 80 by default. If a deploy fails part way, see our <Link href="/blogs/suitecommerce-gulp-deploy-errors" className={linkClass}>gulp deploy errors guide</Link>, which covers the chunk size fix and login errors.
        </li>
      </ul>

      <H2>How to keep an extension safe during upgrades</H2>
      <p>
        Oracle says extensions remove the &quot;version lock&quot; of SuiteCommerce Advanced, but only if they are written the right way. Its best practices list what to avoid:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Do not load core modules in <code>require()</code> or <code>define()</code>, extend them, wrap their methods or change their prototype.</li>
        <li>Use the SuiteCommerce classes, such as SCView and SCModel, instead of the plain Backbone modules.</li>
        <li>Read settings with the Environment component, not the global SC.Configuration.</li>
        <li>Do not extend extensions made by Oracle or other vendors. They can be switched off or changed at any time.</li>
        <li>Declare target versions in the manifest, so the extension is only installed where it is supported.</li>
      </ul>
      <p>
        If you are planning an upgrade, our <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>SuiteCommerce Advanced upgrade guide</Link> explains what to check in custom code and extensions before and after.
      </p>

      <H2>What extensions are usually built for</H2>
      <p>
        Extensions are the right tool when the store needs new behaviour that settings cannot give. Examples from our own work include live shipping rates in checkout, which we describe in our guide to <Link href="/blogs/shiphawk-live-rates-suitecommerce-checkout" className={linkClass}>ShipHawk rates in SuiteCommerce checkout</Link>, <Link href="/blogs/suitecommerce-preorders-backorders" className={linkClass}>preorders and backorders</Link> in the same cart, and a <Link href="/blogs/suitecommerce-gift-with-purchase" className={linkClass}>gift with purchase</Link>. You can read more on our <Link href="/case-studies" className={linkClass}>case studies</Link> page.
      </p>
      <p>
        Need an extension built? See our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer services</Link>.
      </p>
    </ArticleLayout>
  );
}
