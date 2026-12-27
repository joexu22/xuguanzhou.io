import { projects } from '../content'

export function Portfolio() {
  return (
    <main className="container">
      <header className="blog-header">
        <h1 className="blog-title">Portfolio</h1>
      </header>
      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-item" key={project.url}>
            <div className="project-title">
              <strong>{project.title}</strong>
            </div>
            <div className="project-tag">
              <small>{project.tag}</small>
            </div>
            <div className="project-descr">
              <p>{project.summary}</p>
            </div>
            <div className="project-link">
              <a href={project.linkUrl} className="btn btn-primary btn-large btn-block">
                View Project Page
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
