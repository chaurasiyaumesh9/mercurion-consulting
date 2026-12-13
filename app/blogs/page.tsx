import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/app/components/layout/Footer";
import { Navigation } from "@/app/components/layout/Navigation";
import { blogPosts, formatPostDate } from "@/app/lib/blogPosts";

const PAGE_URL = "https://mercurionconsulting.com/blogs";
const PAGE_TITLE = "NetSuite & SuiteCommerce Blog | Mercurion";
const PAGE_DESCRIPTION =
  "Practical articles on SuiteCommerce, SuiteScript and NetSuite integrations from Mercurion Consulting, for store managers and NetSuite admins.";
const IMAGE = {
  url: "https://mercurionconsulting.com/og-image.webp",
  width: 1200,
  height: 630,
  alt: "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
};

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    siteName: "Mercurion Consulting",
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [{ url: IMAGE.url, alt: IMAGE.alt }],
  },
};

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <section className="bg-[#0F3D3E] text-white">
          <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-[80px] flex flex-col gap-6">
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              NetSuite &amp; SuiteCommerce Insights
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              Practical articles on SuiteCommerce, SuiteScript and NetSuite integrations, for store managers and NetSuite admins.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col gap-3"
              >
                <p className="text-sm font-medium text-[#4B5F5D]">
                  <time dateTime={post.publishedAt}>
                    {formatPostDate(post.publishedAt)}
                  </time>{" "}
                  · Umesh Chaurasiya
                </p>
                <h2 className="font-heading text-[22px] font-bold leading-[1.3] text-[#12201F]">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="hover:text-[#0F766E] transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-[#12201F] text-[16px] leading-relaxed">
                  {post.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
