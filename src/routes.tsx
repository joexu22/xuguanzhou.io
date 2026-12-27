import type { ReactNode } from 'react'
import { posts, projects, type Article } from './content'
import { Layout } from './Layout'
import { ArticlePage } from './pages/ArticlePage'
import { Blog } from './pages/Blog'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { Portfolio } from './pages/Portfolio'
import { Resume } from './pages/Resume'
import { NotFound, Thanks } from './pages/Simple'
import { ABOUT } from './site'

export interface Route {
  path: string
  title: string
  description: string
  /** Site-relative link preview image; defaults to the profile picture. */
  image?: string
  /** Set for blog posts. */
  published?: string
  /** Keep out of search results. */
  noindex?: boolean
  /** List in sitemap.xml. */
  sitemap?: boolean
  element: ReactNode
}

const notFound: Route = {
  path: '/404.html',
  title: 'Page not found | Joe Xu',
  description: 'This page does not exist.',
  noindex: true,
  element: <Layout><NotFound /></Layout>,
}

function describe(article: Article) {
  if (article.summary) return article.summary
  const body = article.html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
  const text = [article.subtitle?.replace(/([^.!?])$/, '$1.'), body].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim()
  return text.length <= 155 ? text : `${text.slice(0, 154).replace(/\s+\S*$/, '')}…`
}

function articleRoute(article: Article, isPost: boolean): Route {
  return {
    path: article.url,
    title: `${article.title} | Joe Xu`,
    description: describe(article),
    image: article.socialImage && `/theme/images/project/${article.socialImage}`,
    published: isPost ? article.date : undefined,
    sitemap: isPost,
    element: <Layout><ArticlePage article={article} /></Layout>,
  }
}

// A path ending in "/" is written as <path>/index.html; anything else as is.
export const routes: Route[] = [
  { path: '/', title: 'Joe Xu (徐冠舟) | Software Engineer in Atlanta', description: ABOUT, sitemap: true, element: <Layout nav={false}><Home /></Layout> },
  { path: '/resume/', title: 'Resume | Joe Xu (Guanzhou Xu), Software Engineer', description: 'Resume of Guanzhou "Joe" Xu, a software engineer in Atlanta, GA: applied AI, MCP servers, cloud data pipelines, and embedded software.', sitemap: true, element: <Layout><Resume /></Layout> },
  { path: '/portfolio/', title: 'Portfolio | Joe Xu', description: 'Software projects by Joe Xu, including a macOS computer-use MCP server, a hand-tracking browser game, machine learning, and Android apps.', sitemap: true, element: <Layout><Portfolio /></Layout> },
  { path: '/blog/', title: 'Blog | Joe Xu', description: 'Topics, rambles, and abstract nonsense: Joe Xu on AI, the future of labor, and life goals.', sitemap: true, element: <Layout><Blog /></Layout> },
  { path: '/contact/', title: 'Contact | Joe Xu', description: 'Send Joe Xu a message.', sitemap: true, element: <Layout><Contact /></Layout> },
  { path: '/thanks/', title: 'Thanks! | Joe Xu', description: 'Your message was sent.', noindex: true, element: <Layout><Thanks /></Layout> },
  ...posts.map((post) => articleRoute(post, true)),
  ...projects.map((project) => articleRoute(project, false)),
  notFound,
]

/** Accepts the forms GitHub Pages serves: /blog, /blog/, /post.html and /post. */
export function matchRoute(pathname: string): Route {
  const candidates = [pathname, `${pathname}/`, `${pathname}.html`, pathname.replace(/index\.html$/, '')]
  return routes.find((route) => candidates.includes(route.path)) ?? notFound
}
