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

const post = getBlogPost("netsuite-session-timed-out");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const SOAP_SESSIONS = `${ORACLE}/section_N3447680.html`;
const SESSION_TYPES = `${ORACLE}/section_1534882804.html`;
const UI_SESSIONS = `${ORACLE}/section_1534882691.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const timeouts = [
  ["User interface (UI)", "Idle: 180 minutes by default (admins can set 15 to 720). Absolute: 12 hours."],
  ["SOAP web services", "Idle: 20 minutes. Absolute: 60 minutes. One operation: 15 minutes."],
  ["SuiteAnalytics Connect", "Idle: 90 minutes."],
  ["Web stores hosted by NetSuite", "Idle: 20 minutes, then the shopper becomes anonymous."],
];

const messages = [
  ["Your connection has timed out. Please log in again.", "The session ended, or the client did not send the session cookies back."],
  ["Your session has timed out. Please re-enter your information and try again.", "A UI page was open too long; enter the data again."],
  ["Your session has timed out. Please re-print the document(s).", "A print job ran after the session ended; print again."],
];

const retryCode = `// Retry once with a fresh session when SOAP returns SESSION_TIMED_OUT
async function call(op) {
  try {
    return await op(session);
  } catch (e) {
    const code = e?.detail?.code || e?.code;
    if (code !== 'SESSION_TIMED_OUT') throw e;
    session = await login();   // or, better, use token-based auth (no session)
    return op(session);
  }
}`;

const faqs = [
  {
    question: "What does SESSION_TIMED_OUT mean in NetSuite?",
    answer:
      "The session your request uses has ended, or NetSuite can't find it. Oracle's error list gives messages such as “Your connection has timed out. Please log in again.” In SOAP web services it is returned as an InvalidSessionFault.",
  },
  {
    question: "How long do NetSuite SOAP web services sessions last?",
    answer:
      "Oracle's session pages give an idle timeout of 20 minutes, an absolute timeout of 60 minutes even if the session is active, and 15 minutes for one operation. Oracle adds that these values can change without notice, so don't build on them.",
  },
  {
    question: "Why do I get SESSION_TIMED_OUT right after logging in?",
    answer:
      "Oracle's SOAP session page says your client must keep the cookies the server sends and send them back on each request. If it doesn't, you get “SESSION_TIMED_OUT - Your connection has timed out. Please log in again.” In Axis, enable MaintainSession; in .NET, use a CookieContainer.",
  },
  {
    question: "How do I stop session timeouts for good?",
    answer:
      "Use sessionless authentication. Oracle says integrations should use request-level credentials such as token-based authentication instead of sessions. Note Oracle also says support for SOAP web services and TBA ends in NetSuite 2028.2, and suggests sessionless REST web services where possible.",
  },
  {
    question: "Can I change the UI session timeout?",
    answer:
      "Yes. Oracle says an administrator can set Idle Session Timeout in Minutes at Setup > Company > Preferences > General Preferences, from 15 to 720 minutes. For roles that can view unencrypted credit card data, the idle timeout is 15 minutes.",
  },
];

export default function SessionTimedOutPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Integration keeps losing its session?"
      ctaText="Send us the error and how the integration logs in. We move it to sessionless authentication or add safe retries so it stops failing."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> SESSION_TIMED_OUT means the NetSuite session your request uses has ended. In SOAP web services, sessions end after 20 minutes idle or 60 minutes in total, and the error also shows when your client doesn&apos;t send the session cookies back. Log in again and retry, keep the cookies, or better, use token-based authentication so there is no session to time out.
      </p>

      <Diagram
        name="session-timed-out-fixes"
        alt="SESSION_TIMED_OUT: why the session ended. SOAP session idle 20 minutes or older than 60: log in again, or move to token-based auth. Client does not send the cookies back: keep the session cookies with MaintainSession or CookieContainer. Using a session after logout: retry with a new session. Operation runs over 15 minutes: use asynchronous requests. UI idle past the timeout: log in again; admins set 15 to 720 minutes."
        caption="Most cases are SOAP sessions. Based on Oracle's session management pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1101 }}
      />

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has these messages for SESSION_TIMED_OUT:
      </p>
      <DataTable
        label="SESSION_TIMED_OUT messages in Oracle's error list and what each means"
        headers={["Oracle's message", "What it means"]}
        rows={messages}
        cardsOnPhone
      />

      <H2>Session timeouts by type</H2>
      <p>
        From Oracle&apos;s <a href={SESSION_TYPES} className={linkClass}>Types of NetSuite Sessions</a> and <a href={UI_SESSIONS} className={linkClass}>User Interface (UI) Sessions</a>. Each type is managed on its own:
      </p>
      <DataTable
        label="NetSuite session timeouts by session type, from Oracle's session pages"
        headers={["Session", "Timeouts"]}
        rows={timeouts}
        cardsOnPhone
      />

      <H2>SOAP web services: the common causes</H2>
      <p>
        Oracle&apos;s <a href={SOAP_SESSIONS} className={linkClass}>Session Management for SOAP Web Services</a> page gives these:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Idle or absolute timeout:</strong> 20 minutes without a request, or 60 minutes in total, even when active.</li>
        <li><strong>Cookies not kept:</strong> the client must send back every cookie from the login response, including JSESSIONID. If it doesn&apos;t, you get SESSION_TIMED_OUT.</li>
        <li><strong>Using a session after logout:</strong> returns SESSION_TIMED_OUT.</li>
        <li><strong>Long operations:</strong> an operation over 15 minutes times out; Oracle suggests asynchronous requests.</li>
      </ul>
      <p>
        Oracle says your code should handle this by retrying when it gets an InvalidSessionFault (SESSION_TIMED_OUT):
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that logs in again and retries once on SESSION_TIMED_OUT">
        <code>{retryCode}</code>
      </pre>

      <H2>The lasting fix: no sessions</H2>
      <p>
        Oracle says integrations should use sessionless request-level credentials, with token-based authentication preferred, and that the login operation no longer works from the 2020.1 endpoint. Oracle also notes support for SOAP web services and TBA ends in 2028.2, and suggests REST web services where possible. If you are planning that move, see our guides below.
      </p>

      <H2>Related guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-soap-to-rest-migration" className={linkClass}>NetSuite SOAP to REST migration</Link>.</li>
        <li><Link href="/blogs/netsuite-tba-to-oauth-2" className={linkClass}>Moving from TBA to OAuth 2.0</Link>.</li>
        <li><Link href="/blogs/netsuite-ws-concur-session-disallwd" className={linkClass}>WS_CONCUR_SESSION_DISALLWD</Link>: only one request per session at a time.</li>
        <li><Link href="/blogs/netsuite-invalid-login-attempt" className={linkClass}>INVALID_LOGIN_ATTEMPT</Link>: the login itself failed.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
