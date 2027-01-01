import type { SiteStrings } from "@/data/i18n";
import { POSTS } from "@/data/posts";
import { ArrowIcon } from "@/components/icons/Icons";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Matches template-parts/home/blog.php: hidden from public visitors
 * when there are no published posts.
 */
export function BlogSection({ s }: { s: SiteStrings }) {
  if (POSTS.length === 0 || s.langSwitch !== "English") return null;

  return (
    <section className="sec" id="blog">
      <div className="wrap">
        <Reveal className="sh">
          <span className="tag">{s.blogBadge}</span>
          <h2>{s.blogTitle}</h2>
          <p>{s.blogDesc}</p>
        </Reveal>
        <div className="posts">
          {POSTS.slice(0, 3).map((post) => (
            <Reveal as="article" className="post card" key={post.slug}>
              <a href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true">
                {post.image ? (
                  <img
                    src={post.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="post-ph" />
                )}
              </a>
              <div className="post-b">
                <time dateTime={post.date}>{post.date}</time>
                <h3>
                  <a href={`/blog/${post.slug}`}>{post.title}</a>
                </h3>
                <p>{post.excerpt}</p>
                <a
                  className="btn btn-ghost btn-sm"
                  href={`/blog/${post.slug}`}
                  style={{ alignSelf: "flex-start" }}
                >
                  {s.readMore} <ArrowIcon />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
