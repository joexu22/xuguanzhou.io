import type { Article } from '../content'

export function ArticlePage({ article }: { article: Article }) {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-xs-12 col-sm-12 col-md-offset-1 col-md-10 col-lg-offset-2 col-lg-8">
          <div className="page">
            <header className="blog-header">
              <h1 className="blog-title">{article.title}</h1>
              {article.subtitle && <h2 className="blog-subtitle">{article.subtitle}</h2>}
            </header>
            <article className="blog-content">
              {article.portrait && (
                <img
                  className="img-responsive center-block blog-portrait"
                  width="360"
                  height="540"
                  src={`/theme/images/project/${article.portrait}`}
                  alt={article.portraitAlt ?? ''}
                />
              )}
              {/* Our own Markdown from content/, rendered at build time. */}
              <div dangerouslySetInnerHTML={{ __html: article.html }} />
            </article>
          </div>
        </div>
      </div>
    </div>
  )
}
