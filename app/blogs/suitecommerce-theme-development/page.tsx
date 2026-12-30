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

const post = getBlogPost("suitecommerce-theme-development");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const DEVELOP_THEMES = `${ORACLE}/chapter_1519254879.html`;
const SET_UP_TOOLS = `${ORACLE}/section_1509997459.html`;
const BASE_THEME = `${ORACLE}/section_1556139021.html`;
const CREATE_THEME = `${ORACLE}/article_3162629949.html`;
const FETCH_THEME = `${ORACLE}/article_5110052337.html`;
const DEPLOY_THEME = `${ORACLE}/section_1498073418.html`;
const GENERAL_PRACTICES = `${ORACLE}/section_1503696962.html`;
const SASS_PRACTICES = `${ORACLE}/section_1500579362.html`;

const folders = [
  ["Modules", "One folder per area of the site, such as the header. Each has a Sass folder for styles and a Templates folder for HTML."],
  ["assets", "Fonts and images, such as icons and the favicon."],
  ["Skins", "Preset looks (JSON files) that an administrator can pick in Site Management Tools."],
  ["Overrides", "Your theme's changes to the templates and Sass of active extensions."],
  ["manifest.json", "The list of every template, Sass file and asset in the theme. Deploy updates it."],
];

const faqs = [
  {
    question: "What is a SuiteCommerce theme?",
    answer:
      "Oracle describes a theme as a special type of extension that controls a domain's design: HTML templates, Sass styles and assets such as fonts and images. Each domain has one active theme.",
  },
  {
    question: "What is the SuiteCommerce Base Theme?",
    answer:
      "The basic theme Oracle publishes as a managed SuiteApp. It follows Oracle's best practices, so it is the recommended starting point for a custom theme. You cannot overwrite it: your changes are deployed as a new theme.",
  },
  {
    question: "Should I use gulp theme:create or gulp theme:fetch?",
    answer:
      "Oracle prefers gulp theme:create. It makes a fallback theme that inherits from the Base Theme and picks up its updates when you reactivate. Use gulp theme:fetch when you need a full copy of the active theme, for example to add new templates or Sass files, which a fallback theme does not allow.",
  },
  {
    question: "Can I change the theme without a developer?",
    answer:
      "Partly. If the theme exposes Sass variables or skins, an administrator can change colours and similar styles in the Theme Skin Manager in Site Management Tools. Layout and template changes need the theme developer tools.",
  },
  {
    question: "Does a custom theme work on SuiteCommerce Advanced?",
    answer:
      "Yes, on Aconcagua and later, using the theme developer tools. Aconcagua and 2018.2 sites must use the 18.2.1 tools. Oracle notes that a theme built from a newer Base Theme release may not work on an older SCA release.",
  },
];

export default function SuiteCommerceThemeDevelopmentPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Need a SuiteCommerce theme built or fixed?"
      ctaText="Send us your design or the part of the site that needs to change. We build the theme with Oracle's developer tools, test it on a development domain, and hand over the code."
      ctaButton="Discuss your theme"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development services",
      }}
    >
      <p>
        <strong>Short answer:</strong> a SuiteCommerce theme controls how your NetSuite web store looks. It is made of Handlebars templates, Sass styles and assets. You build one with Oracle&apos;s theme developer tools, usually starting from the SuiteCommerce Base Theme. You test it with <code>gulp theme:local</code>, upload it with <code>gulp theme:deploy</code>, and then activate it for a domain.
      </p>
      <p>
        This guide follows Oracle&apos;s <a href={DEVELOP_THEMES} className={linkClass}>Develop Themes</a> documentation. It covers what a theme can change, the two ways to start one, the steps to deploy it, and the mistakes that cost time.
      </p>

      <H2>What can a SuiteCommerce theme change?</H2>
      <p>
        Oracle calls a theme &quot;a special type of extension&quot; that affects a domain&apos;s design: layouts and styles. A theme changes how things look. When the store needs to <em>do</em> something new, such as a checkout rule or data from another system, that is an extension. Our guide to <Link href="/blogs/suitecommerce-extensions" className={linkClass}>SuiteCommerce extensions</Link> covers that side.
      </p>
      <p>
        Not every design change needs code. If your theme exposes Sass variables or includes skins, an administrator can change colours and similar styles in the Theme Skin Manager in Site Management Tools. Our <Link href="/blogs/suitecommerce-customization" className={linkClass}>SuiteCommerce customization guide</Link> lists what you can change without a developer.
      </p>

      <H2>Which way to start your theme</H2>
      <Diagram
        name="suitecommerce-theme-which-way"
        alt="SuiteCommerce theme: which way to start? If only colours, fonts or button styles change, use a skin in the Theme Skin Manager in SMT. If you want Base Theme updates automatically, use gulp theme:create to make a fallback theme. If you need new templates or Sass files, fetch the active theme and build a full theme. If an extension does not match your design, override its files inside your theme. If you start from a published theme, it cannot be overwritten, so deploy a new theme."
        caption="Which way to start a SuiteCommerce theme. Based on Oracle's Develop Themes pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1124 }}
      />
      <p>Oracle describes two ways to create a custom theme:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong><code>gulp theme:create</code> (Oracle&apos;s preferred way).</strong> According to <a href={CREATE_THEME} className={linkClass}>Create a Custom Theme</a>, this makes a &quot;fallback&quot; theme that inherits from the Base Theme. You only keep the files you change. Everything else comes from the Base Theme, so you get its updates by reactivating your theme. Two limits: you cannot add new templates or Sass files (use an extension for that), and the assets folder is all or nothing.
        </li>
        <li>
          <strong><code>gulp theme:fetch</code>.</strong> This downloads the active theme as a full copy to build on. Oracle&apos;s <a href={FETCH_THEME} className={linkClass}>Fetch Active Theme Files</a> page warns that it clears your local Workspace folder first, so commit or back up your work before you run it.
        </li>
      </ul>

      <H2>What is inside a theme?</H2>
      <p>
        Oracle&apos;s <a href={BASE_THEME} className={linkClass}>Anatomy of the Base Theme</a> shows the folders you get when you fetch the Base Theme:
      </p>
      <DataTable
        label="Folders and files in a SuiteCommerce theme"
        headers={["Folder or file", "What it holds"]}
        rows={folders}
        cardsOnPhone
      />
      <p>
        Fetching also downloads the templates and Sass of every active extension into <code>Workspace/Extras</code>. Do not edit those files. To change how an extension looks, copy its files into your theme&apos;s Overrides folder instead.
      </p>

      <H2>How to build and deploy a theme, step by step</H2>
      <p>These steps follow Oracle&apos;s <a href={SET_UP_TOOLS} className={linkClass}>Set Up Theme Developer Tools</a> and <a href={DEPLOY_THEME} className={linkClass}>Deploy a Theme to NetSuite</a> pages:</p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>
          <strong>Check what is installed:</strong> SuiteCommerce or SuiteCommerce Advanced, the SuiteCommerce Extension Manager, the SuiteCommerce Base Theme SuiteApp, Node.js and Gulp.js.
        </li>
        <li>
          <strong>Download the theme developer tools</strong> from the SuiteBundles folder in <strong>Documents &gt; Files &gt; File Cabinet</strong> (Oracle names the folder on its setup page), extract them and run <code>npm install</code>. Each theme needs its own copy of the tools, and Oracle recommends separate copies for sandbox and production.
        </li>
        <li>
          <strong>Create or fetch the theme</strong> with <code>gulp theme:create</code> or <code>gulp theme:fetch</code>, as above.
        </li>
        <li>
          <strong>Edit the templates and Sass</strong> in the Modules folder. To change the header logo, for example, Oracle points to the header module&apos;s Sass file.
        </li>
        <li>
          <strong>Test locally</strong> with <code>gulp theme:local</code>.
        </li>
        <li>
          <strong>Deploy</strong> with <code>gulp theme:deploy</code>. The first time, you enter the vendor, a theme name, a version (dd.dd.dd), the supported products and target versions. NetSuite then creates an extension record for the theme.
        </li>
        <li>
          <strong>Activate</strong> the theme for a domain at <strong>Commerce &gt; Extensions &gt; Extension Manager</strong>. Try it on a development domain before production.
        </li>
      </ol>
      <p>
        Like extensions, a deployed theme does nothing until it is activated. If you deployed and see no change, our guide to <Link href="/blogs/suitecommerce-extension-not-showing" className={linkClass}>changes not showing after activation</Link> covers the checks, and <Link href="/blogs/suitecommerce-gulp-deploy-errors" className={linkClass}>gulp deploy errors</Link> covers failed deploys.
      </p>

      <H2>Best practices that save time</H2>
      <p>From Oracle&apos;s <a href={GENERAL_PRACTICES} className={linkClass}>general</a> and <a href={SASS_PRACTICES} className={linkClass}>Sass</a> best practices for themes:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Keep the folder structure.</strong> If you add a new Sass file, declare it in manifest.json and in the right entry point: shopping.scss, myaccount.scss or checkout.scss.</li>
        <li><strong>Deploy overwrites the manifest.</strong> If you edited it by hand, use <code>gulp theme:deploy --preserve-manifest</code>.</li>
        <li><strong>Avoid duplicate file names,</strong> even in different folders. The exception is extension overrides.</li>
        <li><strong>Keep folders under 100 files</strong> at the same level.</li>
        <li><strong>Use helpers for asset paths</strong> in templates and Sass, rather than fixed URLs.</li>
        <li><strong>Keep Sass variables simple for SMT.</strong> Variables exposed to the Theme Skin Manager should not use custom functions, if statements or mixins. Otherwise the preview is slow, because it can only be compiled on the server.</li>
        <li><strong>Re-check overrides when you add extensions.</strong> Overrides apply only to the extensions that were active when you built the theme.</li>
      </ul>

      <H2>Themes and SuiteCommerce Advanced versions</H2>
      <p>
        The theme developer tools work on SuiteCommerce and on SuiteCommerce Advanced from Aconcagua onwards. Aconcagua and 2018.2 sites must use the 18.2.1 tools. Oracle also notes that SuiteCommerce stays compatible with older Base Theme releases. On SCA, a theme built from a newer Base Theme may not work on an older SCA release. If your site is on an older version, see our <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>SuiteCommerce Advanced upgrade guide</Link> first.
      </p>
      <p>
        A theme also affects speed and SEO. Heavy images and fonts slow every page. Our guide to a <Link href="/blogs/suitecommerce-site-slow" className={linkClass}>slow SuiteCommerce site</Link> covers what to check.
      </p>
      <p>
        Need a theme built or fixed? See how we work as a <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> on themes, extensions and checkout.
      </p>
    </ArticleLayout>
  );
}
