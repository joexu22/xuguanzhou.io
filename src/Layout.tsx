import { useState, type ReactNode } from 'react'
import { BUILD_DATE, SITE_NAME } from './site'

const links = [
  { href: '/', icon: 'fa-home', label: 'Home' },
  { href: '/resume', icon: 'fa-list-alt', label: 'Resume' },
  { href: '/portfolio', icon: 'fa-briefcase', label: 'Portfolio' },
  { href: '/blog', icon: 'fa-align-justify', label: 'Blog' },
  { href: '/contact', icon: 'fa-paper-plane', label: 'Contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="navbar navbar-default navbar-fixed-top">
      <div className="container-fluid">
        <div className="navbar-header">
          <button
            type="button"
            className={open ? 'navbar-toggle' : 'navbar-toggle collapsed'}
            aria-expanded={open}
            aria-controls="navbar"
            onClick={() => setOpen(!open)}
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="icon-bar" />
            <span className="icon-bar" />
            <span className="icon-bar" />
          </button>
          <a className="navbar-brand" href="/">
            <span className="title-holder">{SITE_NAME}</span>
          </a>
        </div>
        <div className={`collapse navbar-collapse${open ? ' in' : ''}`} id="navbar">
          <ul id="main-menu" className="nav navbar-nav navbar-right">
            {links.map(({ href, icon, label }) => (
              <li key={href}>
                <a href={href}>
                  <i className={`fa ${icon}`} /> {label}{' '}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export function Layout({ nav = true, children }: { nav?: boolean; children: ReactNode }) {
  return (
    <>
      {nav && <header className="has-navbar"><Navbar /></header>}
      {children}
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-offset-3 col-lg-6">
              <div className="row">
                <div className="col-xs-12 text-center">© 徐冠舟 1994 - {BUILD_DATE.slice(0, 4)}</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
