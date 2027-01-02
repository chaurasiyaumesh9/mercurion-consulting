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

const post = getBlogPost("suitecommerce-cookie-consent");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const SITE_PREFS = `${ORACLE}/section_N2562624.html`;
const BANNER_CONFIG = `${ORACLE}/bridgehead_4393102020.html`;
const SETUP = `${ORACLE}/article_160339216711.html`;
const INSTALL = `${ORACLE}/subsect_162690245617.html`;
const CONFIGURE = `${ORACLE}/subsect_162429920925.html`;
const FOOTER = `${ORACLE}/subsect_162748768444.html`;
const SHOPPERS = `${ORACLE}/article_160763363788.html`;
const PRIVACY = `${ORACLE}/article_160260451951.html`;
const CUSTOM = `${ORACLE}/article_162982326346.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const compareTable = [
  ["What it is for", "Telling shoppers the store uses cookies, with a link to your policy", "Collecting opt-in consent for SuiteCommerce Analytics Data"],
  ["How you get it", "A website preference and configuration settings", "An extension installed as a SuiteApp bundle"],
  ["Shopper choices", "Read the policy, and close the banner if you allow it", "Accept All, Reject All, or Cookie Settings by category"],
  ["Default text", "Edit the message and link text in configuration", "None. You write every field"],
  ["Blocks the store until answered", "Oracle's pages do not say it does", "Yes, an overlay stays until the shopper chooses"],
];

const fieldTable = [
  ["Cookie Banner Heading", "Short title on the first banner"],
  ["Cookie Banner Text", "Short explanation of the choices, usually with a link to your policy"],
  ["Cookie Banner Position", "Top or bottom of the landing page"],
  ["Cookie Banner Overlay", "Dark or light overlay behind the banner"],
  ["URL Cookie Policy Page", "A relative link to your policy page, for example /cookie-consent"],
  ["Cookie Settings Short Text", "Intro paragraph of the settings menu"],
  ["Strictly Necessary Cookie Text", "What the required cookies do, and that they stay on"],
  ["Analytics Cookie Text", "How the analytics cookie is used"],
  ["Third Party Cookie Text", "Which third-party cookies you use and what they may track"],
];

const consentCode = `// Inside your own extension. userProfile comes from
// container.getComponent('UserProfile') in the entry point module.
function saveConsent(userProfile, analyticsAccepted) {
  var settings = {
    ESSENTIAL: true,
    ANALYTICAL: analyticsAccepted // the key must be named ANALYTICAL
  };

  // Works only over HTTPS and for a logged-in shopper
  return userProfile.setCookieOptions(settings).catch(function () {
    // Guests end up here: keep the choice in the browser cookie
    // and save it to NetSuite after they log in.
  });
}`;

const faqs = [
  {
    question: "How do I turn on the cookie banner in SuiteCommerce?",
    answer:
      "In the website's Cookie Law Compliance preferences, check Show Cookie Banner and select your cookie policy file from the File Cabinet. The banner's message and link text are set under Layout > Cookie Warning Banner in the site configuration.",
  },
  {
    question: "Do I need the SC Cookie Consent extension?",
    answer:
      "Only if you use the SuiteCommerce Analytics Data feature. Oracle says to install the extension only in that case, and otherwise to use the standard cookie-consent setup.",
  },
  {
    question: "Does the SC Cookie Consent extension come with banner text?",
    answer:
      "No. Oracle states that the feature and the extension include no default consent text. The web store owner adds all of it and is responsible for meeting the privacy rules where they do business.",
  },
  {
    question: "Can SuiteCommerce cookie consent handle advertising cookies?",
    answer:
      "Not by itself. Oracle says that if you include targeting cookies for marketing or advertising, you must integrate a third-party cookie management solution.",
  },
  {
    question: "Does opting out delete analytics data already collected?",
    answer:
      "No. Oracle says tracking stops when the opt-out is received, but data stored while the shopper was opted in is not deleted automatically. Shopper analytics data is deleted six months after it is collected.",
  },
  {
    question: "Which versions support the cookie consent extension?",
    answer:
      "Oracle lists NetSuite 2021.2 or later with SuiteCommerce or SuiteCommerce Advanced 2021.2 or later.",
  },
];

export default function SuiteCommerceCookieConsentPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Need the consent setup checked?"
      ctaText="Tell us which cookies and tracking tools your store uses. We can set up the banner or extension and test what it does."
      ctaButton="Ask our team"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> SuiteCommerce has two separate cookie tools. The standard banner is switched on in the website preferences and styled in site configuration. The SC Cookie Consent extension is for the SuiteCommerce Analytics Data feature and asks shoppers to accept or reject cookies before they browse. Neither one manages advertising cookies for you.
      </p>

      <H2>Which cookie banner do you need?</H2>
      <DataTable
        label="Standard cookie banner and SC Cookie Consent extension compared"
        headers={["", "Standard banner", "SC Cookie Consent extension"]}
        rows={compareTable}
        cardsOnPhone
      />
      <p>
        Oracle&apos;s <a href={SETUP} className={linkClass}>Analytics Data setup page</a> is clear on the choice: install the extension only if you will use SuiteCommerce Analytics Data. If you are not using it, stay with the standard setup. The feature and extension also require agreeing to terms of service, so ask your NetSuite account manager before you plan the work.
      </p>
      <Diagram
        name="suitecommerce-cookie-consent-choice"
        alt="Which SuiteCommerce cookie setup? If you only need to tell shoppers you use cookies, use the standard banner with a cookie policy file. If you use SuiteCommerce Analytics Data, use the SC Cookie Consent extension. If you run advertising or targeting cookies, add a third-party cookie management solution. If you need your own consent screen, build a custom extension with the UserProfile component. Before going live, have legal review the text and test in a private window."
        caption="Based on Oracle's SuiteCommerce cookie and Analytics Data pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>How to set up the standard cookie banner</H2>
      <ol>
        <li>Save your cookie policy as a file in the NetSuite File Cabinet.</li>
        <li>In the website setup, find the <a href={SITE_PREFS} className={linkClass}>Cookie Law Compliance preferences</a>. Check <strong>Show Cookie Banner</strong> and select the file under <strong>Cookie Policy</strong>.</li>
        <li>In the site configuration, open <strong>Layout &gt; Cookie Warning Banner</strong> to set the <a href={BANNER_CONFIG} className={linkClass}>banner options</a>.</li>
        <li>Save, then open the store in a private browser window and check the banner and the policy link.</li>
      </ol>
      <p>The configuration options Oracle lists are:</p>
      <ul>
        <li><strong>User May Dismiss Banner:</strong> whether shoppers can close it.</li>
        <li><strong>Save in Cookie:</strong> whether that dismissal setting is stored in a browser cookie.</li>
        <li><strong>Anchor Text:</strong> the link text, which is &quot;Learn More&quot; by default.</li>
        <li><strong>Message:</strong> the text shown when the shopper clicks that link.</li>
      </ul>
      <p>
        Treat this banner as a notice. The Oracle pages we read do not say it stops any cookie or tracking script from loading before the shopper responds. If your legal team needs prior consent, check what actually loads on first visit with your browser&apos;s developer tools.
      </p>

      <H2>How to set up the SC Cookie Consent extension</H2>
      <ol>
        <li>Enable the SuiteCommerce Analytics Data feature in your account.</li>
        <li>Go to Customization &gt; SuiteBundler &gt; Search &amp; Install Bundles, search for <strong>SC Cookie Consent</strong> and <a href={INSTALL} className={linkClass}>install it</a>.</li>
        <li>Activate the extension for your web store domain.</li>
        <li>Go to Commerce &gt; Websites &gt; Configuration, select the web store, click Configure and open the Extensions subtab to <a href={CONFIGURE} className={linkClass}>fill in the consent fields</a>.</li>
        <li>Add the two footer links described below.</li>
      </ol>
      <DataTable
        label="SC Cookie Consent configuration fields"
        headers={["Field", "What to enter"]}
        rows={fieldTable}
      />
      <p>
        A field you leave empty does not appear in the banner or the settings menu, so a half-finished setup can go live looking thin. The fields accept rich text, including links.
      </p>

      <H2>Add the footer links</H2>
      <p>
        Oracle <a href={FOOTER} className={linkClass}>requires two footer links</a> on your landing page, or other pages you choose:
      </p>
      <ul>
        <li><strong>Cookie Policy:</strong> links to your cookie or privacy policy. Add it with Site Management Tools or your theme&apos;s footer link settings.</li>
        <li><strong>Cookie Settings:</strong> reopens the preferences dialog. The extension adds a content type called <strong>Cookie Modal Link</strong>. Confirm it is enabled in Site Management Tools, drag it into the footer and publish.</li>
      </ul>
      <p>
        The second link is easy to miss. Without it, a shopper who accepted everything has no obvious way to change their mind.
      </p>

      <H2>What shoppers see and what gets tracked</H2>
      <p>
        Oracle&apos;s <a href={SHOPPERS} className={linkClass}>shopper consent page</a> says the feature never assumes implied consent. The banner offers Accept All, Reject All and Cookie Settings, and an overlay stops browsing until the shopper chooses. In the settings menu, strictly necessary cookies cannot be turned off, while analytics and third-party cookies start disabled. The analytics cookie lasts six months.
      </p>
      <p>
        If a shopper opts out later, tracking stops, but data already collected is not removed automatically. Oracle&apos;s <a href={PRIVACY} className={linkClass}>data privacy page</a> says shopper analytics data is deleted six months after collection.
      </p>

      <H2>Building your own consent screen</H2>
      <p>
        If the packaged banner does not fit your design or categories, Oracle documents a <a href={CUSTOM} className={linkClass}>custom extension approach</a>. The <code>UserProfile</code> component saves and reads consent preferences in NetSuite. Your code still has to set the cookie in the browser.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Saving cookie consent from a SuiteCommerce extension">
        <code>{consentCode}</code>
      </pre>
      <p>Points that matter when you build it:</p>
      <ul>
        <li>The browser cookie is named <code>trackingConsentCookie</code> and holds a Base64 string with an id, a timestamp and the consent settings.</li>
        <li>Analytics Data tracks behavior only when <code>ANALYTICAL</code> is true. A key with any other name is ignored.</li>
        <li>Saving to NetSuite fails for guests and on non-secure pages, so handle the rejected promise. If your store is not fully on HTTPS, see our <Link href="/blogs/suitecommerce-secure-domain-https" className={linkClass}>secure domain guide</Link>.</li>
        <li>When a shopper logs in, compare the browser and server timestamps so the newer choice wins.</li>
      </ul>

      <H2>Before you go live</H2>
      <ul>
        <li>Have your legal team write or approve the text. We build the setup, but we do not give legal advice.</li>
        <li>List every cookie your store and third-party tags set, and check that your policy matches.</li>
        <li>Test in a private window: Accept All, Reject All and custom settings, as a guest and logged in.</li>
        <li>Check how your other tags behave after Reject All. That includes anything you added for <Link href="/blogs/suitecommerce-google-analytics-4" className={linkClass}>Google Analytics 4</Link>.</li>
      </ul>

      <H2>Related guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/suitecommerce-google-analytics-4" className={linkClass}>Google Analytics 4 on SuiteCommerce</Link>: tracking setup for your store.</li>
        <li><Link href="/blogs/suitecommerce-secure-domain-https" className={linkClass}>SuiteCommerce secure domain and HTTPS</Link>: needed to save consent to NetSuite.</li>
        <li><Link href="/blogs/suitecommerce-extensions" className={linkClass}>SuiteCommerce extensions</Link>: how extensions are installed and built.</li>
        <li><Link href="/blogs/suitecommerce-extension-not-showing" className={linkClass}>Extension not showing</Link>: if the banner never appears.</li>
      </ul>
    </ArticleLayout>
  );
}
