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

const post = getBlogPost("netsuite-invalid-login-attempt");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const TBA_ERRORS = `${ORACLE}/subsect_156935170194.html`;
const OAUTH_AUDIT = `${ORACLE}/subsect_158324637123.html`;
const REST_AUTH = `${ORACLE}/subsect_158521885412.html`;
const AUDIT_TRAIL = `${ORACLE}/section_1521211724.html`;
const DEV_TOOLS = `${ORACLE}/section_4404434060.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const tbaTable = [
  ["InvalidSignature", "The request was not signed correctly", "Check the signing method, the keys and the base string"],
  ["UnknownAlgorithm", "The signature method is not supported", "Use HMAC-SHA256. Oracle ended HMAC-SHA1 support in 2023.1"],
  ["InvalidTimestamp", "The timestamp is more than 5 minutes off the server time", "Sync the clock with NTP and send soon after signing"],
  ["NonceUsed / nonce_used", "The nonce and timestamp were already used by this user", "New nonce and new header for every request"],
  ["nonce_rejected", "The nonce is too short", "At least 6 characters; Oracle suggests 20"],
  ["token_rejected", "The token could not be found", "Check the token is correct, active and for this integration"],
  ["consumer_key_unknown", "No integration record matches the consumer key", "Check the consumer key"],
  ["consumer_key_refused", "The integration record is Blocked", "Set its State to Enabled"],
  ["permission_denied", "The entity or role is not usable", "Check the user and role are active and the role has TBA permissions"],
  ["FeatureDisabled", "Token-based Authentication is not enabled", "Enable the feature"],
  ["temporary_locked", "The user is locked out after five failed logins", "Wait 30 minutes or ask an administrator to reset access"],
];

const oauthTable = [
  ["AccessTokenExpired", "Use the refresh token to get a new access token"],
  ["TokenRejected", "A refresh token was used to log in. Send the access token instead"],
  ["ScopeMismatched", "Check the scopes on the integration record match the token"],
  ["IntegrationBlocked", "Set the integration record's State to Enabled"],
  ["EntityOrRoleDisabled", "Check the user and role exist and are active"],
  ["InvalidSignature", "Check you validate with the correct public key"],
];

const nonceCode = `const crypto = require('crypto');

function tbaParams() {
  return {
    oauth_consumer_key: CONSUMER_KEY,
    oauth_token: TOKEN_ID,
    // New values for every single request, retries included
    oauth_nonce: crypto.randomBytes(16).toString('hex'),
    oauth_timestamp: Math.floor(Date.now() / 1000).toString(),
    oauth_signature_method: 'HMAC-SHA256',
    oauth_version: '1.0',
  };
}`;

const faqs = [
  {
    question: "What does INVALID_LOGIN_ATTEMPT mean in NetSuite?",
    answer:
      "NetSuite refused the login for that request. The message on its own does not say why. The reason is in the Detail column of the Login Audit Trail, for example InvalidSignature, InvalidTimestamp or NonceUsed.",
  },
  {
    question: "Where do I find the real reason?",
    answer:
      "Go to Setup > Users/Roles > User Management > View Login Audit Trail, check Use Advanced Search, add the Detail field on the Results subtab, and run the search. Oracle says the Detail column gives the reason for the authentication failure.",
  },
  {
    question: "Why does it fail only when a request is retried?",
    answer:
      "If the retry reuses the same TBA header, NetSuite sees a nonce and timestamp it has already seen and rejects it as NonceUsed. Oracle says to generate a new TBA header for each request, including repeats.",
  },
  {
    question: "Why did the integration stop working in our sandbox?",
    answer:
      "A sandbox is a separate account with its own account ID, so the realm and the tokens must belong to that sandbox. Check the token was created in the account you are calling.",
  },
  {
    question: "Can I still create new TBA integrations?",
    answer:
      "Oracle says that as of 2027.1, no new integrations using TBA can be created for SOAP web services, REST web services and RESTlets. Existing ones keep working. New RESTlet and REST integrations should use OAuth 2.0.",
  },
];

export default function InvalidLoginAttemptPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Integration failing with INVALID_LOGIN_ATTEMPT?"
      ctaText="Send us the Detail value from the Login Audit Trail and how the integration signs in. We find the cause and fix the signing, the token or the setup."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> INVALID_LOGIN_ATTEMPT means NetSuite refused the login on that request, but the message does not say why. Open the Login Audit Trail, add the Detail column and find the failed attempt. The Detail value, such as InvalidSignature, InvalidTimestamp or NonceUsed, tells you what to fix. Most cases are a signing mistake, a reused nonce, a clock that is off, or a token that does not match the integration.
      </p>

      <Diagram
        name="invalid-login-attempt-fixes"
        alt="INVALID_LOGIN_ATTEMPT: read the Login Audit Trail. Detail says InvalidSignature: rebuild the signature with HMAC-SHA256 and the right keys. Detail says InvalidTimestamp: sync the server clock and send right after signing. Detail says NonceUsed: make a new nonce and header for every request. token_rejected or consumer_key_unknown: check the token and consumer key belong together. OAuth 2.0 and AccessTokenExpired: get a new access token with the refresh token."
        caption="Start with the Detail column. Based on Oracle's TBA and OAuth 2.0 troubleshooting pages."
        desktop={{ width: 800, height: 667 }}
        mobile={{ width: 360, height: 1177 }}
      />

      <H2>Where you see this error</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error list</a> shows INVALID_LOGIN_ATTEMPT with the message &quot;Invalid login attempt.&quot; It comes back from RESTlets, REST web services and SOAP web services. For REST and RESTlets with OAuth 2.0, Oracle documents it as an <a href={REST_AUTH} className={linkClass}>HTTP 401 with error=&quot;invalid_token&quot;</a>, meaning the access token is expired, revoked, malformed or invalid.
      </p>
      <p>
        Using Celigo? See our guide to the <Link href="/blogs/celigo-invalid-login-attempt" className={linkClass}>Celigo &quot;Invalid login attempt&quot; error</Link>, which covers connection-specific causes such as sandbox refreshes.
      </p>

      <H2>Step 1: read the Login Audit Trail</H2>
      <p>
        <a href={AUDIT_TRAIL} className={linkClass}>Oracle&apos;s steps</a>:
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to Setup &gt; Users/Roles &gt; User Management &gt; View Login Audit Trail.</li>
        <li>Check the Use Advanced Search box.</li>
        <li>On the Results subtab, add the Detail field.</li>
        <li>Click Submit and find the failed attempt at the time of your error.</li>
      </ol>
      <p>
        The Detail column holds the reason. Do not change keys or tokens before you have read it, or you may create a second problem.
      </p>

      <H2>What the Detail value means (TBA)</H2>
      <p>
        From Oracle&apos;s <a href={TBA_ERRORS} className={linkClass}>TBA error table</a> for RESTlets, SOAP and REST web services:
      </p>
      <DataTable
        label="Token-based authentication Detail values and fixes"
        headers={["Detail", "Meaning", "Fix"]}
        rows={tbaTable}
        cardsOnPhone
      />

      <H2>Signing mistakes in custom code</H2>
      <p>
        If you wrote the integration yourself, InvalidSignature, NonceUsed and InvalidTimestamp are the usual three. Build the OAuth values fresh for every request:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that builds fresh TBA parameters for each request">
        <code>{nonceCode}</code>
      </pre>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Use HMAC-SHA256.</strong> Oracle says it is the only supported method, and the OAuth version must be 1.0.</li>
        <li><strong>Never reuse a header.</strong> A retry with the old header fails as NonceUsed. Oracle says to generate a new TBA header for each request.</li>
        <li><strong>Do not queue signed requests.</strong> The timestamp must be within five minutes of NetSuite&apos;s server time, so sign just before sending.</li>
        <li><strong>Check the realm.</strong> It is the account ID you are calling. A sandbox has its own account ID and its own tokens.</li>
        <li><strong>Send each OAuth parameter once</strong>, with a value. Oracle lists repeated, empty or malformed parameters as parameter_rejected.</li>
      </ul>

      <H2>OAuth 2.0: what the Detail value means</H2>
      <p>
        For OAuth 2.0, Oracle lists these among the <a href={OAUTH_AUDIT} className={linkClass}>Detail values in the Login Audit Trail</a>:
      </p>
      <DataTable
        label="OAuth 2.0 Detail values and fixes"
        headers={["Detail", "Fix"]}
        rows={oauthTable}
      />
      <p>
        If the refresh token itself fails, see our guide to <Link href="/blogs/netsuite-oauth-2-invalid-grant" className={linkClass}>NetSuite OAuth 2.0 invalid_grant</Link>.
      </p>

      <H2>SuiteCommerce developer tools</H2>
      <p>
        The same error can appear when you fetch or deploy a SuiteCommerce theme or extension. Oracle&apos;s <a href={DEV_TOOLS} className={linkClass}>developer tools troubleshooting page</a> says it happens when you use a role that requires two-factor authentication. Use a role with deploy permissions instead; by default, the Administrator and SCDeployer roles have them.
      </p>

      <H2>Plan the move away from TBA</H2>
      <p>
        Oracle says that as of 2027.1, no new TBA integrations can be created for SOAP web services, REST web services and RESTlets. Existing integrations keep working. If you are fixing an old TBA integration anyway, it may be a good time to plan the change. Our guide on <Link href="/blogs/netsuite-tba-to-oauth-2" className={linkClass}>moving from TBA to OAuth 2.0</Link> explains the steps.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: the login worked, but the role cannot do what was asked.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-host-cert" className={linkClass}>SSS_INVALID_HOST_CERT</Link>: a NetSuite script cannot trust the other server&apos;s certificate.</li>
        <li><Link href="/blogs/netsuite-sss-connection-time-out" className={linkClass}>SSS_CONNECTION_TIME_OUT</Link>: a NetSuite script could not reach the other server in time.</li>
      </ul>
    </ArticleLayout>
  );
}
