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

const post = getBlogPost("suitecommerce-customization");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const WHAT_CAN_I_CUSTOMIZE = `${ORACLE}/section_160978747514.html`;
const CONFIGURE_FIRST = `${ORACLE}/article_163657338975.html`;
const FRAMEWORK = `${ORACLE}/section_161730713682.html`;
const RESOURCES = `${ORACLE}/section_160979742962.html`;

const ways = [
  ["Settings and tools", "Turn on or adjust what SuiteCommerce already has", "No code. Configuration record, website setup record, Site Management Tools, Theme Skin Manager", "SuiteCommerce and SCA"],
  ["Theme", "Change the look and layout of the whole site", "HTML, Sass/CSS and Handlebars templates, plus images and fonts", "SuiteCommerce and SCA (Aconcagua and later)"],
  ["Extension", "Add a feature or change how the site behaves", "JavaScript, SuiteScript, configuration JSON and the Extensibility API", "SuiteCommerce and SCA (Aconcagua and later)"],
  ["SCA source code", "Reach parts of the site the Extensibility API cannot", "Override or extend the SCA source with the SCA developer tools", "SuiteCommerce Advanced only"],
];

const commonChanges = [
  ["Colours, fonts and logo", "Theme Skin Manager first. A custom theme if it cannot do what you need"],
  ["Page layout and templates", "A custom theme"],
  ["Landing pages, banners and content", "Site Management Tools"],
  ["Quotes, product reviews, facets, order history columns", "Configuration record"],
  ["Extra fields on checkout or product pages", "SC Custom Fields extension from NetSuite"],
  ["A table of options for matrix items", "SC Grid Order extension from NetSuite"],
  ["Discounts and sale prices", "SuitePromotions and strike-through pricing in NetSuite"],
  ["Hiding prices or the site from some visitors", "Website restriction settings"],
  ["A new feature, such as custom checkout rules or live shipping rates", "A custom extension"],
  ["Something the Extensibility API cannot reach (SCA)", "Override or extend the SCA source code"],
];

const beforeYouStart = [
  ["Your product and version", "SuiteCommerce updates itself. SuiteCommerce Advanced stays on its version until you upgrade it, and older SCA releases (Kilimanjaro and earlier) do not have the extension framework."],
  ["What you need, in one sentence per change", "It makes it easier to check whether a setting or an existing extension already does it."],
  ["A sandbox or development site", "Themes and extensions should be tested before they are activated on the live site."],
  ["Who owns the existing customizations", "Your team, a partner or a bundle. Changes can clash with code you did not know about."],
];

const faqs = [
  {
    question: "What can you customize in SuiteCommerce?",
    answer:
      "The look and layout through themes, and the features and behaviour through extensions. Many changes need no code at all: the configuration record, Site Management Tools, the Theme Skin Manager and NetSuite's own Commerce extensions cover a lot. With SuiteCommerce Advanced you can also override or extend the source code.",
  },
  {
    question: "Can you change the source code in SuiteCommerce?",
    answer:
      "Not in SuiteCommerce. It runs from a managed bundle that NetSuite updates automatically, so you customize it with themes and extensions. SuiteCommerce Advanced runs from an unmanaged bundle, so its source code can be overridden or extended, but Oracle says not to edit the source files directly.",
  },
  {
    question: "What is the difference between a SuiteCommerce theme and an extension?",
    answer:
      "A theme changes how the site looks: templates, styles, images and fonts. An extension changes what the site does: it adds JavaScript, SuiteScript and configuration to add features or change behaviour. Both are packages you activate on a site, and you can deactivate them or roll them back.",
  },
  {
    question: "Do SuiteCommerce customizations break when the site is updated?",
    answer:
      "Themes and extensions built on the Extensibility API are designed to keep working across versions, which is why Oracle recommends them. Customizations that override SCA source code need more checking when you upgrade. Test every customization in a sandbox before an upgrade goes live.",
  },
  {
    question: "What skills does a SuiteCommerce developer need?",
    answer:
      "For themes: HTML, Sass/CSS and Handlebars. For extensions: JavaScript, Backbone.js, Node.js and npm, REST APIs, and NetSuite knowledge such as records, searches and SuiteScript. Oracle notes that Commerce customization JavaScript must be ECMAScript 5.1 for SEO Page Generator, and that SuiteScript 2.1 is not yet supported for Commerce development.",
  },
];

export default function SuiteCommerceCustomizationPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Need a change on your SuiteCommerce site?"
      ctaText="Tell us what you want to change. We check whether a setting can do it, and if not, build the theme or extension and test it before it goes live."
      ctaButton="Discuss your change"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> You can change almost anything on a SuiteCommerce site, in four ways. First check the settings and tools that need no code. Then use a <strong>theme</strong> to change the look, and an <strong>extension</strong> to change features. Only on SuiteCommerce Advanced can you also override the source code, and Oracle says that should be the last resort.
      </p>

      <H2>The four ways to customize SuiteCommerce</H2>
      <p>
        Oracle&apos;s <a href={WHAT_CAN_I_CUSTOMIZE} className={linkClass}>What Can I Customize?</a> guide splits customization into design, functionality and SCA source code. Its <a href={CONFIGURE_FIRST} className={linkClass}>Configure Instead of Customize</a> guide adds the step before all of them: check what is already built in.
      </p>
      <DataTable
        label="Ways to customize a SuiteCommerce site"
        headers={["Way", "Use it to", "What it involves", "Works on"]}
        rows={ways}
        cardsOnPhone
      />

      <H2>Which way should you use?</H2>
      <Diagram
        name="suitecommerce-customization-options"
        alt="Which way to change a SuiteCommerce site? Start at the top and go down only when the step above cannot do it. 1. Settings, no code: configuration record, Site Management Tools, Theme Skin Manager and Commerce extensions from NetSuite, for quotes, reviews, facets, landing pages, colours and custom fields. 2. A theme: HTML, Sass and Handlebars templates, for the look and layout of the whole site. 3. An extension: JavaScript, SuiteScript and the Extensibility API, for new features and changed behaviour. 4. SCA source code: SuiteCommerce Advanced only, override or extend and never edit the files, for what the Extensibility API cannot reach. Lower steps take more work to build and to keep working after upgrades."
        caption="Start with what is built in, and write code only when you need to. Based on Oracle's Commerce developer guides."
        desktop={{ width: 800, height: 760 }}
        mobile={{ width: 360, height: 1106 }}
      />

      <H2>What can be changed in SuiteCommerce without code?</H2>
      <p>
        More than most people expect. Before you pay for a theme or extension, check these:
      </p>
      <ul>
        <li><strong>Configuration record.</strong> Front-end settings, such as quotes, product reviews, facets, analytics, and the columns in order history.</li>
        <li><strong>Website setup record.</strong> Back-end settings that turn features on or off and control the data available to the site.</li>
        <li><strong>Site Management Tools.</strong> Landing pages, images, content, page layouts and custom content types, edited in the browser.</li>
        <li><strong>Theme Skin Manager.</strong> Colours and other style settings on the active theme (the Theme Customizer on Aconcagua and earlier).</li>
        <li><strong>Commerce extensions from NetSuite.</strong> Ready-made features such as SC Custom Fields, SC Blog, SC Grid Order and SC Infinite Scroll.</li>
        <li><strong>NetSuite features.</strong> Personalized catalog views, SuitePromotions, strike-through pricing and website restriction.</li>
      </ul>

      <H2>SuiteCommerce theme customization</H2>
      <p>
        A theme is a package of templates and styles that changes the look and feel of the whole site. You usually start from the SuiteCommerce Base Theme and use the theme developer tools to change the Sass, HTML (Handlebars templates) and other assets, and to add your own images and fonts.
      </p>
      <p>
        Use a theme when the Theme Skin Manager is not enough: a different page layout, a new header or footer, or a design that has to match your brand closely. Our <Link href="/blogs/suitecommerce-theme-development" className={linkClass}>SuiteCommerce theme development guide</Link> covers the steps.
      </p>

      <H2>SuiteCommerce extensions</H2>
      <p>
        An extension adds or changes what the site does. It can include JavaScript, SuiteScript, configuration JSON and other files. It uses the <a href={FRAMEWORK} className={linkClass}>Extensibility API</a>, which gives stable access to parts of the site, so the extension keeps working as the site is updated. Our guide to <Link href="/blogs/suitecommerce-extensions" className={linkClass}>SuiteCommerce extensions</Link> explains how one is built, deployed and activated.
      </p>
      <p>
        Typical extensions add checkout rules, show extra information on product pages, connect to another system, or show live shipping rates, like our guide to <Link href="/blogs/shiphawk-live-rates-suitecommerce-checkout" className={linkClass}>ShipHawk rates in SuiteCommerce checkout</Link>. If an extension is active but nothing changes on the site, see <Link href="/blogs/suitecommerce-extension-not-showing" className={linkClass}>why a SuiteCommerce extension is not showing</Link>.
      </p>

      <H2>SuiteCommerce Advanced customization</H2>
      <p>
        SuiteCommerce Advanced (SCA) runs from an unmanaged bundle, so you can change its source code. SuiteCommerce runs from a managed bundle that NetSuite updates automatically, so its source cannot be changed.
      </p>
      <p>
        On SCA, Oracle still recommends themes and extensions first. Use the SCA developer tools only when the Extensibility API cannot reach what you need, or when the site is on Kilimanjaro or earlier. Even then, override or extend the source code. Do not edit the source files directly, because it makes upgrades much harder. Before an upgrade, read <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>what can break when you upgrade SuiteCommerce Advanced</Link>.
      </p>

      <H2>Common changes and how they are done</H2>
      <DataTable
        label="Common SuiteCommerce changes and the usual way to make them"
        headers={["You want to change", "Usual way"]}
        rows={commonChanges}
      />
      <p>
        More examples from our guides: <Link href="/blogs/suitecommerce-free-shipping-rules" className={linkClass}>free shipping rules</Link>, <Link href="/blogs/suitecommerce-gift-with-purchase" className={linkClass}>gift with purchase</Link>, and <Link href="/blogs/suitecommerce-preorders-backorders" className={linkClass}>preorders and backorders</Link>.
      </p>

      <H2>Skills and tools you need</H2>
      <p>
        Oracle lists the <a href={RESOURCES} className={linkClass}>skills for each kind of work</a>:
      </p>
      <ul>
        <li><strong>Themes:</strong> HTML, Sass/CSS and Handlebars.</li>
        <li><strong>Extensions:</strong> JavaScript, TypeScript, Backbone.js, Node.js and npm, REST APIs and AJAX, plus NetSuite records, searches and SuiteScript.</li>
        <li><strong>Tools:</strong> the theme and extension developer tools, which need Node.js, npm and Gulp.js.</li>
      </ul>
      <p>
        Two limits catch people out. Customization JavaScript must be ECMAScript 5.1 to work with SEO Page Generator. And SuiteScript 2.1 is not yet supported for Commerce development, so Commerce scripts stay on 2.x, 2.0 or 1.0 for now. See <Link href="/blogs/suitecommerce-suitescript-2-1" className={linkClass}>SuiteCommerce and SuiteScript 2.1</Link>.
      </p>

      <H2>Before you start a customization</H2>
      <DataTable
        label="What to know before starting a SuiteCommerce customization"
        headers={["Know this", "Why"]}
        rows={beforeYouStart}
      />
      <p>
        If you are hiring someone for the work, our guide to <Link href="/blogs/hire-suitecommerce-developer" className={linkClass}>hiring a SuiteCommerce developer</Link> lists what to ask. Before you start, read the <Link href="/blogs/common-suitecommerce-mistakes" className={linkClass}>ten common SuiteCommerce mistakes</Link> we see most often.
      </p>
    </ArticleLayout>
  );
}
