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

const post = getBlogPost("suitecommerce-guest-checkout-not-allowed");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const REGISTRATION = `${ORACLE}/section_1517823266.html`;
const FLOW = `${ORACLE}/section_1517327084.html`;
const RESTRICT = `${ORACLE}/section_4527004110.html`;
const MINOR_2021 = `${ORACLE}/section_160571294776.html`;
const REDIRECT_CHECKOUT = `${ORACLE}/section_1537923677.html`;

const registrationTable = [
  ["optional", "Existing customers, new customers and guests", "Yes"],
  ["disabled", "Guests only", "Yes"],
  ["required", "Existing and new customers", "No"],
  ["existing customer only", "Existing customers only", "No"],
];

const causesTable = [
  ["Customer Registration Is set to disabled, on 2021.1 before 2021.1.4.1", "A known bug, fixed in the 2021.1.4.1 minor release. Update to that release or later"],
  ["Customer Registration Is set to required or existing customer only", "Guests are not allowed by design. Choose optional or disabled if you want guests"],
  ["Password-protect Entire Site is checked", "Only optional and disabled allow guests, and neither is available on a password-protected site"],
  ["Elbrus or Kilimanjaro, password-protected site, shoppers land in checkout", "A different known bug. Oracle has a patch for Header.Profile.View.js"],
];

const faqs = [
  {
    question: "What does “NOT ALLOWED - Sorry you have no permission to view this page” mean in SuiteCommerce?",
    answer:
      "The store refused the page for the current visitor. For guest checkout, Oracle documents one known cause: a bug on 2021.1 releases when Customer Registration was set to disabled, fixed in 2021.1.4.1. Settings that do not allow guests give the same kind of block.",
  },
  {
    question: "How do I allow guest checkout in SuiteCommerce?",
    answer:
      "Go to Commerce > Websites > Web Site List, edit the website, and on the Shopping subtab set Customer Registration Is to optional (guests plus accounts) or disabled (guests only). Save.",
  },
  {
    question: "Can a password-protected store allow guest checkout?",
    answer:
      "No. Oracle says the optional and disabled registration options are not available when Password-protect Entire Site is checked. Only registered, logged-in customers can see the site.",
  },
  {
    question: "What record does a guest order create in NetSuite?",
    answer:
      "A Lead record from the name and email the guest enters, converted to a Customer when the order is placed. Without auto-generated numbers, it is named Guest Shopper followed by a number.",
  },
  {
    question: "The settings are right and guests still see NOT ALLOWED. What next?",
    answer:
      "Check your release and recent patches, then test with extensions switched off in a sandbox. Custom login or checkout code is the next most likely cause.",
  },
];

export default function GuestCheckoutPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Guests blocked at checkout?"
      ctaText="Send us your store URL and release. We check the registration settings, the release and any custom code, and get guests checking out again."
      ctaButton="Ask us to check"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Guest checkout in SuiteCommerce depends on one setting: <strong>Customer Registration Is</strong>, on the Shopping subtab of the website record. Only <strong>optional</strong> and <strong>disabled</strong> allow guests. If guests see &quot;NOT ALLOWED - Sorry you have no permission to view this page&quot; with the right setting, check your release: Oracle fixed a bug that caused exactly this in 2021.1.4.1.
      </p>

      <Diagram
        name="suitecommerce-guest-checkout-checks"
        alt="Guests see NOT ALLOWED at checkout: what to check. Registration is required or existing customer only: change Customer Registration Is to optional or disabled. Registration is disabled on a 2021.1 release: update to 2021.1.4.1 or later. Password-protect Entire Site is on: guests cannot check out on a protected site. Shoppers are pushed into the checkout login: apply Oracle's Elbrus and Kilimanjaro patch. Settings and release are fine: test with extensions off in a sandbox."
        caption="Check the setting, then the release, then custom code. Based on Oracle's registration, access and release notes pages."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>The setting that controls guest checkout</H2>
      <p>
        Oracle&apos;s <a href={REGISTRATION} className={linkClass}>Configure Site Registration</a> page lists four options for <strong>Customer Registration Is</strong>:
      </p>
      <DataTable
        label="SuiteCommerce Customer Registration options and whether guests can check out"
        headers={["Option", "Who can check out", "Guests?"]}
        rows={registrationTable}
        fitOnPhone
      />
      <p>To change it:</p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to <strong>Commerce &gt; Websites &gt; Web Site List</strong> and edit the website.</li>
        <li>On the <strong>Shopping</strong> subtab, find the <strong>Registration Page</strong> section.</li>
        <li>Set <strong>Customer Registration Is</strong> to <strong>optional</strong> or <strong>disabled</strong>, and save.</li>
      </ol>
      <p>
        For most B2C stores, optional is the usual choice: guests can buy, and customers who want an account can still create one. B2B stores that give customers their own pricing often use existing customer only on purpose.
      </p>

      <H2>Why guests see NOT ALLOWED</H2>
      <DataTable
        label="Causes of the NOT ALLOWED error for guests in SuiteCommerce checkout"
        headers={["What is true on your site", "What to do"]}
        rows={causesTable}
      />
      <p>
        The first row is the one people miss. Oracle&apos;s <a href={MINOR_2021} className={linkClass}>2021.1 minor release notes</a> say that 2021.1.4.1 fixed an issue where customers got &quot;NOT ALLOWED - Sorry you have no permission to view this page&quot; when they tried to check out as a guest, and that it happened when Customer Registration was set to disabled. So a guests-only store on an earlier 2021.1 release was blocking the very shoppers it was built for.
      </p>

      <H2>Password-protected sites</H2>
      <p>
        Oracle&apos;s <a href={RESTRICT} className={linkClass}>Restrict Access to Your Entire Site</a> page explains that when <strong>Password-protect Entire Site</strong> is checked, the optional and disabled options are not available. Only registered, logged-in customers can see the site, so guest checkout is off by design.
      </p>
      <p>
        If the site is protected and shoppers who open the store are pushed to the checkout login and stay there, that is a separate known issue on some Elbrus and Kilimanjaro sites. Oracle&apos;s <a href={REDIRECT_CHECKOUT} className={linkClass}>patch</a> overrides <code>Header.Profile.View.js</code>.
      </p>

      <H2>What a guest order creates in NetSuite</H2>
      <p>
        Oracle&apos;s <a href={FLOW} className={linkClass}>Customer Registration Flow</a> page describes it. The guest enters a name and email, and NetSuite creates a Lead record. When the order is placed, the Lead becomes a Customer and the sales order appears on it. If you do not use auto-generated numbers, the record is named Guest Shopper followed by a number.
      </p>
      <p>
        Guests have to type their details again on every order. If repeat buyers complain about that, optional registration lets them create an account after the order, and NetSuite adds the details to the existing customer record.
      </p>

      <p>
        If checkout needs changes beyond the settings, a <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> can build them as an extension.
      </p>

      <H2>If the settings and release are fine</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Test in a private browser window, so an old session does not hide the problem.</li>
        <li>Note the exact URL where the message appears: login, register or a checkout step.</li>
        <li>Switch off login, checkout and account extensions one at a time in a sandbox.</li>
        <li>Check any custom code that changes the login or registration step.</li>
      </ol>
      <p>
        For other errors later in checkout, such as payments, delivery methods or a blank confirmation page, see our list of <Link href="/blogs/suitecommerce-checkout-errors" className={linkClass}>SuiteCommerce checkout errors and Oracle&apos;s patches</Link>.
      </p>
    </ArticleLayout>
  );
}
