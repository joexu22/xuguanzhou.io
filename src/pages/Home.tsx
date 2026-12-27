import { PERSONAL_STATEMENT, TAGLINE } from '../site'

const menu = [
  { href: '/resume', title: 'Resume', icon: 'fa-list-alt' },
  { href: '/portfolio', title: 'Portfolio', icon: 'fa-briefcase' },
  { href: '/blog', title: 'Blog', icon: 'fa-align-justify' },
  { href: '/contact', title: 'Contact', icon: 'fa-envelope' },
]

export function Home() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-xs-12 col-sm-12 col-md-offset-1 col-md-10 col-lg-offset-2 col-lg-8">
          <div className="page">
            <article className="page-content">
              <div className="row text-center" style={{ marginTop: -30 }}>
                <a href="/resume" title="Resume">
                  <img className="profile-img" src="/theme/images/profile.png" alt="Joe Xu" />
                </a>
              </div>
              <div className="row text-center">
                <div className="col-md-6 col-md-offset-3 col-sm-6 col-sm-offset-3 col-xs-12">
                  {menu.map(({ href, title, icon }) => (
                    <div className="col-xs-3 home-menu" key={href}>
                      <div>
                        <a href={href} title={title}>
                          <i className={`fa ${icon}`} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="row text-justify" style={{ marginTop: 20 }}>
                <div className="col-md-8 col-md-offset-2 col-sm-6 col-sm-offset-3 col-xs-12">
                  <span className="about-me">{PERSONAL_STATEMENT}</span>
                  <br />
                  <br />
                  <span className="about-me">
                    <small>
                      <small>{TAGLINE}</small>
                    </small>
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  )
}
