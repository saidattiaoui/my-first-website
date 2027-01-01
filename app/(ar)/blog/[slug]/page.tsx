import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { POSTS } from "@/data/posts";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => POSTS.find((p) => p.slug === slug);

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = find((await params).slug);
  if (!post) return {};
  const url = `${SITE_CONFIG.siteUrl}/blog/${post.slug}`;
  return {
    title: `${post.title} | أدفي ميديا`,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: post.title, description: post.excerpt },
  };
}

export default async function PostPage({ params }: Props) {
  const post = find((await params).slug);
  if (!post) notFound();

  return (
    <main id="main" className="wrap" style={{ paddingTop: 130, paddingBottom: 80 }}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          inLanguage: "ar",
          author: { "@type": "Organization", name: SITE_CONFIG.brandName },
          mainEntityOfPage: `${SITE_CONFIG.siteUrl}/blog/${post.slug}`,
        }}
      />
      <article style={{ maxWidth: 700, lineHeight: 2 }}>
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>
        {post.sections.map(([heading, text]) => (
          <section key={heading} style={{ marginTop: 32 }}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        <p style={{ marginTop: 40 }}>
          <a className="btn btn-pri" href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
            ناقش مشروعك معنا
          </a>
        </p>
        <p><Link href="/blog">كل المقالات</Link></p>
      </article>
    </main>
  );
}
