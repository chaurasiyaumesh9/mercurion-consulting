import Link from "next/link";
import { blogPosts } from "@/app/lib/blogPosts";

export function LatestPosts() {
  return (
    <section className="bg-[#F5F8F8] py-16 md:py-20">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
        <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
          From the blog
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {blogPosts.slice(0, 6).map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col gap-3"
            >
              <h3 className="font-heading text-[21px] font-bold text-[#12201F]">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="hover:text-[#0F766E] transition-colors"
                >
                  {post.title}
                </Link>
              </h3>
              <p className="text-[#12201F] text-[16px] leading-relaxed">
                {post.description}
              </p>
            </article>
          ))}
        </div>
        <Link
          href="/blogs"
          className="self-start min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
        >
          View all articles
        </Link>
      </div>
    </section>
  );
}
