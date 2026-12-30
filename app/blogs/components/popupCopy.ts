import type { BlogPost } from "@/app/lib/blogPosts";

export type PopupCopy = {
  /** Popup heading and text. */
  title: string;
  text: string;
  /** Phone bar text. */
  barText: string;
  /** Box in the middle of the post. */
  inlineTitle: string;
  inlineText: string;
};

const ERROR_CODE = /\b[A-Z][A-Z0-9]*_[A-Z0-9_]*[A-Z0-9]\b/;
const REPLY = "Our team will look at it and reply with the next steps.";

const INTEGRATION_WORDS = [
  "integration",
  "shopify",
  "celigo",
  "woocommerce",
  "stripe",
  "shiphawk",
  "shipperhq",
  "soap",
  "rest",
  "oauth",
  "tba",
  "connector",
];

const PAGE_COPY: Record<string, Omit<PopupCopy, "barText"> & { barText?: string }> = {
  "suitescript-governance-calculator": {
    title: "Want our team to check your script's usage?",
    text: `Paste the script or tell us what it does and how many records it handles. ${REPLY}`,
    inlineTitle: "Script close to the limit?",
    inlineText: "Send us the script and roughly how many records it handles. Our team will look at where the units go and reply with the next steps.",
    barText: "Script close to the limit?",
  },
  "suitescript-1-0-to-2-1-api-map": {
    title: "Want our team to review your 1.0 scripts?",
    text: `Tell us how many SuiteScript 1.0 scripts you have and what they do. ${REPLY}`,
    inlineTitle: "Lots of 1.0 scripts to move?",
    inlineText: "Send us a list of your SuiteScript 1.0 scripts, or one script you are stuck on. Our team will look at it and reply with the next steps.",
    barText: "Moving 1.0 scripts to 2.1?",
  },
  "netsuite-2027-1-changes": {
    title: "Not sure what 2027.1 means for your account?",
    text: `Tell us which integrations and scripts you run, and how they sign in. ${REPLY}`,
    inlineTitle: "Want our team to check what 2027.1 affects?",
    inlineText: `Tell us which integrations you run and whether they use NLAuth, TBA or SOAP. ${REPLY}`,
    barText: "Ready for NetSuite 2027.1?",
  },
  "netsuite-soap-to-rest-migration": {
    title: "Moving your integrations off SOAP?",
    text: `Tell us which integrations still use SOAP web services and what they sync. ${REPLY}`,
    inlineTitle: "Want our team to plan the move to REST?",
    inlineText: `Tell us which integrations use SOAP and what they sync. ${REPLY}`,
    barText: "Moving off SOAP?",
  },
  "find-scripts-not-on-suitescript-2-1": {
    title: "Found scripts that need moving to 2.1?",
    text: `Tell us roughly how many scripts you found and what they do. ${REPLY}`,
    inlineTitle: "Want our team to sort your script list?",
    inlineText: `Send us the list of scripts you found. Our team will look at what to retire, what to migrate first, and reply with the next steps.`,
    barText: "Scripts to move to 2.1?",
  },
  "celigo-netsuite-errors": {
    title: "Is your Celigo flow still failing?",
    text: `Send us the error from the flow and which records it was syncing. ${REPLY}`,
    inlineTitle: "Error not on this list?",
    inlineText: `Send us the exact error from the Celigo flow and the record it failed on. ${REPLY}`,
    barText: "Celigo flow still failing?",
  },
  "netsuite-error-codes": {
    title: "Can't find your error, or the fix didn't work?",
    text: `Send us the exact error message and where it shows up. ${REPLY}`,
    inlineTitle: "Error not listed here?",
    inlineText: "Send us the exact error message and where it shows up. Our team will look at it and reply with the next steps.",
    barText: "Stuck on a NetSuite error?",
  },
};

/** Wording for the popup and the in-post box that fits the post being read. */
export function getPopupCopy(post: BlogPost): PopupCopy {
  const tool = PAGE_COPY[post.slug];
  if (tool) return { barText: tool.title, ...tool };

  const code = post.title.match(ERROR_CODE)?.[0];
  if (code) {
    return {
      title: `Still seeing ${code}?`,
      text: `Tell us where the error shows up and what changed before it started. ${REPLY}`,
      barText: `Still seeing ${code}?`,
      inlineTitle: "Fix didn't work?",
      inlineText: `Send us the exact ${code} message and the script, record or import it came from. ${REPLY}`,
    };
  }

  const slug = post.slug.toLowerCase();
  const words = slug.split("-");

  if (slug.includes("suitecommerce") || words.includes("sca") || words.includes("shiphawk")) {
    return {
      title: "Need help with your SuiteCommerce store?",
      text: `Tell us what you want to fix or build on your store. ${REPLY}`,
      barText: "Need help with SuiteCommerce?",
      inlineTitle: "Want our team to do this on your store?",
      inlineText: `Tell us which version you run and what you want to change. ${REPLY}`,
    };
  }

  if (words.includes("angular")) {
    return {
      title: "Need help with your Angular app?",
      text: `Tell us what you want to upgrade or fix. ${REPLY}`,
      barText: "Need help with Angular?",
      inlineTitle: "Want our team to handle the upgrade?",
      inlineText: `Tell us your current Angular version and what the app does. ${REPLY}`,
    };
  }

  if (words.includes("csv")) {
    return {
      title: "Stuck on a NetSuite CSV import?",
      text: `Tell us what you are importing and which errors you see. ${REPLY}`,
      barText: "Stuck on a CSV import?",
      inlineTitle: "Import still failing?",
      inlineText: `Send us the error messages and the record type you are importing. ${REPLY}`,
    };
  }

  if (INTEGRATION_WORDS.some((word) => words.includes(word) || slug.includes(word))) {
    return {
      title: "Need help with a NetSuite integration?",
      text: `Tell us which systems you are connecting and where it breaks. ${REPLY}`,
      barText: "Need help with an integration?",
      inlineTitle: "Integration still not syncing?",
      inlineText: `Tell us which systems you connect, the tool you use, and the error you see. ${REPLY}`,
    };
  }

  if (["suitescript", "script", "suiteql", "search"].some((word) => slug.includes(word))) {
    return {
      title: "Need help with a SuiteScript problem?",
      text: `Tell us what the script should do and what happens instead. ${REPLY}`,
      barText: "Need help with SuiteScript?",
      inlineTitle: "Want our team to write or fix the script?",
      inlineText: `Tell us what the script should do and what happens instead. ${REPLY}`,
    };
  }

  return {
    title: "Need help with NetSuite?",
    text: `Tell us what you are working on. ${REPLY}`,
    barText: "Need help with NetSuite?",
    inlineTitle: "Want our team to sort this out?",
    inlineText: `Tell us what you are seeing in your account. ${REPLY}`,
  };
}
