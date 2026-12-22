import { createBrowserRouter } from 'react-router'
import Clients from './pages/Clients'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Root from './pages/Root'

const basename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'

export const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: Root,
      children: [
        { index: true, Component: Home },
        // Shareable client payment page. /pay is a shorter alias for sending links.
        { path: 'clients', Component: Clients },
        { path: 'pay', Component: Clients },
        { path: '*', Component: NotFound },
      ],
    },
  ],
  { basename },
)
