import { MetadataRoute } from "next";
import { blogPosts } from "@/app/lib/blogPosts";

const BASE_URL = "https://mercurionconsulting.com";

type SitemapRoute = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

// Explicit list of indexable routes. Add new public routes here as pages launch.
const INDEXABLE_ROUTES: SitemapRoute[] = [
  { path: "", changeFrequency: "monthly", priority: 1 },
  { path: "/case-studies", changeFrequency: "monthly", priority: 0.8 },
  {
    path: "/services/suitecommerce-development",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/suitescript-development",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/suitescript-2-1-migration",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/suitecommerce-consultant",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/suitecommerce-support",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/netsuite-integrations",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/celigo-netsuite-integration",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/shopify-netsuite-integration",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/woocommerce-netsuite-integration",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/netsuite-consultant",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/angular-consultant",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/suitecommerce-checkout-customization",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/netsuite-agency-partner",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
  { path: "/blogs", changeFrequency: "weekly", priority: 0.7 },
  ...blogPosts.map(
    (post): SitemapRoute => ({
      path: `/blogs/${post.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  ),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return INDEXABLE_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
