export interface Article {
  url: string
  title: string
  subtitle?: string
  author: string
  date: string
  tag: string
  summary?: string
  linkUrl?: string
  image?: string
  imageAlt?: string
  /** PNG or JPG for link previews (LinkedIn does not accept WebP). */
  socialImage?: string
  portrait?: string
  portraitAlt?: string
  html: string
}

type Modules = Record<string, { meta: Record<string, string>; html: string }>

// Same slugs Pelican made from titles, so published URLs keep working.
function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[-\s]+/g, '-')
}

function load(modules: Modules): Article[] {
  return Object.entries(modules)
    .map(([file, { meta, html }]) => {
      for (const key of ['title', 'author', 'date', 'tag']) {
        if (!meta[key]) throw new Error(`${file}: missing "${key}" in front matter`)
      }
      return {
        url: `/${meta.slug ?? slugify(meta.title)}.html`,
        title: meta.title,
        subtitle: meta.subtitle,
        author: meta.author,
        date: meta.date,
        tag: meta.tag,
        summary: meta.summary,
        linkUrl: meta.linkurl,
        image: meta.image,
        imageAlt: meta.imagealt,
        socialImage: meta.socialimage ?? meta.image,
        portrait: meta.portrait,
        portraitAlt: meta.portraitalt,
        html,
      }
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}

export const posts = load(import.meta.glob('../content/posts/*.md', { eager: true, import: 'default' }) as Modules)
export const projects = load(import.meta.glob('../content/project/*.md', { eager: true, import: 'default' }) as Modules)
