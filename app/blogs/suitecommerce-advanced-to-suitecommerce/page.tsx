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

const post = getBlogPost("suitecommerce-advanced-to-suitecommerce");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const FRAMEWORK = `${ORACLE}/section_161730713682.html`;
const MIGRATE_SCA = `${ORACLE}/subsect_1559073362.html`;
const MIGRATE_ACONCAGUA = `${ORACLE}/section_1559153774.html`;
const SC_TO_SCA = `${ORACLE}/chapter_1522935586.html`;

const compare = [
  ["How it is installed", "Managed bundle", "Unmanaged bundle"],
  ["Updates", "NetSuite updates the site automatically", "You install each new release yourself and move your customizations to it"],
  ["Source code", "Cannot be changed", "Can be overridden or extended"],
  ["Customization", "Themes and extensions", "Themes and extensions, plus source code changes"],
  ["Main risk", "A feature you need cannot be built as an extension", "Falling behind on releases because each upgrade is a project"],
];

const reasonsToMove = [
  "You are several releases behind and every upgrade feels like a rebuild.",
  "Most of your changes are already themes and extensions.",
  "Nobody on the team knows the old source code changes any more.",
  "You want new Commerce features without planning an upgrade for each one.",
];

const reasonsToStay = [
  "Your site depends on changes the Extensibility API cannot reach.",
  "You have a team or partner who keeps SCA up to date already.",
  "The site is stable and the business cannot take a rebuild right now.",
];

const auditSteps = [
  ["List active themes and extensions", "In NetSuite, go to Commerce > Extensions > Extension Manager, choose the site and domain, and note what is active."],
  ["Find source code changes", "Compare your SCA source with the original release, or ask whoever built the site. Look for edited core files and custom modules."],
  ["Sort each change", "Already a theme or extension, can be rebuilt as an extension, or needs something the Extensibility API cannot reach."],
  ["Check your SCA release", "Aconcagua (2018.1) and later support themes and extensions. Kilimanjaro and earlier do not, so every change there is source code."],
  ["Decide per feature", "Rebuild, replace with a setting or a NetSuite extension, or drop it. This list is the real size of the migration."],
];

const faqs = [
  {
    question: "What does SuiteCommerce migration mean?",
    answer:
      "It can mean moving from SuiteCommerce Advanced to SuiteCommerce, from SuiteCommerce to SuiteCommerce Advanced, from an older SCA release to a newer one, or from another eCommerce platform to SuiteCommerce. Each needs a different plan.",
  },
  {
    question: "How do you move from SuiteCommerce to SuiteCommerce Advanced?",
    answer:
      "Oracle documents it: have the SCA modules provisioned, test on a development domain linked to the SuiteCommerce Advanced Dev application, activate your themes and extensions there, clear the cache and test, then switch the production domain at a quiet time.",
  },
  {
    question: "What is the difference between SuiteCommerce and SuiteCommerce Advanced?",
    answer:
      "SuiteCommerce runs from a managed bundle that NetSuite updates automatically, and you customize it with themes and extensions. SuiteCommerce Advanced runs from an unmanaged bundle, so you can also change its source code, but you have to install each new release yourself.",
  },
  {
    question: "Can you migrate from SuiteCommerce Advanced to SuiteCommerce?",
    answer:
      "Your customizations must work as themes and extensions on SuiteCommerce, because it cannot run changed source code. Oracle's help, as we checked it, documents upgrading SuiteCommerce to SuiteCommerce Advanced but not the reverse, so confirm the exact steps for your account with NetSuite before you plan dates.",
  },
  {
    question: "Will my SCA customizations work on SuiteCommerce?",
    answer:
      "Themes and extensions built on the Extensibility API are designed to work on both. Changes made in the SCA source code will not move across. They have to be rebuilt as extensions, replaced with a setting, or dropped.",
  },
  {
    question: "Is it better to upgrade SCA or move to SuiteCommerce?",
    answer:
      "If most of your changes are themes and extensions, moving to SuiteCommerce ends the cycle of manual upgrades. If your site depends on source code changes that extensions cannot reach, upgrading SCA is usually the safer choice. An audit of your customizations decides it.",
  },
  {
    question: "Why are SuiteCommerce Advanced upgrades not automatic?",
    answer:
      "Oracle says SCA bundles are unmanaged so that updates do not change existing customizations unexpectedly. The cost is that you must install each release yourself and move your customizations to the new source code.",
  },
];

export default function ScaToSuiteCommercePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Not sure whether to move or upgrade?"
      ctaText="We review your SCA customizations, sort them into what can move and what cannot, and give you the options before any work starts."
      ctaButton="Ask for a customization review"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> &quot;SuiteCommerce migration&quot; can mean four different jobs: SuiteCommerce Advanced to SuiteCommerce, SuiteCommerce to SuiteCommerce Advanced, an old SCA release to a new one, or another platform to SuiteCommerce. The most common question is the first one. Move from SuiteCommerce Advanced (SCA) to SuiteCommerce if your customizations can run as themes and extensions. You then get NetSuite&apos;s updates automatically. Stay on SCA if your site depends on source code changes that the Extensibility API cannot reach. The decision comes down to an audit of your customizations, not the size of your store.
      </p>

      <H2>Which SuiteCommerce migration do you mean?</H2>
      <p>
        Each kind of migration has a different amount of work. Start by finding yours:
      </p>
      <Diagram
        name="suitecommerce-migration-types"
        alt="Which SuiteCommerce migration is yours? SuiteCommerce Advanced to SuiteCommerce: audit customizations, only themes and extensions can move. SuiteCommerce to SuiteCommerce Advanced: follow Oracle's steps, testing on a development domain first. An older SCA release to a newer one: treat it as an SCA upgrade and migrate custom modules. Another platform to SuiteCommerce: a new build with a theme, item data and URL redirects. SCA Kilimanjaro or older: no extension framework, plan to rebuild customizations."
        caption="Four kinds of SuiteCommerce migration. Based on Oracle's Commerce upgrade and migration guides."
        desktop={{ width: 800, height: 689 }}
        mobile={{ width: 360, height: 1187 }}
      />
      <ul>
        <li><strong>SCA to SuiteCommerce:</strong> the rest of this guide.</li>
        <li><strong>SuiteCommerce to SCA:</strong> Oracle documents the steps. See the section below.</li>
        <li><strong>Old SCA release to a new one:</strong> this is an upgrade. Our <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>SuiteCommerce Advanced upgrade and migration guide</Link> has the version table and Oracle&apos;s migration steps.</li>
        <li>
          <strong>Another platform to SuiteCommerce:</strong> there is no code to carry over. It is a new SuiteCommerce build: a theme for the design, items and customers set up in NetSuite, and redirects from the old URLs so search rankings are not lost. Our guide to <Link href="/blogs/suitecommerce-item-urls" className={linkClass}>SuiteCommerce item URLs</Link> covers URL components and aliases.
        </li>
      </ul>

      <H2>SuiteCommerce vs SuiteCommerce Advanced</H2>
      <p>
        Both run the same kind of Commerce website. The difference is who controls the code. Oracle explains it in its <a href={FRAMEWORK} className={linkClass}>overview of the extension framework</a> and its guide to <a href={MIGRATE_SCA} className={linkClass}>migrating SuiteCommerce Advanced</a>.
      </p>
      <DataTable
        label="SuiteCommerce and SuiteCommerce Advanced compared"
        headers={["", "SuiteCommerce", "SuiteCommerce Advanced"]}
        rows={compare}
        cardsOnPhone
      />

      <H2>Why SCA sites fall behind</H2>
      <p>
        SCA is an unmanaged bundle. Oracle says this is so that updates do not change your customizations unexpectedly. The cost is that every new release is your job: install the bundle, download the new source, move your custom modules, compare changed modules, and test before you go live. A bundle update also replaces all the files in the SCA Source folder, so customizations have to be deployed again.
      </p>
      <p>
        Because each upgrade is a small project, it is easy to keep postponing it, and the gap to the latest release grows. For what that work involves, see <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>SuiteCommerce Advanced upgrade: what can break</Link>.
      </p>

      <H2>Should you migrate to SuiteCommerce?</H2>
      <Diagram
        name="sca-or-suitecommerce"
        alt="Stay on SCA or move to SuiteCommerce? It depends on how your site was customized. If every customization is a theme or extension, it is the smallest move: test them all on SuiteCommerce first. If there are SCA source changes the Extensibility API can reach, rebuild them as extensions first, then move. If there are changes the Extensibility API cannot reach, stay on SCA, or redesign or drop those features. If the site is on Kilimanjaro or earlier, there is no extension framework, so plan to rebuild every customization. SuiteCommerce cannot run changed source code."
        caption="The decision depends on how your site was customized. Based on Oracle's Commerce developer guides."
        desktop={{ width: 800, height: 666 }}
        mobile={{ width: 360, height: 1120 }}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white border border-[#D5E5E3] rounded-xl p-6 flex flex-col gap-3">
          <h3 className="font-heading text-[20px] font-bold text-[#12201F]">Signs it is time to move</h3>
          <ul>
            {reasonsToMove.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white border border-[#D5E5E3] rounded-xl p-6 flex flex-col gap-3">
          <h3 className="font-heading text-[20px] font-bold text-[#12201F]">Signs you should stay on SCA</h3>
          <ul>
            {reasonsToStay.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
      </div>

      <H2>What happens to your customizations?</H2>
      <p>
        This is the real question. SuiteCommerce cannot run changed source code, so every customization you want to keep must work as a theme or extension.
      </p>
      <ul>
        <li><strong>Themes and extensions</strong> built on the Extensibility API are designed to work on both products. Test them, but they should not need a rebuild.</li>
        <li><strong>Edited core SCA files.</strong> Oracle&apos;s own <a href={MIGRATE_ACONCAGUA} className={linkClass}>SCA migration guide</a> says to recreate changes to core files as extensions instead of carrying them over. On SuiteCommerce that is the only option.</li>
        <li><strong>Changes the Extensibility API cannot reach.</strong> These cannot move as they are. Redesign the feature, look for a setting or a NetSuite extension that does the job, or stay on SCA.</li>
        <li><strong>Sites on Kilimanjaro or earlier.</strong> The extension framework arrived with the Aconcagua (2018.1) release, so older sites have no themes or extensions. Every customization is source code.</li>
      </ul>
      <p>
        Before you rebuild anything, check what SuiteCommerce already does. See <Link href="/blogs/suitecommerce-customization" className={linkClass}>what you can change in SuiteCommerce without code</Link>.
      </p>

      <H2>How to audit an SCA site before you decide</H2>
      <DataTable
        label="Steps to audit SuiteCommerce Advanced customizations"
        headers={["Step", "What to do"]}
        rows={auditSteps}
      />

      <H2>Moving from SuiteCommerce to SuiteCommerce Advanced</H2>
      <p>
        Going the other way is documented. Oracle&apos;s guide to <a href={SC_TO_SCA} className={linkClass}>upgrading SuiteCommerce to SuiteCommerce Advanced</a> sets out these steps:
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Ask your account representative to provision the SCA modules for your account.</li>
        <li>Note the active themes and extensions at <strong>Commerce &gt; Extensions &gt; Extension Manager</strong>.</li>
        <li>Create a development domain on the website record and copy the configuration record from production to it.</li>
        <li>Install the theme and extension SuiteApps, and link the development domain to the latest SuiteCommerce Advanced Dev application for all touch points.</li>
        <li>Activate the themes and extensions on the development domain, clear the cache, and test thoroughly.</li>
        <li>Then switch the production domain at a quiet time and check that it works.</li>
      </ol>
      <p>
        Your themes and extensions are designed to keep working on SCA, which is why this direction is simpler.
      </p>

      <H2>What we could not confirm</H2>
      <p>
        We did not find an equivalent Oracle guide for moving from SCA to SuiteCommerce. The SuiteCommerce to SCA steps above show the kind of process to expect. Ask NetSuite to confirm the steps and any licence change for your account before you plan a date.
      </p>
      <p>
        Whatever the steps, the same good practice applies as in Oracle&apos;s upgrade guides: test on a development domain first, go live at a quiet time, and check log in, register, My Account, cart and checkout right after the switch.
      </p>
      <p>
        If you want help deciding or with the move itself, see how we work as a <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce and SCA developer</Link>.
      </p>
    </ArticleLayout>
  );
}
