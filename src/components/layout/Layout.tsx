import { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/', label: '首页' },
  { path: '/portfolio', label: '项目资产' },
  { path: '/about', label: '关于' },
]

export default function Layout() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* 苹果风格导航栏 — 居中、毛玻璃 */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="bg-bg-primary/70 backdrop-blur-xl border-b border-border-primary">
          <div className="container-site flex items-center justify-between h-14">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-7 h-7 rounded-lg glass-card-subtle flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <span className="text-brand-blue font-mono text-[10px] font-semibold tracking-tighter">Ctrl</span>
              </div>
              <span className="text-text-primary font-semibold tracking-tight hidden sm:block text-[13px]">
                Ctrl键也有烦恼
              </span>
            </Link>

            {/* 居中导航 */}
            <nav className="hidden md:flex items-center gap-0.5 glass-card-subtle px-2 py-1 rounded-full">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-300 ${
                    location.pathname === item.path
                      ? 'text-brand-blue bg-brand-blue/10'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* 右侧邮箱 */}
            <a
              href="mailto:hello@digitallab.design"
              className="hidden md:flex items-center gap-1.5 text-text-tertiary text-[13px] hover:text-text-primary transition-colors duration-300"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="2.5" width="12" height="9" rx="2" stroke="currentColor" strokeWidth="1.2" />
                <path d="M1 4.5L7 8.5L13 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              联系
            </a>

            {/* 移动端菜单按钮 */}
            <button
              className="md:hidden w-9 h-9 rounded-full glass-card-subtle flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                {menuOpen ? (
                  <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                ) : (
                  <path d="M2 4.5H14M2 8H14M2 11.5H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* 移动端展开导航 */}
        {menuOpen && (
          <div className="md:hidden bg-bg-primary/90 backdrop-blur-xl border-b border-border-primary">
            <div className="container-site py-3 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-[14px] font-medium transition-all ${
                    location.pathname === item.path
                      ? 'text-brand-blue bg-brand-blue/10'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="mailto:hello@digitallab.design"
                className="px-4 py-3 rounded-xl text-text-secondary text-[14px] hover:text-text-primary transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                hello@digitallab.design
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="pt-14">
        <Outlet />
      </main>

      {/* 苹果风格 Footer */}
      <footer className="border-t border-border-primary mt-32">
        <div className="container-site py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-7 h-7 rounded-lg glass-card-subtle flex items-center justify-center text-brand-blue font-mono text-[10px] font-semibold tracking-tighter">
                  Ctrl
                </div>
                <span className="text-text-primary font-semibold text-[13px] tracking-tight">Ctrl键也有烦恼</span>
              </div>
              <p className="text-text-secondary text-[14px] leading-relaxed max-w-sm">
                数字化设计实验室 — 专注矿山数字化、数字孪生与数据可视化设计。
              </p>
            </div>

            <div>
              <h4 className="text-text-accent text-[12px] font-semibold mb-3 uppercase tracking-wider">导航</h4>
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link key={item.path} to={item.path} className="text-text-secondary text-[14px] hover:text-text-primary transition-colors duration-300">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-text-accent text-[12px] font-semibold mb-3 uppercase tracking-wider">联系</h4>
              <div className="flex flex-col gap-2">
                <a href="mailto:hello@digitallab.design" className="text-text-secondary text-[14px] hover:text-text-primary transition-colors duration-300">
                  hello@digitallab.design
                </a>
                <a href="tel:+8613800138000" className="text-text-secondary text-[14px] hover:text-text-primary transition-colors duration-300">
                  +86 138-0013-8000
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-text-secondary text-[14px] hover:text-text-primary transition-colors duration-300">
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border-primary pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-text-tertiary text-[12px]">
              &copy; 2026 Ctrl键也有烦恼 · 数字化设计实验室
            </p>
            <p className="text-text-tertiary text-[11px] font-mono">
              v0.2.0
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
