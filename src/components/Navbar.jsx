import { useState, useEffect } from 'react'
import { Menu, X, Home, Info, Briefcase, HelpCircle, Mail } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'

const NAV_LINKS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'internships', label: 'Internships', icon: Briefcase },
  { id: 'about', label: 'About Us', icon: Info },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle },
  { id: 'contact', label: 'Contact Us', icon: Mail },
]

export default function Navbar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (id) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-200 ${scrolled
        ? 'border-blue-100 bg-white/95 shadow-sm backdrop-blur-md'
        : 'border-slate-100 bg-white'
        }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
          aria-label="Go to MetaFlow Technologies home"
        >
          <img
            src="/metaflow-logo.png"
            alt="MetaFlow Technologies logo"
            className="h-11 w-14 shrink-0 rounded-lg object-cover object-center mix-blend-multiply transition-transform duration-200 group-hover:scale-105"
          />
          <div className="leading-none">
            <span className="block font-display text-[19px] font-extrabold tracking-tight text-navy-950 transition-colors group-hover:text-brand-blue">
              {SITE_CONFIG.shortName}
            </span>
            <span className="mt-0.5 block text-[10px] font-bold tracking-[0.26em] text-brand-blue">
              {SITE_CONFIG.subName}
            </span>
          </div>
        </button>

        {/* Plain Upgraded Desktop Nav with Slightly Larger Icons & Text */}
        <nav className="hidden md:flex items-center gap-2 lg:gap-3" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon
            const isActive = activePage === link.id
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`group relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-[15px] font-semibold transition-all duration-200 cursor-pointer ${isActive
                  ? 'bg-brand-ice text-brand-blue'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-navy-950'
                  }`}
              >
                <Icon
                  className={`h-[17px] w-[17px] transition-transform duration-200 ${isActive
                    ? 'text-brand-blue'
                    : 'text-slate-400 group-hover:scale-110 group-hover:text-brand-blue'
                    }`}
                />
                <span>{link.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-brand-blue" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex md:hidden items-center justify-center rounded-xl border border-slate-200 p-2.5 text-navy-900 transition-colors hover:bg-brand-ice cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Subtle scroll progress hairline along bottom edge */}
      <span
        className="pointer-events-none block h-[2px] bg-gradient-to-r from-navy-900 via-brand-blue to-sky-400 transition-all duration-150"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon
              const isActive = activePage === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-[15px] font-semibold transition-all cursor-pointer ${isActive
                    ? 'bg-brand-ice text-brand-blue'
                    : 'text-slate-700 hover:bg-slate-50'
                    }`}
                >
                  <Icon className={`h-[18px] w-[18px] ${isActive ? 'text-brand-blue' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
