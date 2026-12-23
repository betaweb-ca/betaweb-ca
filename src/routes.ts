import { createBrowserRouter } from 'react-router'
import Clients from './pages/Clients'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Privacy from './pages/Privacy'
import Root from './pages/Root'
import Terms from './pages/Terms'

const basename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'

export const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: Root,
      children: [
        { index: true, Component: Home },
        // Client billing page. /pay is a shorter alias.
        { path: 'clients', Component: Clients },
        { path: 'pay', Component: Clients },
        { path: 'terms', Component: Terms },
        { path: 'privacy', Component: Privacy },
        { path: '*', Component: NotFound },
      ],
    },
  ],
  { basename },
)
