import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";
import s from "./travel.module.css";

const url = `${SITE_CONFIG.siteUrl}/travel-marketing`;
const title = "تسويق وكالات الأسفار والحج والعمرة في المغرب | أدفي ميديا";
const description =
  "تصميم منشورات الحج والعمرة والرحلات وإعلانات ممولة لوكالات الأسفار والسياحة، مع استقبال الحجوزات على واتساب.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    title,
    description,
    locale: "ar_AR",
    images: [`${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImage}`],
  },
};

const posts = [
  { tone: s.umrah, name: "العمرة", head: "عمرة رمضان", line: "رحلة مريحة بقرب الحرم", info: "التاريخ · الفندق · السعر" },
  { tone: s.hajj, name: "الحج", head: "حج مبرور", line: "مرافقة من المغرب حتى العودة", info: "التسجيل · البرنامج · الوثائق" },
  { tone: s.trip, name: "السياحة", head: "إسطنبول 7 أيام", line: "طيران وفندق وجولات", info: "التاريخ · المقاعد · السعر" },
];

const services = [
  ["منشورات وقصص", "تصاميم لعروض الحج والعمرة والرحلات بألوان وكالتكم."],
  ["إعلانات ممولة", "على فيسبوك وإنستغرام وتيك توك، تستهدف المهتمين في مدينتكم."],
  ["حجوزات على واتساب", "رسالة من الإعلان مباشرة إلى فريقكم، مع ردود أولى آلية."],
  ["صفحة لكل عرض", "البرنامج والسعر وزر الحجز في صفحة واحدة سهلة."],
];

const faq = [
  ["متى نبدأ حملة العمرة أو الحج؟", "قبل فتح التسجيل بأسابيع، حتى يعرف الزبون وكالتكم قبل أن يقرر."],
  ["كم ميزانية الإعلان؟", "تحددونها أنتم. نقترح مبلغاً للتجربة ثم نزيد على ما ينجح."],
  ["هل تضمنون عدد الحجوزات؟", "لا نعد بعدد ثابت. نعرض عليكم النتائج بوضوح ونحسّن الحملة باستمرار."],
];

export default function TravelMarketingPage() {
  const wa = `${getWhatsAppUrl()}?text=${encodeURIComponent("السلام عليكم، لدينا وكالة أسفار ونريد التسويق لعروضنا")}`;
  const cta = (
    <a className="btn btn-pri" href={wa} target="_blank" rel="noopener noreferrer">
      اطلب عرضاً لوكالتك
    </a>
  );

  return (
    <main id="main" className={s.page}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Service", name: title, description, url, areaServed: "Morocco", provider: { "@id": `${SITE_CONFIG.siteUrl}/#agency` } },
            { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
          ],
        }}
      />

      <section className="wrap">
        <h1>تسويق وكالات الأسفار: عمرة وحج ورحلات</h1>
        <p className={s.lead}>نصمّم منشوراتكم ونطلق إعلاناتكم، لتصلكم طلبات الحجز على واتساب.</p>
        {cta}
        <div className={s.posts}>
          {posts.map((p) => (
            <figure key={p.name}>
              <div className={`${s.post} ${p.tone}`}>
                <strong>{p.head}</strong>
                <span>{p.line}</span>
                <small>{p.info}</small>
              </div>
              <figcaption>نموذج منشور {p.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap">
        <h2>ماذا نقدم لوكالتكم؟</h2>
        <dl className={s.list}>
          {services.map(([t, d]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap">
        <h2>أسئلة شائعة</h2>
        {faq.map(([q, a]) => (
          <details key={q} className={s.faq}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <div className={s.end}>{cta}</div>
      </section>
    </main>
  );
}
