import { Children, Fragment, isValidElement } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/app/components/layout/Footer";
import { Navigation } from "@/app/components/layout/Navigation";
import { type BlogPost, formatPostDate } from "@/app/lib/blogPosts";
import { BlogLeadPopup } from "./BlogLeadPopup";
import { OpenPopupLink } from "./OpenPopupLink";
import { getPopupCopy, type PopupCopy } from "./popupCopy";
import {
  getBlogPostingSchema,
  getFaqPageSchema,
} from "@/app/lib/structuredData";

const SITE_URL = "https://mercurionconsulting.com";

const getShareImage = (post: BlogPost) => ({
  url: `${SITE_URL}${post.shareImage ?? "/og-image.webp"}`,
  width: 1200,
  height: 630,
  alt: post.shareImage
    ? post.title
    : "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
});

const getPostUrl = (post: BlogPost) =>
  `https://mercurionconsulting.com/blogs/${post.slug}`;

export function getPostMetadata(post: BlogPost): Metadata {
  const image = getShareImage(post);

  return {
    title: post.metaTitle,
    description: post.description,
    alternates: { canonical: getPostUrl(post) },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: getPostUrl(post),
      title: post.metaTitle,
      description: post.description,
      siteName: "Mercurion Consulting",
      publishedTime: post.publishedAt,
      ...(post.updatedAt ? { modifiedTime: post.updatedAt } : {}),
      authors: ["Umesh Chaurasiya"],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

export const linkClass =
  "font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors";

export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-[1.25] text-[#12201F] pt-6 [overflow-wrap:anywhere]">
      {children}
    </h2>
  );
}

/** Lets long codes such as SSS_USAGE_LIMIT_EXCEEDED wrap after an underscore. */
function breakAtUnderscores(text: string): ReactNode {
  return text.split(/(?<=_)/).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}

export function DataTable({
  label,
  headers,
  rows,
  fitOnPhone = false,
  cardsOnPhone = false,
}: {
  label: string;
  headers: string[];
  rows: string[][];
  /** Set for a short three-column table that should fit a phone screen. */
  fitOnPhone?: boolean;
  /** Set for a wide table with long text: phones get one card per row instead. */
  cardsOnPhone?: boolean;
}) {
  // Two columns fit on a phone. Wider tables scroll sideways unless fitOnPhone is set.
  const isTwoColumn = headers.length === 2 || fitOnPhone;
  const cellClass = isTwoColumn
    ? "p-3 sm:p-4 [overflow-wrap:anywhere]"
    : "p-4";

  const table = (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={`overflow-x-auto border border-[#D5E5E3] rounded-xl ${
        cardsOnPhone ? "hidden sm:block" : ""
      }`}
    >
      <table
        className={`w-full text-left text-[16px] ${
          isTwoColumn ? "table-fixed sm:table-auto" : "min-w-[560px]"
        }`}
      >
        <thead className="bg-[#EEF7F6]">
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className={`${cellClass} font-bold`}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-[#D5E5E3] align-top">
              <th scope="row" className={`${cellClass} font-medium`}>
                {breakAtUnderscores(row[0])}
              </th>
              {row.slice(1).map((cell, index) => (
                <td key={headers[index + 1]} className={cellClass}>
                  {breakAtUnderscores(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  if (!cardsOnPhone) return table;

  return (
    <>
      <div className="sm:hidden flex flex-col gap-4">
        {rows.map((row) => (
          <div
            key={row[0]}
            className="border border-[#D5E5E3] rounded-xl p-5 flex flex-col gap-2 text-[16px]"
          >
            <p className="font-bold">{breakAtUnderscores(row[0])}</p>
            {row.slice(1).map((cell, index) => (
              <p key={headers[index + 1]}>
                <strong>{headers[index + 1]}:</strong> {breakAtUnderscores(cell)}
              </p>
            ))}
          </div>
        ))}
      </div>
      {table}
    </>
  );
}

type DiagramSize = { width: number; height: number };

/** Diagram from /public/blog. Phones get the "-mobile" file so the text stays readable. */
export function Diagram({
  name,
  alt,
  caption,
  desktop,
  mobile,
}: {
  name: string;
  alt: string;
  caption: string;
  desktop: DiagramSize;
  mobile: DiagramSize;
}) {
  return (
    <figure className="flex flex-col gap-3">
      <picture>
        <source
          media="(max-width: 639px)"
          srcSet={`/blog/${name}-mobile.webp`}
          width={mobile.width}
          height={mobile.height}
        />
        <img
          src={`/blog/${name}.webp`}
          alt={alt}
          width={desktop.width}
          height={desktop.height}
          loading="lazy"
          decoding="async"
          className="w-full h-auto rounded-xl border border-[#D5E5E3]"
        />
      </picture>
      <figcaption className="text-[16px] text-[#33504E]">{caption}</figcaption>
    </figure>
  );
}

type ArticleLayoutProps = {
  post: BlogPost;
  faqs: Array<{ question: string; answer: string }>;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  /** Service page linked from the second CTA button. */
  service?: { href: string; label: string };
  children: ReactNode;
};

/** Shared page shell for blog posts: header, body, questions, CTA and JSON-LD. */
/** Box in the middle of a post that opens the enquiry popup. */
function MidArticleCta({ copy }: { copy: PopupCopy }) {
  return (
    <aside
      aria-label={copy.inlineTitle}
      className="not-prose my-2 rounded-xl border border-[#99F6E4] bg-[#EEF7F6] p-6 flex flex-col gap-3 items-start"
    >
      <p className="font-heading text-xl font-bold text-[#0F3D3E]">{copy.inlineTitle}</p>
      <p className="text-[#33504D]">{copy.inlineText}</p>
      <OpenPopupLink
        source="mid_article"
        className="bg-[#0F3D3E] text-white hover:bg-[#0F766E] font-bold px-6 min-h-11 inline-flex items-center justify-center rounded-lg transition-colors"
      >
        Ask our team
      </OpenPopupLink>
    </aside>
  );
}

/**
 * Put the mid-post box before the H2 that sits about halfway through the
 * post. Posts with fewer than three H2s keep only the CTA at the end.
 */
function withMidCta(children: ReactNode, copy: PopupCopy): ReactNode {
  const items = Children.toArray(children);
  const h2s = items.flatMap((child, index) =>
    isValidElement(child) && child.type === H2 ? [index] : [],
  );
  if (h2s.length < 3) return items;
  const at = h2s[Math.floor(h2s.length / 2)];
  return [
    ...items.slice(0, at),
    <MidArticleCta key="mid-article-cta" copy={copy} />,
    ...items.slice(at),
  ];
}

export function ArticleLayout({
  post,
  faqs,
  ctaTitle,
  ctaText,
  ctaButton,
  service = {
    href: "/services/suitecommerce-development",
    label: "SuiteCommerce development services",
  },
  children,
}: ArticleLayoutProps) {
  const copy = getPopupCopy(post);
  const articleSchema = getBlogPostingSchema({
    title: post.title,
    description: post.description,
    url: getPostUrl(post),
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    image: getShareImage(post).url,
  });

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFaqPageSchema(faqs)),
        }}
      />

      <Navigation />

      <main>
        <article>
          <header className="bg-[#0F3D3E] text-white">
            <div className="max-w-[800px] mx-auto px-6 py-14 md:py-[72px] flex flex-col gap-5">
              <Link
                href="/blogs"
                className="self-start min-h-11 inline-flex items-center font-bold text-[#99F6E4] hover:text-white transition-colors"
              >
                All articles
              </Link>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-bold leading-[1.15] tracking-tight text-white">
                {breakAtUnderscores(post.title)}
              </h1>
              <p className="text-[#E2F3F1] text-[16px] md:text-[17px] leading-relaxed">
                By Umesh Chaurasiya, founder and lead consultant, Mercurion Consulting ·{" "}
                <time dateTime={post.publishedAt}>
                  {formatPostDate(post.publishedAt)}
                </time>
                {post.updatedAt ? (
                  <>
                    {" "}· Updated{" "}
                    <time dateTime={post.updatedAt}>
                      {formatPostDate(post.updatedAt)}
                    </time>
                  </>
                ) : null}
              </p>
            </div>
          </header>

          <div className="max-w-[800px] mx-auto px-6 py-12 md:py-16 flex flex-col gap-5 text-[17px] md:text-lg text-[#12201F] leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2">
            {withMidCta(children, copy)}

            <H2>Questions</H2>
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-heading text-[19px] font-bold mb-1">
                  {faq.question}
                </h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </article>

        <section className="bg-[#0F3D3E] text-white py-14 md:py-16">
          <div className="max-w-[800px] mx-auto px-6 flex flex-col gap-6 items-start">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-white">
              {ctaTitle}
            </h2>
            <p className="text-[#E2F3F1] text-lg leading-relaxed">
              {ctaText}
            </p>
            <div className="flex flex-wrap gap-4">
              <OpenPopupLink
                source="bottom_cta"
                className="bg-[#2DD4BF] text-[#06201F] hover:bg-[#5EEAD4] font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
              >
                {ctaButton}
              </OpenPopupLink>
              <Link
                href={service.href}
                className="border border-[#99F6E4] text-white hover:bg-white/10 font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
              >
                {service.label}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BlogLeadPopup copy={copy} />
    </div>
  );
}
