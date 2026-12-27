// Runs after `vite build`: writes every route to dist/ as static HTML, plus the
// Atom feeds. GitHub Pages then serves plain files and React hydrates them.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { posts, projects, type Article } from './content'
import { routes, type Route } from './routes'
import { SITE_NAME, SITE_URL } from './site'

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function write(path: string, body: string) {
  const file = join('dist', path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, body)
}

function head({ path, title, description, image, published, noindex }: Route) {
  const meta = (attr: string, key: string, value: string) => `<meta ${attr}="${key}" content="${escape(value)}" />`
  const tags = [`<title>${escape(title)}</title>`, meta('name', 'description', description)]
  if (noindex) return [...tags, meta('name', 'robots', 'noindex')].join('\n\t')
  return [
    ...tags,
    `<link rel="canonical" href="${SITE_URL}${path}" />`,
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:type', published ? 'article' : 'website'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', SITE_URL + path),
    meta('property', 'og:image', SITE_URL + (image ?? '/theme/images/profile.png')),
    ...(published ? [meta('property', 'article:published_time', published)] : []),
    meta('name', 'twitter:card', 'summary'),
  ].join('\n\t')
}

const template = readFileSync('dist/index.html', 'utf8')
for (const route of routes) {
  const { path, element } = route
  const app = renderToString(<StrictMode>{element}</StrictMode>)
  const html = template
    .replace(/<title>.*?<\/title>/, () => head(route))
    .replace('<!--app-->', () => app)
  write(path.endsWith('/') ? `${path}index.html` : path, html)
}

function feed(path: string, articles: Article[]) {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date))
  const entries = sorted.map((a) => {
    const category = posts.includes(a) ? 'posts' : 'project'
    const date = `${a.date}T00:00:00Z`
    return `<entry><title>${escape(a.title)}</title><link href="${SITE_URL}${a.url}" rel="alternate"/><published>${date}</published><updated>${date}</updated><author><name>${escape(a.author)}</name></author><id>tag:joegxu.com,${a.date}:${a.url}</id><summary>${escape(a.summary ?? a.subtitle ?? '')}</summary><content type="html">${escape(a.html)}</content><category term="${category}"/></entry>`
  })
  write(
    path,
    `<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom"><title>${escape(SITE_NAME)}</title><link href="${SITE_URL}/" rel="alternate"/><link href="${SITE_URL}${path}" rel="self"/><id>${SITE_URL}/</id><updated>${sorted[0].date}T00:00:00Z</updated>${entries.join('')}</feed>\n`,
  )
}

feed('/feeds/all.atom.xml', [...posts, ...projects])
feed('/feeds/posts.atom.xml', posts)
feed('/feeds/project.atom.xml', projects)

write(
  '/sitemap.xml',
  `<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes
    .filter((route) => route.sitemap)
    .map((route) => `<url><loc>${SITE_URL}${route.path}</loc></url>`)
    .join('')}</urlset>\n`,
)

console.log(`prerendered ${routes.length} pages`)
