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

const post = getBlogPost("netsuite-sss-author-must-be-employee");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const EMAIL_SEND = `${ORACLE}/section_4358681681.html`;
const EMAIL_BULK = `${ORACLE}/section_4358667505.html`;
const EMAIL_CAMPAIGN = `${ORACLE}/section_4431144897.html`;
const EMAIL_SAMPLE = `${ORACLE}/section_0303024311.html`;
const USER_ID = `${ORACLE}/section_4296670466.html`;
const EXECUTE_AS = `${ORACLE}/bridgehead_N2997678.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const emailErrors = [
  ["SSS_AUTHOR_MUST_BE_EMPLOYEE", "The author does not match an employee", "The author option"],
  ["SSS_INVALID_TO_EMAIL", "A recipient email address is invalid", "The recipients option"],
  ["SSS_INVALID_CC_EMAIL / SSS_INVALID_BCC_EMAIL", "A copy or blind copy address is invalid", "The cc and bcc options"],
  ["SSS_MAXIMUM_NUMBER_RECIPIENTS_EXCEEDED", "More than 10 recipients, cc and bcc together (email.send)", "Split the send"],
  ["SSS_MISSING_REQD_ARGUMENT", "A required option is missing", "author, recipients, subject and body"],
  ["WRONG_PARAMETER_TYPE", "An option has the wrong type", "author is a number"],
];

const riskyCode = `// Risky: assumes whoever runs the script is an employee
email.send({
  author: runtime.getCurrentUser().id,
  recipients: customerId,
  subject: 'Your order',
  body: 'We have received your order.'
});`;

const saferCode = `// Safer: the sender is a setting on the deployment
const senderId = runtime.getCurrentScript()
  .getParameter({ name: 'custscript_email_sender' });

if (!senderId) {
  log.error('Email not sent', 'No sender set on the deployment');
  return;
}

email.send({
  author: Number(senderId),              // employee internal ID
  recipients: customerId,
  subject: 'Your order',
  body: 'We have received your order.',
  replyTo: 'orders@yourcompany.com'      // where replies go
});`;

const checkCode = `// Run as a role that can see employees
const matches = search.create({
  type: search.Type.EMPLOYEE,
  filters: [['internalid', 'anyof', authorId]],
  columns: ['entityid', 'email', 'isinactive']
}).run().getRange({ start: 0, end: 1 });

log.audit('Author check', {
  authorId: authorId,
  userId: runtime.getCurrentUser().id,
  context: runtime.executionContext,
  employee: matches.length ? matches[0] : 'no match'
});`;

const faqs = [
  {
    question: "What does SSS_AUTHOR_MUST_BE_EMPLOYEE mean?",
    answer:
      "A script tried to send email and the author it passed does not match an employee. Oracle's message is: The author internal id or email must match an employee. Pass the internal ID of an employee record as the author.",
  },
  {
    question: "Can a customer or vendor be the author of a SuiteScript email?",
    answer:
      "No. A customer, vendor or contact ID can be a recipient, but Oracle's error table for the N/email send methods says the author must match an employee.",
  },
  {
    question: "Can I send NetSuite email from a shared address such as orders@?",
    answer:
      "The author option in email.send takes an employee's internal ID, not a shared address. If you want replies to reach a shared inbox, pass an employee as the author and set the replyTo option.",
  },
  {
    question: "Why do I get a Permission Violation after changing the author?",
    answer:
      "Sending on another user's behalf needs the Vicarious Email permission. Oracle says that when a user without it runs SuiteScript that sends email as someone else, a Permission Violation error is returned.",
  },
  {
    question: "Why does the script work for some users but not others?",
    answer:
      "A likely reason is that the author is the current user's ID, which changes with who runs the script. If that ID does not belong to an employee, the send fails. Log the ID and the execution context to confirm.",
  },
];

export default function AuthorMustBeEmployeePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script emails not going out?"
      ctaText="Send us the error and the script. We find which sender it passes, and fix it so the email goes out."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_AUTHOR_MUST_BE_EMPLOYEE</code> means the <code>author</code> your script passed to the N/email module does not match an employee. Pass the internal ID of an employee record, not a customer, vendor or contact ID. Do not assume the current user is an employee: set the sender in a script parameter, and use <code>replyTo</code> if replies should go to a shared inbox.
      </p>

      <H2>What the error means</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>SuiteScript error code list</a> gives the message <em>The author internal id or email must match an employee.</em> Oracle lists it for <a href={EMAIL_SEND} className={linkClass}>email.send</a>, <a href={EMAIL_BULK} className={linkClass}>email.sendBulk</a> and <a href={EMAIL_CAMPAIGN} className={linkClass}>email.sendCampaignEvent</a>.
      </p>
      <p>
        In <code>email.send</code> and <code>email.sendBulk</code>, <code>author</code> is required and is the internal ID of the sender, as a number. Oracle says to find it under Lists &gt; Employees. <code>email.sendCampaignEvent</code> has no <code>author</code> option, and Oracle does not say which setting to check if that method throws this error, so start with the sender on the campaign event and its template.
      </p>

      <H2>Why it happens</H2>
      <Diagram
        name="sss-author-must-be-employee-fixes"
        alt="SSS_AUTHOR_MUST_BE_EMPLOYEE: what to check. If the author is the current user's ID, confirm that user is an employee, or use a set sender. If the ID belongs to a customer, vendor or contact, use it as a recipient and pass an employee as author. If the ID was copied from a sample or another account, look up the employee in this account. If replies should reach a shared inbox, keep an employee as author and set replyTo. If you then get a Permission Violation, check the Vicarious Email permission."
        caption="Check who the author really is. Based on Oracle's N/email pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1202 }}
      />
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>The author is the current user.</strong> <a href={USER_ID} className={linkClass}>runtime.getCurrentUser().id</a> is whoever is running the script. If that is not an employee, for example a customer on your web store, the ID cannot be used as the author.</li>
        <li><strong>The wrong record ID.</strong> The ID of a customer, vendor or contact was passed as the author, often because the <code>author</code> and <code>recipients</code> values were swapped or read from the wrong field.</li>
        <li><strong>A hard-coded ID.</strong> The number came from a code sample, or from a sandbox where it points to a different record. Oracle&apos;s <a href={EMAIL_SAMPLE} className={linkClass}>N/email sample</a> says its sender ID is a placeholder you must replace.</li>
        <li><strong>An email address that matches no employee.</strong> Oracle&apos;s error table covers an address as well as an ID. Use the employee&apos;s internal ID, which is the documented input.</li>
      </ul>

      <H2>How to find the bad value</H2>
      <p>
        Log what the script passes just before the send. Then check that ID against employees. The search below is a debugging aid: run it as a role that can view employee records, because a restricted role may return no match for a real employee.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Check whether the author ID is an employee">
        <code>{checkCode}</code>
      </pre>

      <H2>How to fix it</H2>
      <p>
        For automated email, such as order notices, alerts and nightly summaries, we advise choosing the sender on purpose instead of taking whoever triggered the script. Add an Employee list/record script parameter and set it on each deployment. That also lets sandbox and production use different senders without a code change.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Sender taken from the current user">
        <code>{riskyCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="Sender taken from a script parameter">
        <code>{saferCode}</code>
      </pre>
      <p>
        Pick an employee record that will not be removed or changed when one person leaves, and check that it has the email address you expect.
      </p>

      <H2>Watch for the next error: Permission Violation</H2>
      <p>
        Once the author is a fixed employee, it is often not the person running the script. Oracle says that sending on another user&apos;s behalf needs a role with the <strong>Vicarious Email</strong> permission, and that without it a Permission Violation error is returned. See the note on the <a href={EMAIL_SEND} className={linkClass}>email.send page</a>.
      </p>
      <p>
        Add that permission to the roles that need it, or, for script types that support it, use the deployment&apos;s Execute as Role field. Oracle warns that <a href={EXECUTE_AS} className={linkClass}>running as Administrator</a> gives unrestricted access, so use it only when a narrower role cannot do the job. Test with the real role, not only as Administrator.
      </p>

      <H2>Other errors from the same send call</H2>
      <DataTable
        label="Common N/email errors"
        headers={["Error", "When it is thrown", "Check"]}
        rows={emailErrors}
        cardsOnPhone
      />
      <p>
        Attachments have limits too: Oracle allows 10 MB for each attachment and 15 MB for the whole message.
      </p>

      <H2>Related guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: a required option was not passed.</li>
        <li><Link href="/blogs/netsuite-wrong-parameter-type" className={linkClass}>WRONG_PARAMETER_TYPE</Link>: an option has the wrong type.</li>
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: the script&apos;s role is not allowed to do this.</li>
        <li><Link href="/blogs/suitescript-client-vs-user-event-script" className={linkClass}>Client script vs user event script</Link>: where to put logic such as sending email.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have guides for.</li>
      </ul>
    </ArticleLayout>
  );
}
