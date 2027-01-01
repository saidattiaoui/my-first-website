import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/data/posts";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "مدونة الذكاء الاصطناعي للمشاريع المغربية | أدفي ميديا",
  description: "مقالات عملية عن استعمال الذكاء الاصطناعي في وكالات الأسفار والمتاجر والعيادات بالمغرب.",
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/blog` },
};

export default function BlogPage() {
  return (
    <main id="main" className="wrap" style={{ paddingTop: 130, paddingBottom: 80 }}>
      <h1>الذكاء الاصطناعي لمشروعك</h1>
      {POSTS.map((p) => (
        <article key={p.slug} style={{ marginTop: 40, maxWidth: 700 }}>
          <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
          <p>{p.excerpt}</p>
        </article>
      ))}
    </main>
  );
}
