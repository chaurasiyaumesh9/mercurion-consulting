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

const post = getBlogPost("stripe-netsuite-integration");

export const metadata = getPostMetadata(post);

const STRIPE = "https://docs.stripe.com/use-stripe-apps/netsuite";

const optionsTable = [
  ["Stripe Connector for NetSuite", "Stripe is your main payment tool and you want payouts matched to bank deposits", "It follows its own rules for how records are created"],
  ["An integration platform, such as Celigo", "You already use one for other systems", "You set up and look after the flows"],
  ["A custom integration", "Your records or rules do not fit a standard tool", "You own the code and its maintenance"],
  ["CSV import", "You have a few payments a month", "Manual work, and easy to get wrong"],
];

const eventsTable = [
  ["A payment succeeds", "A customer payment, and a customer if there is none"],
  ["A payment for a Stripe invoice succeeds", "Also an invoice in NetSuite"],
  ["A payment fails", "Nothing"],
  ["A refund, no Stripe invoice", "A customer refund"],
  ["A refund on a Stripe invoice", "A credit memo and a customer refund"],
  ["A payout is sent", "One bank deposit with its payments, refunds and fees"],
];

const depositLines = [
  ["Payments and refunds in the payout", "Moved from Undeposited Funds to the bank account on the deposit"],
  ["Stripe processing fees and other Stripe fees", "Cash Back lines"],
  ["Dispute fees", "Cash Back lines"],
  ["Refunded Stripe fees", "Other Deposit lines"],
  ["A dispute you won", "The fee refund and the returned amount as Other Deposit lines"],
];

const mismatchTable = [
  ["The payout did not sync at all", "A payment, refund or dispute failed validation: it was already deposited, is not in Undeposited Funds, or the amounts differ. Admins get an email listing the records. Fix them, then retry"],
  ["The deposit has a mismatch note in the memo", "Often transactions from before the record sync start date, or a setup the connector does not handle"],
  ["A refund is missing from the deposit", "Refunds on transactions before the sync start date are skipped. Create them in NetSuite by hand and reconcile them yourself"],
  ["A refund never reached NetSuite", "The original charge was a cash sale, which the connector does not support for refunds"],
  ["A dispute amount differs from the payment", "Another system created the payment, for example with shipping or tax from Shopify, or the payment was currency-converted"],
  ["A payment was reversed days later", "A delayed method such as ACH failed. The connector unapplies the payment and refunds it in NetSuite"],
];

const faqs = [
  {
    question: "How do I reconcile Stripe payouts in NetSuite?",
    answer:
      "With Stripe's connector, each payout becomes one bank deposit. Payments and refunds move from Undeposited Funds to the bank account, and fees, dispute fees and reversals are added as lines, so the deposit total should equal the amount on your bank statement.",
  },
  {
    question: "How are Stripe disputes recorded in NetSuite?",
    answer:
      "Stripe's connector creates a customer refund for the disputed amount and records the dispute fee on the bank deposit. If the payment was applied to an invoice, it also creates a credit memo. If you win, the returned amount and fee appear as Other Deposit lines on a later payout.",
  },
  {
    question: "Does Stripe integrate with NetSuite?",
    answer:
      "Yes. Stripe has its own Stripe Connector for NetSuite. You can also connect the two with an integration platform such as Celigo, or with a custom integration.",
  },
  {
    question: "How are Stripe fees recorded in NetSuite?",
    answer:
      "With Stripe's connector, the fees are lines on the bank deposit for each payout. The deposit total is then compared with your bank statement.",
  },
  {
    question: "Why did a Stripe payout not sync to NetSuite?",
    answer:
      "The connector checks every payment, refund and dispute in the payout first. If one does not match, because the amount differs or it was already deposited, the payout does not sync and administrators get an email.",
  },
  {
    question: "Can customers pay NetSuite invoices through Stripe?",
    answer:
      "Yes. Stripe's connector can add a payment page link to each new NetSuite invoice, and it applies the payment to that invoice.",
  },
];

export default function StripeNetSuitePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Connecting payments to NetSuite?"
      ctaText="We help you choose the simplest option that fits, and build the parts a standard connector does not cover."
      ctaButton="Discuss your integration"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integrations",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> If Stripe is your main payment tool, look at Stripe&apos;s own connector first. It creates payments and refunds in NetSuite and turns each payout into one bank deposit, with fees and disputes as lines, so the deposit matches your bank statement. Choose an integration platform if you already run one, and a custom integration only when your rules do not fit either.
      </p>

      <H2>The hard part is the payout, not the payment</H2>
      <p>
        Creating a payment in NetSuite is the easy part. The trouble starts at month end. Stripe sends one amount to your bank that covers many payments, minus refunds, disputes and fees. Your bank shows one number, and NetSuite shows a long list of payments that add up to a different one.
      </p>
      <p>
        So judge each option by one question: <strong>can my accountant match a Stripe payout to one deposit in NetSuite?</strong>
      </p>

      <H2>Your four options</H2>
      <DataTable
        label="Ways to connect Stripe and NetSuite"
        headers={["Option", "Good fit when", "Keep in mind"]}
        rows={optionsTable}
        cardsOnPhone
      />

      <H2>What Stripe&apos;s connector creates in NetSuite</H2>
      <p>
        Stripe documents <a href={`${STRIPE}/sync-data`} className={linkClass}>what each event does</a>. The main ones:
      </p>
      <DataTable
        label="Stripe events and the NetSuite records the connector creates"
        headers={["In Stripe", "In NetSuite"]}
        rows={eventsTable}
      />
      <p>
        Payments first go to the Undeposited Funds account. The connector then moves them to your bank account on <a href={`${STRIPE}/stripe-payouts-netsuite`} className={linkClass}>one deposit per payout, with the fees as lines</a>.
      </p>

      <H2>How to reconcile Stripe payouts in NetSuite</H2>
      <p>
        Each Stripe payout is one amount in your bank: payments, minus refunds, disputes and fees. According to <a href={`${STRIPE}/stripe-payouts-netsuite`} className={linkClass}>Stripe&apos;s payout documentation</a>, the connector rebuilds that amount as one NetSuite deposit:
      </p>
      <Diagram
        name="stripe-payout-netsuite-deposit"
        alt="How a Stripe payout becomes one NetSuite bank deposit. Payments and refunds move from Undeposited Funds onto the deposit. Stripe fees and dispute fees are Cash Back lines. Refunded fees and won disputes are Other Deposit lines. The deposit total should match the bank statement."
        caption="One Stripe payout, one NetSuite deposit. Based on Stripe's connector documentation."
        desktop={{ width: 800, height: 426 }}
        mobile={{ width: 360, height: 774 }}
      />
      <DataTable
        label="Where each part of a Stripe payout goes on the NetSuite deposit"
        headers={["Part of the payout", "On the NetSuite deposit"]}
        rows={depositLines}
      />
      <p>
        Before it creates the deposit, the connector checks every payment, refund and dispute in the payout. Each must be in Undeposited Funds, not already deposited, and the same amount in both systems. Then it checks that the deposit total and date match the bank. Fee accounts can be changed in the Stripe app under Settings &gt; Accounts mapping.
      </p>

      <H2>Why a Stripe payout does not match NetSuite</H2>
      <DataTable
        label="Why a Stripe payout does not match the NetSuite deposit"
        headers={["What you see", "Usual reason"]}
        rows={mismatchTable}
      />
      <p>
        The connector retries a failed payout on its own, and when the payout is updated in Stripe. You can also retry it from the synced records drawer. Read the <a href={`${STRIPE}/stripe-refunds-netsuite`} className={linkClass}>refunds</a> and <a href={`${STRIPE}/stripe-disputes-netsuite`} className={linkClass}>disputes</a> pages before you go live, because both decide which accounts take the cost.
      </p>

      <H2>What to check before you choose the connector</H2>
      <ul>
        <li><strong>Payout setting.</strong> Deposit automation needs automatic payouts in Stripe. It does not work with manual payouts.</li>
        <li><strong>Who creates the payment today.</strong> If your web store or another tool already creates customer payments in NetSuite, a second tool may create them twice. Pick one owner.</li>
        <li><strong>Customer matching.</strong> The connector creates a customer when it finds none. Agree how customers are matched before you go live, or you may have to clean up duplicates later.</li>
        <li><strong>Start date.</strong> Stripe says transactions from before the sync start date can cause a mismatch between the deposit and the payout.</li>
        <li><strong>Old invoices.</strong> The <a href={`${STRIPE}/invoice-payment-page`} className={linkClass}>invoice payment page</a> works for new invoices. Past ones need a script.</li>
      </ul>

      <H2>When an integration platform is better</H2>
      <p>
        If Celigo or a similar tool already moves your orders, adding payments there keeps everything in one place, with one error list to watch. You may have to design the payout and fee logic yourself, so check how a payout with a refund and a dispute is handled before you commit. See <Link href="/services/celigo-netsuite-integration" className={linkClass}>how we work with Celigo and NetSuite</Link>.
      </p>

      <H2>When custom makes sense</H2>
      <p>
        A custom integration fits when payments must land on custom records, be split across subsidiaries by your own rules, or follow an approval that no standard tool knows. Keep it small. It can be enough to let a connector do the payments and add one script for the rule that is special to you.
      </p>

      <H2>Test these cases first</H2>
      <ol>
        <li>A normal payment, through to the payout and the bank deposit.</li>
        <li>A partial refund after the payout.</li>
        <li>A dispute that you lose, and one that you win.</li>
        <li>A payment in another currency, if you take them.</li>
        <li>A customer who already exists in NetSuite under a slightly different name.</li>
      </ol>
      <p>
        Test in a NetSuite sandbox, not in production, and have the person who does the bank reconciliation check the result.
      </p>
    </ArticleLayout>
  );
}
