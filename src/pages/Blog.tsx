import { posts } from '../content'
import { formatDate } from '../site'

export function Blog() {
  return (
    <>
      <header className="blog-header">
        <h1 className="blog-title">Topics, Rambles, and Abstract Nonsense</h1>
        <h2 className="blog-subtitle">Inner Workings of a Random Old Joe</h2>
      </header>
      <div style={{ marginBottom: 20 }}>
        {posts.map((post) => (
          <a
            className="blog-post"
            href={post.url}
            key={post.url}
            style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
          >
            <div className={post.portrait ? 'blog-thumb blog-thumb--portrait' : 'blog-thumb'}>
              <img width="200" src={`/theme/images/project/${post.image}`} alt={post.imageAlt ?? ''} />
            </div>
            <div className="blog-content">
              <div className="blog-article">
                <h3>{post.title}</h3>
              </div>
              <div className="blog-meta">
                {formatDate(post.date)} | {post.tag}
              </div>
              <div className="project_excerpt">
                <b>{post.subtitle}</b>
              </div>
            </div>
          </a>
        ))}
      </div>
    </>
  )
}
