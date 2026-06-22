import { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/industry', label: 'Industry' },
  { path: '/lab', label: 'Lab' },
  { path: '/opensource', label: 'OpenSource' },
]

export default function Layout() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-bg-primary">
      <header className="fixed top-0 left-0 right-0 z-50 bg-bg-primary/80 backdrop-blur-xl border-b border-border-primary">
        <div className="container-site flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-brand-blue/20 border border-brand-blue/40 flex items-center justify-center text-brand-blue font-mono text-xs font-medium group-hover:bg-brand-blue/30 transition-colors">
              DL
            </div>
            <span className="text-text-primary font-medium tracking-wide hidden sm:block">
              Digital Lab
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === item.path
                    ? 'text-brand-blue bg-brand-blue/10'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            className="md:hidden w-10 h-10 rounded-lg bg-bg-tertiary border border-border-secondary flex items-center justify-center text-text-secondary"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              {menuOpen ? (
                <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M3 5H15M3 9H15M3 13H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-bg-secondary border-b border-border-primary">
            <div className="container-site py-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    location.pathname === item.path
                      ? 'text-brand-blue bg-brand-blue/10'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="pt-16">
        <Outlet />
      </main>

      <footer className="border-t border-border-primary mt-20">
        <div className="container-site py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-brand-blue/20 border border-brand-blue/40 flex items-center justify-center text-brand-blue font-mono text-xs font-medium">
                  DL
                </div>
                <span className="text-text-primary font-medium">Digital Design Lab</span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                数字化设计实验室 — 用AI与设计，重构矿山的未来
              </p>
            </div>

            <div>
              <h4 className="text-text-accent text-sm font-medium mb-4">Navigation</h4>
              <div className="flex flex-col gap-2">
                {navItems.slice(1).map((item) => (
                  <Link key={item.path} to={item.path} className="text-text-secondary text-sm hover:text-text-primary transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-text-accent text-sm font-medium mb-4">Connect</h4>
              <div className="flex flex-col gap-2">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-text-secondary text-sm hover:text-text-primary transition-colors">
                  GitHub
                </a>
                <a href="mailto:hello@digitallab.design" className="text-text-secondary text-sm hover:text-text-primary transition-colors">
                  Email
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border-primary mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-text-tertiary text-xs">
              &copy; 2024 Digital Design Lab. Built with React + Vite + TypeScript.
            </p>
            <p className="text-text-tertiary text-xs font-mono">
              v0.1.0-beta
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
