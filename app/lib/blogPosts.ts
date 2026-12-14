export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  /** ISO date, YYYY-MM-DD */
  publishedAt: string;
};

// Newest first. Adding a post here puts it on /blogs, the homepage and the sitemap.
export const blogPosts: BlogPost[] = [
  {
    slug: "find-scripts-not-on-suitescript-2-1",
    title: "How to Find NetSuite Scripts That Are Not on SuiteScript 2.1",
    metaTitle: "How to Find Scripts Not on SuiteScript 2.1 | Mercurion",
    description:
      "From NetSuite 2028.2, all scripts must use SuiteScript 2.1. See three ways to find older scripts, what to record, and which ones to fix first.",
    publishedAt: "2026-12-14",
  },
  {
    slug: "netsuite-soap-to-rest-migration",
    title: "NetSuite SOAP to REST Migration: Key Dates and Steps",
    metaTitle: "NetSuite SOAP to REST Migration: Dates and Steps | Mercurion",
    description:
      "NetSuite plans to remove SOAP web services in 2028.2, and older versions stop sooner. See the dates, how to find SOAP integrations and how to move to REST.",
    publishedAt: "2026-12-13",
  },
  {
    slug: "shiphawk-live-rates-suitecommerce-checkout",
    title: "How to Show Live ShipHawk Rates in SuiteCommerce Checkout",
    metaTitle: "ShipHawk in SuiteCommerce: Live Checkout Rates | Mercurion",
    description:
      "How to show live ShipHawk shipping rates in SuiteCommerce checkout: what NetSuite offers, how the connection works, common problems and what to test.",
    publishedAt: "2026-12-13",
  },
  {
    slug: "suitecommerce-preorders-backorders",
    title: "How to Handle Preorders and Backorders in SuiteCommerce",
    metaTitle: "SuiteCommerce Preorders and Backorders: A Guide | Mercurion",
    description:
      "How preorders and backorders work in SuiteCommerce: NetSuite's out-of-stock settings, mixed carts, what to customize, and what to test before launch.",
    publishedAt: "2026-12-13",
  },
];

export function getBlogPost(slug: string): BlogPost {
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) throw new Error(`Unknown blog post: ${slug}`);
  return post;
}

export function formatPostDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
