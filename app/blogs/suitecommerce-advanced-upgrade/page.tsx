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

const post = getBlogPost("suitecommerce-advanced-upgrade");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const MATRIX =
  "https://developers.suitecommerce.com/suitecommerce-advanced-feature-compatibility-matrix.html";

const testTable = [
  ["Product and category pages", "Images, prices, stock messages, options, filters, sorting"],
  ["Search", "Results, no-result page, custom fields shown in results"],
  ["Cart", "Quantity changes, promotions, gift items, limits set in Scriptable Cart"],
  ["Checkout", "Guest and logged-in orders, every payment and shipping method, taxes, failed payments"],
  ["My account", "Login, password reset, order history, returns, invoices, reorder"],
  ["Behind the store", "Sales orders in NetSuite, custom fields, emails, integrations that read the order"],
  ["Tracking", "Analytics page views and purchase events"],
];

const versionTable = [
  ["Denali, Mont Blanc, Vinson, Elbrus or Kilimanjaro", "No themes or extensions. Customizations must be rebuilt as themes and extensions, so plan it as a project."],
  ["Aconcagua (2018.1)", "First release with themes, extensions and the Extensibility API. Activate them again on the new version and test."],
  ["2018.2 and later", "Releases use year-based numbers. The same steps apply: install the newer bundle, move custom code, test."],
];

const faqs = [
  {
    question: "Is a SuiteCommerce Advanced upgrade the same as a migration?",
    answer:
      "Yes, in Oracle's documentation. Oracle calls installing a newer SCA release and moving your customizations to it a migration. A move from SuiteCommerce Advanced to SuiteCommerce, or to another platform, is a different project.",
  },
  {
    question: "How do I find my SuiteCommerce Advanced version?",
    answer:
      "Look at the SuiteCommerce Advanced bundle in Customization > SuiteBundler > Search & Install Bundles > List. The bundle name and version show which release your site uses.",
  },
  {
    question: "Does SuiteCommerce Advanced update automatically?",
    answer:
      "No. SuiteCommerce and SuiteCommerce MyAccount update automatically. SuiteCommerce Advanced is an unmanaged bundle, so you install the new release and move your changes to it yourself.",
  },
  {
    question: "Do we lose our customizations when we upgrade?",
    answer:
      "Not if they are moved properly. Themes and extensions can be activated again on the new version. Changes made directly in core files do not come along, so they must be rebuilt or moved by hand.",
  },
  {
    question: "Can we upgrade without taking the store offline?",
    answer:
      "You can build and test the new version on a development domain while customers keep using the current site. Switch the live domain only when the tests pass.",
  },
  {
    question: "Do we have to upgrade to every new release?",
    answer:
      "No. Oracle says to use the release notes to decide whether an upgrade is needed for your site. But the longer you wait, the more changes you need to check at once.",
  },
];

export default function SuiteCommerceAdvancedUpgradePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Planning a SuiteCommerce Advanced upgrade?"
      ctaText="We list your customizations, find the ones that will not carry over, rebuild them as extensions and test the store on a development domain before anything goes live."
      ctaButton="Tell us your version"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> What breaks in a SuiteCommerce Advanced upgrade is mostly your own custom code, above all changes made directly in core files. List every customization first. Themes and extensions usually carry over after testing. Core file changes must be rebuilt as extensions or moved by hand. Test on a development domain, then switch the live one.
      </p>

      <H2>Why upgrades break custom code</H2>
      <p>
        Oracle does not push new versions to SuiteCommerce Advanced sites. It ships as an unmanaged bundle so that <a href={`${ORACLE}/subsect_1559073362.html`} className={linkClass}>your customizations are not changed by surprise</a>. The price is that moving to a new version is your job.
      </p>
      <p>
        The same page has an important warning: updating the bundle replaces all the files in the source directory. If someone edited those files, their edits are gone from the new version until you add them again.
      </p>

      <H2>First, sort every customization</H2>
      <p>
        Before you install anything, make a list of what was changed and how. The &quot;how&quot; decides the work:
      </p>
      <Diagram
        name="suitecommerce-advanced-upgrade-diagram"
        alt="Diagram that sorts SuiteCommerce Advanced customizations. Themes and extensions usually carry over after testing. Core file edits must be rebuilt as a theme or extension. Custom modules the Extensibility API cannot reach must be moved by hand."
        caption="Green items need testing. Orange items need development time, so count them first."
        desktop={{ width: 800, height: 439 }}
        mobile={{ width: 360, height: 703 }}
      />
      <p>
        The number of orange items tells you more about the cost of the upgrade than the version number does.
      </p>

      <H2>Which SuiteCommerce Advanced version are you on?</H2>
      <p>
        Oracle calls moving to a newer SCA release a migration, so &quot;upgrade&quot; and &quot;migration&quot; mean the same job here. How big it is depends on your current version. There is one big dividing line: the 2018.1 release, called Aconcagua, the first to support themes and extensions.
      </p>
      <DataTable
        label="SuiteCommerce Advanced versions and what an upgrade means"
        headers={["Your version", "What the upgrade means"]}
        rows={versionTable}
      />
      <p>
        To check your version, look at the SuiteCommerce Advanced bundle in <strong>Customization &gt; SuiteBundler &gt; Search &amp; Install Bundles &gt; List</strong>. Its name and version show the release.
      </p>
      <p>Oracle&apos;s migration steps are the same in outline for both paths:</p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Read the release notes for the version you are moving to, including its minor releases.</li>
        <li>Install the new bundle using the bundle ID from those release notes.</li>
        <li>Do not copy your old distro.json into the new one. Oracle says to compare the two, because the new file may reference new modules.</li>
        <li>Compare module version numbers: a module that changed has a higher number, so those are the ones to check against your customizations.</li>
        <li>Deploy and test on a development domain before the live site.</li>
      </ol>
      <p>
        In December 2026, Oracle&apos;s release notes list <a href={`${ORACLE}/section_63163753220.html`} className={linkClass}>2026.1</a> as the current SuiteCommerce Advanced release. NetSuite&apos;s <a href={MATRIX} className={linkClass}>compatibility matrix</a> shows which features each version supports.
      </p>

      <H2>What to check in themes and extensions</H2>
      <p>
        &quot;Usually carries over&quot; does not mean &quot;skip the test&quot;. Look at these points:
      </p>
      <ul>
        <li><strong>Target version.</strong> An extension must list the new version as supported, or Extension Manager will not offer it.</li>
        <li><strong>Shared libraries.</strong> The <a href={`${ORACLE}/section_96164226742.html`} className={linkClass}>2026.1 release</a> updated Underscore, Handlebars and Immutable. Oracle asks you to confirm that themes and extensions using them still work.</li>
        <li><strong>Template changes.</strong> If your custom theme is based on an older Oracle theme, compare it with the new one. A missing area in a template can hide an extension.</li>
        <li><strong>Developer tools.</strong> The 2026.1 tools need Node.js 20.10.0. Versions 2023.1 and 2023.2 used 14.19.0, so a developer&apos;s old setup may not run.</li>
      </ul>
      <p>
        If an extension is active but missing on the new version, follow our <Link href="/blogs/suitecommerce-extension-not-showing" className={linkClass}>extension not showing checklist</Link>.
      </p>

      <H2>What to do with core file changes</H2>
      <p>
        Compare your current source with the original files of the same version. Every difference is a change someone made. For each one, ask three questions:
      </p>
      <ol>
        <li><strong>Do we still need it?</strong> Old fixes and unused features are common. Removing one is the cheapest migration there is.</li>
        <li><strong>Does the new version already do this?</strong> A feature that needed custom code years ago may be standard now, or available as an Oracle extension.</li>
        <li><strong>Can it be an extension?</strong> Oracle recommends rebuilding core changes this way. Then the next upgrade is easier.</li>
      </ol>
      <p>
        Some changes touch parts that the Extensibility API does not reach. Those move by hand. Copy the custom module, compare it with the new code and add it to the new <code>distro.json</code> file. Oracle warns against copying your old distro.json over the new one, because that overwrites changes the release needs.
      </p>

      <H2>What to test before you switch</H2>
      <p>
        Link the new version to a development domain and go through the store as a customer would:
      </p>
      <DataTable
        label="What to test after a SuiteCommerce Advanced upgrade"
        headers={["Area", "What to check"]}
        rows={testTable}
      />
      <p>
        Test on a phone as well as a computer, and with every customer type you have, such as retail and wholesale. Place real test orders and follow them into NetSuite, because an order that looks right in checkout can still be missing a field.
      </p>

      <H2>How to go live with less risk</H2>
      <ul>
        <li>Pick a quiet time, not the week before a big sale.</li>
        <li>Stop other changes to the store while you test, so you are not testing a moving target.</li>
        <li>Keep the old version installed, and write down how to link the domain back to it.</li>
        <li>Clear the cache for the domain after the switch.</li>
        <li>Watch orders, failed payments and browser errors closely for the first few days.</li>
      </ul>

      <H2>When you need a developer</H2>
      <ul>
        <li>Your site runs Kilimanjaro or an older version.</li>
        <li>Core files were edited and nobody has a list of the changes.</li>
        <li>Checkout or Scriptable Cart has custom logic.</li>
        <li>Your source code is not in a repository, or you are not sure it matches the live site.</li>
      </ul>

      <H2>Related reading</H2>
      <p>
        Thinking of leaving SCA instead of upgrading it? See <Link href="/blogs/suitecommerce-advanced-to-suitecommerce" className={linkClass}>SuiteCommerce Advanced to SuiteCommerce: should you migrate?</Link>{" "}
        Your storefront scripts are a separate question. See <Link href="/blogs/suitecommerce-suitescript-2-1" className={linkClass}>whether SuiteCommerce needs to move to SuiteScript 2.1</Link>. For the mistakes that make upgrades harder, see <Link href="/blogs/common-suitecommerce-mistakes" className={linkClass}>common SuiteCommerce mistakes</Link>. To choose someone for the work, see <Link href="/blogs/hire-suitecommerce-developer" className={linkClass}>how to hire a SuiteCommerce developer</Link>.
      </p>
      <p>
        Planning an upgrade? We work as a <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce Advanced developer</Link> on upgrades, sorting customizations and rebuilding core edits as extensions.
      </p>
    </ArticleLayout>
  );
}
