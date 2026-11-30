import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { blogPosts } from "@/data/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Writing",
  description: "Practical account recovery and security notes by Riyad Sarkar.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main className="portfolio portfolio-page">
      <div className="portfolio-wrap">
        <header className="portfolio-page-intro">
          <p className="portfolio-kicker">Field notes / Writing</p>
          <h1>Ideas for a safer digital life.</h1>
          <p className="portfolio-copy">
            Practical notes on account security, recovery and digital identity. These editorial
            drafts remain subject to owner review before publication.
          </p>
        </header>
        <div className="portfolio-writing-grid">
          {blogPosts.map((post) => (
            <article className="portfolio-writing-card" key={post.slug}>
              <small><BookOpen size={13} className="mr-1 inline" aria-hidden="true" /> {post.category}</small>
              <h2 className="mt-3 text-lg font-semibold"><Link href={"/blog/" + post.slug}>{post.title}</Link></h2>
              <p>{post.excerpt}</p>
              <div className="mt-auto pt-4 text-xs text-[var(--pf-muted)]">
                <time dateTime={post.date}>{post.date}</time>
              </div>
              <Link href={"/blog/" + post.slug} className="portfolio-text-link">
                Read note <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
