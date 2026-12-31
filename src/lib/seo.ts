import { faqs } from '../content/faqs'
import { posts } from '../content/posts'
import { FROM_PRICE, PLAN_LIST } from './plans'
import { EMAIL, WHATSAPP_NUMBER } from './site'

export const SITE_URL = 'https://betaweb.ca'
const ORG_ID = `${SITE_URL}/#organization`
const IMAGE = `${SITE_URL}/og.png`

export type PageMeta = {
  path: string
  title: string
  description: string
  noindex?: boolean
  /** Keep the link preview on a noindex page, because we send its link to people. */
  preview?: boolean
  article?: { published: string; updated: string }
  jsonLd?: object[]
}

const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Betaweb',
  legalName: 'BetaWeb Technologies Inc.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon.png`,
  image: IMAGE,
  description: 'Betaweb designs, builds, hosts and maintains websites for small businesses in Canada.',
  email: EMAIL,
  telephone: `+${WHATSAPP_NUMBER}`,
  areaServed: { '@type': 'Country', name: 'Canada' },
}

const service = {
  '@type': 'Service',
  name: 'Small business website design',
  serviceType: 'Web design, hosting and maintenance',
  provider: { '@id': ORG_ID },
  areaServed: { '@type': 'Country', name: 'Canada' },
  offers: PLAN_LIST.map((p) => ({
    '@type': 'Offer',
    name: `${p.name} website plan`,
    description: p.summary,
    url: `${SITE_URL}/#pricing`,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: p.monthly,
      priceCurrency: 'CAD',
      unitCode: 'MON',
      valueAddedTaxIncluded: false,
    },
  })),
}

const breadcrumbs = (...items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })),
})

/** Every page that exists. The build renders each one, and the sitemap lists those without noindex. */
export const pages: PageMeta[] = [
  {
    path: '/',
    title: `Betaweb | Small business web design in Canada, from $${FROM_PRICE}/month`,
    description: `Betaweb designs, builds and hosts websites for small businesses across Canada. From $${FROM_PRICE} a month with domain, hosting and minor changes. No minimum term.`,
    jsonLd: [
      { '@type': 'WebSite', name: 'Betaweb', url: `${SITE_URL}/`, publisher: { '@id': ORG_ID } },
      service,
    ],
  },
  {
    path: '/get-started',
    title: 'Get your small business website started today | Betaweb',
    description: `Tell us about your business and we’ll call you today to start your website. From $${FROM_PRICE} a month, all in. No payment needed to talk to us.`,
  },
  {
    path: '/how-it-works',
    title: 'How it works: from first call to live website | Betaweb',
    description: 'See each step of building your small business website, from the first call to launch in 2–3 weeks, and what we check before it goes live.',
    jsonLd: [breadcrumbs(['Home', '/'], ['How it works', '/how-it-works'])],
  },
  {
    path: '/faq',
    title: 'Website plan questions: price, cancelling, ownership | Betaweb',
    description: 'Straight answers about our website plans for Canadian small businesses: what they cost, what’s included, how to cancel and what you keep.',
    jsonLd: [
      breadcrumbs(['Home', '/'], ['Questions', '/faq']),
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  },
  {
    path: '/web-design-canada',
    title: 'Web design for small businesses across Canada | Betaweb',
    description: `Betaweb builds websites for small businesses in every province, from Toronto and Ottawa to Calgary, Vancouver and Halifax. From $${FROM_PRICE} a month.`,
    jsonLd: [service, breadcrumbs(['Home', '/'], ['Areas we serve', '/web-design-canada'])],
  },
  {
    path: '/web-design-toronto',
    title: `Toronto web design for small businesses, from $${FROM_PRICE}/month | Betaweb`,
    description: `Custom websites for Toronto and GTA small businesses. See our Toronto work, what’s included and what it costs. From $${FROM_PRICE} a month, no minimum term.`,
    jsonLd: [
      { ...service, areaServed: { '@type': 'City', name: 'Toronto' } },
      breadcrumbs(['Home', '/'], ['Areas we serve', '/web-design-canada'], ['Toronto', '/web-design-toronto']),
    ],
  },
  {
    path: '/blog',
    title: 'Website advice for small businesses in Canada | Betaweb',
    description: 'Straight answers for Canadian business owners on website costs, monthly plans, ownership, local Google rankings and AI search.',
    jsonLd: [breadcrumbs(['Home', '/'], ['Blog', '/blog'])],
  },
  ...posts.map((p): PageMeta => ({
    path: `/blog/${p.slug}`,
    title: `${p.title} | Betaweb`,
    description: p.description,
    article: { published: p.published, updated: p.updated },
    jsonLd: [
      {
        '@type': 'BlogPosting',
        headline: p.title,
        description: p.description,
        image: IMAGE,
        datePublished: p.published,
        dateModified: p.updated,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
      },
      breadcrumbs(['Home', '/'], ['Blog', '/blog'], [p.title, `/blog/${p.slug}`]),
    ],
  })),
  { path: '/terms', title: 'Website Plan Terms | Betaweb', description: 'The terms for Betaweb’s month-to-month website plans: price, cancelling, ownership and support.' },
  { path: '/privacy', title: 'Privacy Policy | Betaweb', description: 'What personal information Betaweb collects, why we use it, and the choices you have.' },
  { path: '/sitemap', title: 'Sitemap | Betaweb', description: 'Every page on the Betaweb website: plans and pricing, areas we serve, website advice and policies.' },
  {
    path: '/join',
    title: 'Choose your website plan | Betaweb',
    description: 'Pick a plan, pay your first month and we’ll start on your website. No setup fee, no contract.',
    noindex: true,
    preview: true,
  },
  ...PLAN_LIST.map((p): PageMeta => ({
    path: `/join/${p.id}`,
    title: `Start your ${p.name} website | Betaweb`,
    description: `$${p.monthly} CAD a month plus tax, for a website of up to ${p.pages} pages. No setup fee, no contract.`,
    noindex: true,
    preview: true,
  })),
  { path: '/clients', title: 'Existing Clients | Betaweb', description: 'Manage your Betaweb plan, update your card or ask for help.', noindex: true },
]

const notFound: PageMeta = { path: '/404', title: 'Page not found | Betaweb', description: 'This page doesn’t exist.', noindex: true }

export function metaFor(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, '') || '/'
  return pages.find((p) => p.path === (path === '/pay' ? '/clients' : path)) ?? notFound
}

export type HeadTag = { tag: 'title' | 'meta' | 'link' | 'script'; attrs: Record<string, string>; text?: string }

/** Head tags for a page. Used by the build (as HTML) and in the browser when moving between pages. */
export function headTags(m: PageMeta): HeadTag[] {
  const url = SITE_URL + m.path
  const meta = (key: 'name' | 'property', name: string, content: string): HeadTag => ({ tag: 'meta', attrs: { [key]: name, content } })
  const tags: HeadTag[] = [{ tag: 'title', attrs: {}, text: m.title }, meta('name', 'description', m.description)]
  if (m.noindex) tags.push(meta('name', 'robots', 'noindex'))
  if (m.noindex && !m.preview) return tags
  tags.push(
    { tag: 'link', attrs: { rel: 'canonical', href: url } },
    meta('property', 'og:type', m.article ? 'article' : 'website'),
    meta('property', 'og:site_name', 'Betaweb'),
    meta('property', 'og:locale', 'en_CA'),
    meta('property', 'og:url', url),
    meta('property', 'og:title', m.title),
    meta('property', 'og:description', m.description),
    meta('property', 'og:image', IMAGE),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', 'Betaweb: small business websites in Canada'),
    meta('name', 'twitter:card', 'summary_large_image'),
  )
  if (m.article) {
    tags.push(
      meta('property', 'article:published_time', m.article.published),
      meta('property', 'article:modified_time', m.article.updated),
    )
  }
  tags.push({
    tag: 'script',
    attrs: { type: 'application/ld+json' },
    text: JSON.stringify({ '@context': 'https://schema.org', '@graph': [organization, ...(m.jsonLd ?? [])] }).replace(/</g, '\\u003c'),
  })
  return tags
}

/** Replaces the page's tags in the browser. */
export function applyHead(pathname: string) {
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
  for (const { tag, attrs, text } of headTags(metaFor(pathname))) {
    const el = document.createElement(tag)
    el.setAttribute('data-seo', '')
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
    if (text) el.textContent = text
    document.head.append(el)
  }
}
