import type { RouteObject } from 'react-router'
import { Canada, Toronto } from './pages/Areas'
import Blog from './pages/Blog'
import Clients from './pages/Clients'
import GetStarted from './pages/GetStarted'
import HowItWorks from './pages/HowItWorks'
import Home from './pages/Home'
import Join from './pages/Join'
import NotFound from './pages/NotFound'
import Post from './pages/Post'
import Privacy from './pages/Privacy'
import Questions from './pages/Questions'
import Root from './pages/Root'
import Sitemap from './pages/Sitemap'
import Terms from './pages/Terms'

// A new page also needs an entry in lib/seo.ts, which the build uses to render it.
export const routes: RouteObject[] = [
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'get-started', Component: GetStarted },
      { path: 'how-it-works', Component: HowItWorks },
      { path: 'faq', Component: Questions },
      // Sign-up links to send to customers. No form, straight to payment.
      { path: 'join', Component: Join },
      { path: 'join/:plan', Component: Join },
      { path: 'web-design-canada', Component: Canada },
      { path: 'web-design-toronto', Component: Toronto },
      { path: 'blog', Component: Blog },
      { path: 'blog/:slug', Component: Post },
      // Client billing page. /pay is a shorter alias.
      { path: 'clients', Component: Clients },
      { path: 'pay', Component: Clients },
      { path: 'terms', Component: Terms },
      { path: 'privacy', Component: Privacy },
      { path: 'sitemap', Component: Sitemap },
      { path: '*', Component: NotFound },
    ],
  },
]
