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

const post = getBlogPost("netsuite-oauth-2-invalid-grant");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";

const tokenLife = [
  ["Access token (any flow)", "60 minutes"],
  ["Refresh token, authorization code flow", "7 days"],
  ["Refresh token, public client", "48 hours by default and one use only. Can be set from 1 to 720 hours on the integration record"],
  ["Client credentials (machine to machine)", "No refresh token. The app signs a new request and gets a new access token"],
];

const auditTrail = [
  ["RefreshTokenExpired", "The refresh token is older than its limit. Start the authorization again"],
  ["InvalidRefreshToken", "The app sent the access token where the refresh token belongs"],
  ["ClientAuthenticationFailed", "Wrong client ID or client secret for this integration record"],
  ["ScopeMismatched", "The scope in the token does not match the boxes checked on the integration record"],
  ["IntegrationBlocked", "The integration record's State is not Enabled"],
  ["EntityOrRoleDisabled", "The user, contact or role behind the token is inactive or missing"],
  ["InvalidSignature, MissingKey", "The token was checked against the wrong key or certificate"],
  ["TokenNotAcceptable", "The token's time is wrong, or it looks issued in the future"],
];

const otherErrors = [
  ["invalid_client (401)", "Client ID or secret is wrong for the integration record"],
  ["invalid_request (400)", "A required parameter is missing or malformed, or two client authentication methods were sent"],
  ["unauthorized_client", "That grant type is not allowed for this client. Check the boxes on the integration record"],
  ["unsupported_grant_type (400)", "grant_type is not one NetSuite accepts for this request"],
  ["invalid_scope (400)", "The scope value is malformed or unknown"],
  ["invalid_token (401) on a RESTlet or REST call", "\"Invalid login attempt.\" The access token is expired, revoked or malformed. Get a new one"],
];

const faqs = [
  {
    question: "What does invalid_grant mean in NetSuite OAuth 2.0?",
    answer:
      "NetSuite rejected the authorization code or refresh token. It is expired, revoked or invalid, it belongs to a different client, the redirect URI does not match, or the PKCE code_verifier does not match. In the client credentials flow, it also comes back when a token has expired and the app must request a new one.",
  },
  {
    question: "How long does a NetSuite refresh token last?",
    answer:
      "Seven days in the authorization code flow. For public clients the default is 48 hours, the token can be used only once, and the limit can be set from 1 to 720 hours on the integration record. Access tokens last 60 minutes.",
  },
  {
    question: "Does the client credentials flow use a refresh token?",
    answer:
      "No. A machine-to-machine integration signs a new JWT with its certificate and asks for a new access token when the old one expires.",
  },
  {
    question: "Why did OAuth 2.0 stop working after a sandbox refresh?",
    answer:
      "Authorized applications and client credentials mappings are not copied to sandbox, Release Preview or other accounts. After each sandbox refresh, authorize the application again or create the mapping again.",
  },
  {
    question: "What changes for NetSuite OAuth 2.0 in 2027.1?",
    answer:
      "New integrations that use the authorization code grant flow must send PKCE parameters. Existing integrations without PKCE keep working. New integrations can also no longer use token-based authentication (TBA).",
  },
];

export default function OAuthInvalidGrantPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Integration stuck on invalid_grant?"
      ctaText="We find why NetSuite rejects the token, fix the integration record or the code, and set up token refresh so it does not happen again."
      ctaButton="Tell us about the integration"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> invalid_grant means NetSuite would not accept the authorization code or refresh token your app sent. The most common reason is a refresh token older than 7 days, which means the user must authorize the app again. Open the Login Audit Trail to see the exact reason, fix that, and make the app refresh tokens on time.
      </p>

      <H2>What invalid_grant means</H2>
      <p>
        NetSuite returns <code className="[overflow-wrap:anywhere]">{"{\"error\": \"invalid_grant\"}"}</code> with HTTP 400 from the token endpoint. According to <a href={`${ORACLE}/subsect_158521832417.html`} className={linkClass}>Oracle&apos;s error list</a>, one of these is true:
      </p>
      <ul>
        <li>The authorization code or refresh token is expired, revoked or invalid.</li>
        <li>The redirect URI is not the same as in the first step of the flow.</li>
        <li>The code or refresh token belongs to a different client ID.</li>
        <li>The PKCE <code>code_verifier</code> does not match the one from the first step.</li>
      </ul>
      <p>
        The error itself does not say which one. The Login Audit Trail does.
      </p>

      <H2>How long NetSuite OAuth 2.0 tokens last</H2>
      <DataTable
        label="NetSuite OAuth 2.0 token lifetimes"
        headers={["Token", "How long it lasts"]}
        rows={tokenLife}
      />
      <p>
        These come from Oracle&apos;s pages on the <a href={`${ORACLE}/section_158081952044.html`} className={linkClass}>token request</a> and the <a href={`${ORACLE}/section_157771733782.html`} className={linkClass}>integration record</a>. The 7-day limit is the one that catches most teams. A job that runs weekly, or an integration that was paused over a holiday, comes back to an expired refresh token.
      </p>
      <p>
        When a refresh token expires, there is no way to renew it. A user has to go through the authorization again.
      </p>

      <Diagram
        name="netsuite-oauth-invalid-grant"
        alt="Where to look for a NetSuite invalid_grant error. Authorization code flow: is the refresh token older than 7 days, was a public client token used twice, does the redirect URI match, does the PKCE code_verifier match. Client credentials flow: is exp less than 60 minutes after iat, is aud the token endpoint, does kid match the certificate ID, is the certificate active and mapped in this account."
        caption="Where to look first, by OAuth 2.0 flow. Based on Oracle's OAuth 2.0 documentation."
        desktop={{ width: 800, height: 382 }}
        mobile={{ width: 360, height: 786 }}
      />

      <H2>Find the real reason in the Login Audit Trail</H2>
      <p>
        In NetSuite, run a Login Audit Trail search and look at the Detail column for the failed request. <a href={`${ORACLE}/subsect_158711928134.html`} className={linkClass}>Oracle lists these values</a> for refresh token requests:
      </p>
      <DataTable
        label="Login Audit Trail details for refresh token errors"
        headers={["Detail", "What it means"]}
        rows={auditTrail}
      />

      <H2>invalid_grant in the client credentials (M2M) flow</H2>
      <p>
        Server jobs such as order and stock syncs usually use the <a href={`${ORACLE}/section_162730264820.html`} className={linkClass}>client credentials flow</a>. The app signs a short JWT with its private key and sends it to the token endpoint. Check these in order:
      </p>
      <ol>
        <li><strong>Expiry time:</strong> <code>exp</code> must be less than 60 minutes after <code>iat</code>. A server clock that is off can make the token look expired or issued in the future.</li>
        <li><strong>Audience:</strong> <code>aud</code> must be the token endpoint of your account, ending in <code className="[overflow-wrap:anywhere]">/services/rest/auth/oauth2/v1/token</code>.</li>
        <li><strong>Key ID:</strong> <code>kid</code> in the JWT header must be the Certificate ID NetSuite showed when the certificate was mapped.</li>
        <li><strong>Certificate:</strong> if it was revoked or has expired, <a href={`${ORACLE}/section_162686838198.html`} className={linkClass}>create a new mapping</a>. There can be at most five active certificates for each integration record, entity and role.</li>
        <li><strong>Integration record:</strong> the Client Credentials (Machine to Machine) Grant box must be checked. This flow does not work with public clients.</li>
      </ol>
      <p>
        Oracle also notes that the token endpoint returns invalid_grant when a client credentials access token has expired. In that case, nothing is broken: sign a new JWT and request a new token.
      </p>

      <H2>After a sandbox refresh</H2>
      <p>
        Authorized applications and client credentials mappings are not copied from production to sandbox, Release Preview or Next Preview accounts, and a sandbox refresh clears them. If invalid_grant starts right after a refresh, authorize the app again in the sandbox, or map the certificate again.
      </p>

      <H2>Other token errors you may see</H2>
      <DataTable
        label="Other NetSuite OAuth 2.0 errors"
        headers={["Error", "What to check"]}
        rows={otherErrors}
      />
      <p>
        If the error appears inside Celigo, see our guide to <Link href="/blogs/celigo-invalid-login-attempt" className={linkClass}>Celigo&apos;s Invalid Login Attempt error</Link>.
      </p>

      <H2>How to stop it happening again</H2>
      <ul>
        <li><strong>Use client credentials for server jobs.</strong> No person, no refresh token to expire.</li>
        <li><strong>Refresh on a schedule.</strong> In the authorization code flow, use the refresh token well inside 7 days, even when there is no data to sync.</li>
        <li><strong>Save the new refresh token every time.</strong> Public client refresh tokens work once. Keep only the newest one.</li>
        <li><strong>Alert on invalid_grant.</strong> Send it to a person, not only to a log. Retrying will not fix it.</li>
        <li><strong>Track certificate dates.</strong> Replace an M2M certificate before it expires, not after.</li>
        <li><strong>Add PKCE now.</strong> From NetSuite 2027.1, <a href={`${ORACLE}/section_158921905537.html`} className={linkClass}>new authorization code integrations must use PKCE</a>.</li>
      </ul>

      <H2>Moving from TBA or SOAP at the same time?</H2>
      <p>
        From 2027.1, new integrations can no longer use token-based authentication, and SOAP is removed in 2028.2. If you are setting up OAuth 2.0 because of that, see <Link href="/blogs/netsuite-tba-to-oauth-2" className={linkClass}>how to move from TBA to OAuth 2.0</Link> and our <Link href="/blogs/netsuite-soap-to-rest-migration" className={linkClass}>SOAP to REST migration guide</Link>.
      </p>
    </ArticleLayout>
  );
}
