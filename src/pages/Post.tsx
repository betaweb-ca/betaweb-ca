import { Link, useParams } from 'react-router'
import ArticlePage from '../components/ArticlePage'
import { findPost, formatDate, posts } from '../content/posts'
import NotFound from './NotFound'

export default function Post() {
  const post = findPost(useParams().slug)
  if (!post) return <NotFound />
  const i = posts.indexOf(post)
  const more = [1, 2, 3].map((n) => posts[(i + n) % posts.length])

  return (
    <ArticlePage
      title={post.title}
      crumb={{ href: '/blog', label: 'All articles' }}
      intro={
        <p>
          By Betaweb · <time dateTime={post.updated}>{formatDate(post.updated)}</time>
        </p>
      }
      after={
        <nav aria-label="More articles" className="mt-20 border-t border-ink/15 pt-10">
          <h2 className="text-[22px] font-medium tracking-[-0.03em]">Read next</h2>
          <ul className="mt-5 grid gap-6 sm:grid-cols-3">
            {more.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="text-[17px] leading-snug underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      }
    >
      <article className="prose">{post.body}</article>
    </ArticlePage>
  )
}
