import { Link } from 'react-router'
import ArticlePage from '../components/ArticlePage'
import { formatDate, posts } from '../content/posts'

export default function Blog() {
  return (
    <ArticlePage title="Website advice for small businesses" intro="Straight answers on cost, ownership, Google and AI search, written for business owners in Canada.">
      <ul className="border-t border-ink/15">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-ink/15">
            <Link to={`/blog/${p.slug}`} className="group grid gap-3 py-8 lg:grid-cols-12 lg:gap-10">
              <h2 className="text-[clamp(1.35rem,2vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.03em] decoration-1 underline-offset-4 group-hover:underline lg:col-span-6">
                {p.title}
              </h2>
              <div className="lg:col-span-6">
                <p className="max-w-[58ch] text-[16px] leading-relaxed text-ink/65">{p.description}</p>
                <time dateTime={p.published} className="mt-3 block text-[14px] text-ink/60">
                  {formatDate(p.published)}
                </time>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </ArticlePage>
  )
}
