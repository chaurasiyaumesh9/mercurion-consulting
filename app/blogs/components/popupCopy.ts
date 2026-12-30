import type { BlogPost } from "@/app/lib/blogPosts";

export type PopupCopy = {
  title: string;
  text: string;
  barText: string;
};

const ERROR_CODE = /\b[A-Z][A-Z0-9]*_[A-Z0-9_]*[A-Z0-9]\b/;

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

/** Popup wording that fits the blog post the visitor is reading. */
export function getPopupCopy(post: BlogPost): PopupCopy {
  const code = post.title.match(ERROR_CODE)?.[0];
  if (code) {
    return {
      title: `Still seeing ${code}?`,
      text: "Tell us where the error shows up and what changed before it started. Our team will look at it and reply with the next steps.",
      barText: `Still seeing ${code}?`,
    };
  }

  const slug = post.slug.toLowerCase();
  const words = slug.split("-");

  if (words.includes("angular") && !slug.includes("suitecommerce")) {
    return {
      title: "Need help with your Angular app?",
      text: "Tell us what you want to upgrade or fix. Our team will look at it and reply with the next steps.",
      barText: "Need help with Angular?",
    };
  }

  if (words.includes("csv")) {
    return {
      title: "Stuck on a NetSuite CSV import?",
      text: "Tell us what you are importing and which errors you see. Our team will look at it and reply with the next steps.",
      barText: "Stuck on a CSV import?",
    };
  }

  if (slug.includes("suitecommerce") || words.includes("sca")) {
    return {
      title: "Need help with your SuiteCommerce store?",
      text: "Tell us what you want to fix or build on your store. Our team will look at it and reply with the next steps.",
      barText: "Need help with SuiteCommerce?",
    };
  }

  if (INTEGRATION_WORDS.some((word) => words.includes(word) || slug.includes(word))) {
    return {
      title: "Need help with a NetSuite integration?",
      text: "Tell us which systems you are connecting and where it breaks. Our team will look at it and reply with the next steps.",
      barText: "Need help with an integration?",
    };
  }

  if (["suitescript", "script", "suiteql", "search"].some((word) => slug.includes(word))) {
    return {
      title: "Need help with a SuiteScript problem?",
      text: "Tell us what the script should do and what happens instead. Our team will look at it and reply with the next steps.",
      barText: "Need help with SuiteScript?",
    };
  }

  return {
    title: "Need help with NetSuite?",
    text: "Tell us what you are working on. Our team will look at it and reply with the next steps.",
    barText: "Need help with NetSuite?",
  };
}
