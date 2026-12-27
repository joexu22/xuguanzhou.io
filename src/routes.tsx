import type { ReactNode } from 'react'
import { posts, projects } from './content'
import { Layout } from './Layout'
import { ArticlePage } from './pages/ArticlePage'
import { Blog } from './pages/Blog'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { Portfolio } from './pages/Portfolio'
import { Resume } from './pages/Resume'
import { NotFound, Thanks } from './pages/Simple'
import { SITE_NAME } from './site'

export interface Route {
  path: string
  title: string
  element: ReactNode
}

const notFound: Route = {
  path: '/404.html',
  title: `${SITE_NAME} - 404`,
  element: <Layout><NotFound /></Layout>,
}

// A path ending in "/" is written as <path>/index.html; anything else as is.
export const routes: Route[] = [
  { path: '/', title: SITE_NAME, element: <Layout nav={false}><Home /></Layout> },
  { path: '/resume/', title: SITE_NAME, element: <Layout><Resume /></Layout> },
  { path: '/portfolio/', title: SITE_NAME, element: <Layout><Portfolio /></Layout> },
  { path: '/blog/', title: `${SITE_NAME} - Blog Posts`, element: <Layout><Blog /></Layout> },
  { path: '/contact/', title: SITE_NAME, element: <Layout><Contact /></Layout> },
  { path: '/thanks/', title: `${SITE_NAME} - Thanks!`, element: <Layout><Thanks /></Layout> },
  ...[...posts, ...projects].map((article) => ({
    path: article.url,
    title: `${SITE_NAME} - Blog Posts`,
    element: <Layout><ArticlePage article={article} /></Layout>,
  })),
  notFound,
]

/** Accepts the forms GitHub Pages serves: /blog, /blog/, /post.html and /post. */
export function matchRoute(pathname: string): Route {
  const candidates = [pathname, `${pathname}/`, `${pathname}.html`, pathname.replace(/index\.html$/, '')]
  return routes.find((route) => candidates.includes(route.path)) ?? notFound
}
