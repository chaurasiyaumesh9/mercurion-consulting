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

const post = getBlogPost("common-suitecommerce-mistakes");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const FETCH_THEME = `${ORACLE}/article_5110052337.html`;

const summary = [
  ["Editing SCA core source files", "Your changes are lost when the bundle is updated", "Use a theme or an extension"],
  ["Writing code for a setting", "Time and upgrade work you did not need", "Check settings and SMT first"],
  ["Running gulp theme:fetch without a backup", "Your local Workspace folder is cleared", "Commit or back up first"],
  ["Testing on the live domain", "Shoppers see the bug before you do", "Use a development domain"],
  ["Editing extension records by hand", "The Extension Manager can break", "Contact NetSuite support"],
  ["Changing a URL Component with no alias", "The old product URL returns a 404", "Add a URL Component Alias"],
  ["Ignoring speed", "Slow pages and lost sales", "CDN caching, images, tags"],
  ["Installing GA4 twice", "Purchases counted twice", "GA4 directly or through GTM, not both"],
  ["Trusting the checkout stock check", "Overselling and late errors", "Check stock earlier"],
  ["Building a fix for a known bug", "Custom code where a patch exists", "Check Oracle's patch list first"],
];

const faqs = [
  {
    question: "What is the most common SuiteCommerce mistake?",
    answer:
      "On SuiteCommerce Advanced, editing the core source files directly. Updating the bundle replaces those files, so the edits disappear and every upgrade becomes a rebuild. Oracle says overriding source code should be the last resort, after settings, themes and extensions.",
  },
  {
    question: "Should SuiteCommerce changes be made in a theme or an extension?",
    answer:
      "A theme for how the store looks: templates, styles and assets. An extension for what the store does: new features or changes to existing ones. If a setting or Site Management Tools can make the change, no code is needed at all.",
  },
  {
    question: "Why did my product page start showing a 404?",
    answer:
      "Often because the item's URL Component was changed. The old URL then returns a 404 unless the old value is added as a URL Component Alias, which redirects it to the new one.",
  },
  {
    question: "Why are my GA4 purchases doubled on SuiteCommerce?",
    answer:
      "Usually GA4 is installed twice: directly in SuiteCommerce and again through Google Tag Manager. Oracle warns this causes duplicate tracking. Keep one setup and remove the other.",
  },
  {
    question: "How do I avoid breaking my live SuiteCommerce store?",
    answer:
      "Activate and test every theme, extension and update on a development domain first, as Oracle recommends, and keep a list of every customization so upgrades can be checked against it.",
  },
];

export default function CommonSuiteCommerceMistakesPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Want a second pair of eyes on your store?"
      ctaText="Tell us what is going wrong or what you plan to change. We check your SuiteCommerce setup and customizations and tell you what to fix first."
      ctaButton="Ask about your store"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development services",
      }}
    >
      <p>
        <strong>Short answer:</strong> the most common SuiteCommerce mistakes are putting changes in the wrong place, above all editing SuiteCommerce Advanced core files, and skipping simple safety steps: testing on the live domain, changing product URLs without an alias, installing GA4 twice and ignoring speed. Each one has a documented fix in NetSuite, and most cost little to avoid.
      </p>
      <p>
        We have seen these again and again in 8+ years of SuiteCommerce work. Below are ten of them, what each one causes, and how to fix it. Each links to our full guide on that topic, which is based on Oracle&apos;s documentation.
      </p>

      <H2>The ten mistakes at a glance</H2>
      <DataTable
        label="Common SuiteCommerce mistakes, what they cause and the fix"
        headers={["Mistake", "What happens", "Fix"]}
        rows={summary}
        cardsOnPhone
      />

      <H2>Where should a SuiteCommerce change go?</H2>
      <p>Most of the costly mistakes come from one question answered wrongly: where should this change live?</p>
      <Diagram
        name="suitecommerce-where-change-goes"
        alt="SuiteCommerce: where should a change go? If a setting or Site Management Tools can do it, use it with no code. If the change is about the look, build it in a theme. If it adds or changes a feature, build it as an extension. If only SuiteCommerce Advanced core source would work, treat it as a last resort and record it for the next upgrade. Before any change goes live, test it on a development domain."
        caption="Where a SuiteCommerce change should go. Based on Oracle's customization and Extension Manager pages."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1053 }}
      />

      <H2>1. Editing SuiteCommerce Advanced core files</H2>
      <p>
        SuiteCommerce Advanced ships as an unmanaged bundle, so Oracle does not update your site by surprise. But updating the bundle replaces all files in the source directory. Anything someone edited there is gone from the new version until it is added again. That is why old SCA sites are so hard to upgrade.
      </p>
      <p>
        <strong>Fix:</strong> build new work as themes and extensions. If an old site already has core edits, list them and move them to extensions over time. Our <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>SuiteCommerce Advanced upgrade guide</Link> shows how to sort every customization.
      </p>

      <H2>2. Writing code for something a setting can do</H2>
      <p>
        Oracle lists four ways to change a SuiteCommerce site: settings and tools that need no code, themes, extensions, and (on SCA only) overriding source code, which it calls the last resort. Many requests, such as content, banners and some layout and colour changes, can be done in the website settings or Site Management Tools.
      </p>
      <p>
        <strong>Fix:</strong> check the no-code options first. Our <Link href="/blogs/suitecommerce-customization" className={linkClass}>SuiteCommerce customization guide</Link> lists what can be changed without a developer.
      </p>

      <H2>3. Running gulp theme:fetch without a backup</H2>
      <p>
        Oracle&apos;s <a href={FETCH_THEME} className={linkClass}>Fetch Active Theme Files</a> page warns that <code>gulp theme:fetch</code> clears your local Workspace folder before it downloads the theme. Unsaved theme work is lost.
      </p>
      <p>
        <strong>Fix:</strong> keep the theme in version control and commit before every fetch. Where you can, use <code>gulp theme:create</code>, which Oracle prefers. Our <Link href="/blogs/suitecommerce-theme-development" className={linkClass}>theme development guide</Link> explains both.
      </p>

      <H2>4. Testing on the live domain</H2>
      <p>
        Oracle recommends a development domain for every extension activation and update. Activating straight on the live domain means shoppers find the problem first, sometimes in the cart or checkout.
      </p>
      <p>
        <strong>Fix:</strong> activate on a development domain, test the pages and the checkout, then activate on live. See our guides to <Link href="/blogs/suitecommerce-extensions" className={linkClass}>building and deploying extensions</Link> and <Link href="/blogs/suitecommerce-extension-not-showing" className={linkClass}>changes not showing after activation</Link>.
      </p>

      <H2>5. Editing extension and activation records by hand</H2>
      <p>
        When an activation gets stuck, some advice online says to edit the extension or activation records in NetSuite. Oracle&apos;s Extension Manager guide says not to, because it can break how the Extension Manager works.
      </p>
      <p>
        <strong>Fix:</strong> check the activation status and log first. If it is still stuck, contact NetSuite support.
      </p>

      <H2>6. Changing a product URL without an alias</H2>
      <p>
        The readable part of a SuiteCommerce product URL comes from the item&apos;s URL Component field. Change it, and the old URL, which may be indexed in Google, bookmarked or shared, returns a 404.
      </p>
      <p>
        <strong>Fix:</strong> turn on URL Component Aliases and add the old value as an alias, so the old URL redirects to the new one. Our guide to <Link href="/blogs/suitecommerce-item-urls" className={linkClass}>SuiteCommerce item URLs</Link> has the steps. For other pages, use redirects at <strong>Commerce &gt; Hosting &gt; Redirects</strong>, covered in our <Link href="/blogs/suitecommerce-robots-txt" className={linkClass}>robots.txt and redirects guide</Link>.
      </p>

      <H2>7. Ignoring site speed</H2>
      <p>
        The usual causes of a slow SuiteCommerce store are CDN caching that is off, large images, too many third-party tags, item searches that fetch too many fields, and scripts that run on the sales order. Several can be checked in minutes.
      </p>
      <p>
        <strong>Fix:</strong> find the slow moment first, then check the matching cause. Our guide to a <Link href="/blogs/suitecommerce-site-slow" className={linkClass}>slow SuiteCommerce site</Link> goes through them in order.
      </p>

      <H2>8. Installing Google Analytics 4 twice</H2>
      <p>
        Oracle warns not to implement GA4 directly if you already use GA4 through Google Tag Manager, because it causes duplicate tracking. The sign is easy to spot: purchases and add-to-cart events roughly double and conversion rates look too good.
      </p>
      <p>
        <strong>Fix:</strong> pick one setup and remove the other. Our <Link href="/blogs/suitecommerce-google-analytics-4" className={linkClass}>SuiteCommerce GA4 guide</Link> shows which setup each release needs.
      </p>

      <H2>9. Relying on the checkout to catch out-of-stock items</H2>
      <p>
        SuiteCommerce shows its own out-of-stock error on the checkout review page, which is late for the shopper, and the wrong Out of Stock Behavior or location setup can still lead to overselling.
      </p>
      <p>
        <strong>Fix:</strong> set Out of Stock Behavior on each item, make sure only the right locations feed the store, and check stock on the product page and in the cart too. See our guide to <Link href="/blogs/suitecommerce-out-of-stock-overselling" className={linkClass}>out-of-stock items and overselling</Link>.
      </p>

      <H2>10. Building a custom fix for a known bug</H2>
      <p>
        Many SuiteCommerce Advanced checkout and indexing problems are known bugs in a specific release, and Oracle publishes a patch for each one. Teams sometimes write their own workaround without checking, which adds code that the next upgrade has to deal with.
      </p>
      <p>
        <strong>Fix:</strong> find your release and check Oracle&apos;s list first. Our guides to <Link href="/blogs/suitecommerce-checkout-errors" className={linkClass}>SuiteCommerce checkout errors</Link> and <Link href="/blogs/suitecommerce-pages-not-indexed" className={linkClass}>pages not indexed</Link> match symptoms to releases.
      </p>

      <H2>When to bring in a developer</H2>
      <p>
        Mistakes 2, 6, 7 and 8 can often be checked and fixed by a store administrator. Mistakes 1, 3 and 10, and anything that touches extensions or checkout code, usually need a SuiteCommerce developer. If you are not sure which you are dealing with, our page on <Link href="/blogs/hire-suitecommerce-developer" className={linkClass}>hiring a SuiteCommerce developer</Link> explains what to look for.
      </p>
      <p>
        For code-level fixes, see our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce development services</Link>.
      </p>
    </ArticleLayout>
  );
}
