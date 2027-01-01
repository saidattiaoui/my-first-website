import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/data/posts";
import { SITE_CONFIG } from "@/data/site";
import s from "./blog.module.css";

export const metadata: Metadata = {
  title: "مدونة الذكاء الاصطناعي للمشاريع المغربية | أدفي ميديا",
  description: "مقالات عملية عن استعمال الذكاء الاصطناعي في وكالات الأسفار والمتاجر والعيادات بالمغرب.",
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/blog` },
};

export default function BlogPage() {
  return (
    <main id="main" className={s.page}>
      <h1>الذكاء الاصطناعي لمشروعك</h1>
      <p className={s.lead}>أدلة عملية لوكالات الأسفار والمتاجر والعيادات في المغرب.</p>
      <div className={s.grid}>
        {POSTS.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className={s.card}>
            <img src={p.image} alt="" width={800} height={450} />
            <div>
              <h2>{p.title}</h2>
              <p>{p.excerpt}</p>
              <span>اقرأ المقال</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
