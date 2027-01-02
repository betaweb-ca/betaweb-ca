import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouterProvider, createStaticHandler, createStaticRouter } from 'react-router'
import { faqs } from './content/faqs'
import { posts } from './content/posts'
import { PLAN_LIST, SETUP_FEE } from './lib/plans'
import { SITE_URL, headTags, metaFor, pages } from './lib/seo'
import { EMAIL, WHATSAPP_DISPLAY } from './lib/site'
import { routes } from './routes'

// Runs at build time only, through scripts/prerender.mjs.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const paths = [...pages.map((p) => p.path), '/pay', '/404']

export async function render(path: string): Promise<{ head: string; body: string }> {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(SITE_URL + path))
  if (context instanceof Response) throw new Error(`${path} returned a redirect`)
  const body = renderToString(
    <StrictMode>
      <StaticRouterProvider router={createStaticRouter(handler.dataRoutes, context)} context={context} hydrate={false} />
    </StrictMode>,
  )
  const head = headTags(metaFor(path))
    .map(({ tag, attrs, text }) => {
      const a = Object.entries(attrs).map(([k, v]) => ` ${k}="${esc(v)}"`).join('')
      const open = `<${tag} data-seo${a}>`
      if (text === undefined) return open
      return `${open}${tag === 'script' ? text : esc(text)}</${tag}>`
    })
    .join('\n    ')
  return { head, body }
}

export function sitemap(): string {
  const urls = pages
    .filter((p) => !p.noindex)
    .map((p) => `  <url><loc>${SITE_URL}${p.path}</loc>${p.article ? `<lastmod>${p.article.updated}</lastmod>` : ''}</url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

/** Plain summary for AI tools (llmstxt.org format). */
export function llmsTxt(): string {
  const plans = PLAN_LIST.map(
    (p) =>
      `### ${p.name}: $${p.monthly} CAD a month plus tax\n\n${p.summary}\n\n${p.id === 'premium' ? '- Everything in Basic\n' : ''}${p.features.map((f) => `- ${f}`).join('\n')}`,
  ).join('\n\n')
  return `# Betaweb

> Betaweb (BetaWeb Technologies Inc.) designs, builds, hosts and maintains websites for small businesses across Canada. Plans are month to month. The $${SETUP_FEE} setup fee is waived (see the Website Plan Terms). Based in Ontario.

- Website: ${SITE_URL}
- Get started: ${SITE_URL}/get-started (fill in the form and we call the same business day)
- Email: ${EMAIL}
- Phone and WhatsApp: ${WHATSAPP_DISPLAY}
- Also builds: online stores, web apps and custom software, quoted per project
- Recent work: Alphanix (alphanix.ca), a Shopify store for a Toronto apparel brand; RavGun CPA, a website for a Canadian accounting firm

## Plans

${plans}

## Questions and answers

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Articles

${posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join('\n')}

## Other pages

- [How it works](${SITE_URL}/how-it-works)
- [Questions and answers](${SITE_URL}/faq)
- [Areas we serve](${SITE_URL}/web-design-canada)
- [Toronto web design](${SITE_URL}/web-design-toronto)
- [Website Plan Terms](${SITE_URL}/terms)
- [Privacy Policy](${SITE_URL}/privacy)
`
}
