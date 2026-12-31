import { Link } from 'react-router'
import ArticlePage from '../components/ArticlePage'
import { posts } from '../content/posts'

const groups: [string, [string, string][]][] = [
  [
    'Websites and pricing',
    [
      ['/', 'Home'],
      ['/#pricing', 'Plans and pricing'],
      ['/#work', 'Our work'],
      ['/how-it-works', 'How it works'],
      ['/faq', 'Questions and answers'],
      ['/get-started', 'Get started'],
    ],
  ],
  [
    'Areas we serve',
    [
      ['/web-design-canada', 'Web design across Canada'],
      ['/web-design-toronto', 'Web design in Toronto'],
    ],
  ],
  ['Website advice', [['/blog', 'All articles'], ...posts.map((p): [string, string] => [`/blog/${p.slug}`, p.title])]],
  [
    'Clients and policies',
    [
      ['/clients', 'Existing clients'],
      ['/terms', 'Website plan terms'],
      ['/privacy', 'Privacy policy'],
    ],
  ],
]

/** Page list for visitors. Search engines use /sitemap.xml, which the build writes from lib/seo.ts. */
export default function Sitemap() {
  return (
    <ArticlePage title="Sitemap" intro="Every page on our website, in one place.">
      <div className="grid gap-x-10 gap-y-12 border-t border-ink/15 pt-10 sm:grid-cols-2">
        {groups.map(([name, links]) => (
          <section key={name}>
            <h2 className="text-[22px] font-medium tracking-[-0.03em]">{name}</h2>
            <ul className="mt-4 space-y-3 text-[16.5px] leading-snug">
              {links.map(([href, text]) => (
                <li key={href}>
                  {href.includes('#') ? (
                    <a href={href} className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{text}</a>
                  ) : (
                    <Link to={href} className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{text}</Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </ArticlePage>
  )
}
