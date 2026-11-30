import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/content";
import { writingSources } from "@/data/writing-sources";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  return post
    ? {
        ...buildMetadata({ title: post.title, description: post.excerpt, path: "/blog/" + slug, type: "article" }),
        robots: { index: false, follow: true },
      }
    : {};
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) notFound();

  return (
    <main className="portfolio portfolio-page">
      <article className="portfolio-wrap portfolio-article">
        <Link href="/blog" className="portfolio-back-link"><ArrowLeft size={15} aria-hidden="true" /> All writing</Link>
        <header className="portfolio-article-header">
          <p className="portfolio-kicker">{post.category} / Technical note</p>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="portfolio-detail-meta">
            Editorial draft · owner approval pending · Original repository date: <time dateTime={post.date}>{post.date}</time>
          </div>
        </header>

        <div className="portfolio-article-content">
          {post.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>

        <section className="portfolio-article-references">
          <h2>Official reference destinations</h2>
          <ul>
            {(writingSources[slug] ?? []).map((source) => (
              <li key={source.url}>
                <a className="portfolio-link" href={source.url} target="_blank" rel="noreferrer">
                  {source.label} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p>
            Platform procedures and availability can change. Follow current official instructions.
            Do not share passwords, authentication codes or recovery codes.
          </p>
        </section>
        <Link href="/consultation" className="portfolio-button portfolio-primary mt-7">
          Request a consultation <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </article>
    </main>
  );
}
