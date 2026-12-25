import { useState, useEffect, useCallback, useRef } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import FaqsPage from './pages/FaqsPage'
import ContactPage from './pages/ContactPage'

const VALID_PAGES = new Set(['home', 'faqs', 'contact'])

const HOME_ANCHORS = {
  internships: 'internships-section',
  about: 'why-choose-section',
}

const PAGE_TITLES = {
  home: 'MetaFlow Technologies — Build Beyond Imagination.',
  about: 'About Us | MetaFlow Technologies',
  internships: 'Internships | MetaFlow Technologies',
  faqs: 'FAQs | MetaFlow Technologies',
  contact: 'Contact Us | MetaFlow Technologies',
}

function getRawHash() {
  return window.location.hash.replace(/^#\/?/, '').trim().toLowerCase()
}

function getPageFromRaw(raw) {
  if (raw in HOME_ANCHORS) return 'home'
  return VALID_PAGES.has(raw) ? raw : 'home'
}

function getNavFromRaw(raw) {
  if (raw in HOME_ANCHORS || VALID_PAGES.has(raw)) return raw
  return 'home'
}

function scrollToElement(id) {
  requestAnimationFrame(() => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })
}

export default function App() {
  const initialRaw = getRawHash()
  const [activePage, setActivePage] = useState(() => getPageFromRaw(initialRaw))
  const [activeNav, setActiveNav] = useState(() => getNavFromRaw(initialRaw))
  const isManualScrollRef = useRef(false)
  const manualScrollTimerRef = useRef(null)

  useEffect(() => {
    const raw = getRawHash()
    if (raw in HOME_ANCHORS) {
      setTimeout(() => scrollToElement(HOME_ANCHORS[raw]), 60)
    }

    const onHashChange = () => {
      const nextRaw = getRawHash()
      setActiveNav(getNavFromRaw(nextRaw))
      if (nextRaw in HOME_ANCHORS) {
        setActivePage('home')
        setTimeout(() => scrollToElement(HOME_ANCHORS[nextRaw]), 60)
        return
      }
      setActivePage(getPageFromRaw(nextRaw))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Scroll-spy for Home page sections so the navbar underline follows as you scroll
  useEffect(() => {
    if (activePage !== 'home') return

    const handleScrollSpy = () => {
      if (isManualScrollRef.current) return

      const internshipsEl = document.getElementById('internships-section')
      const aboutEl = document.getElementById('why-choose-section')
      const probeY = window.scrollY + 180

      if (aboutEl && probeY >= aboutEl.offsetTop) {
        setActiveNav((prev) => (prev === 'about' ? prev : 'about'))
      } else if (internshipsEl && probeY >= internshipsEl.offsetTop) {
        setActiveNav((prev) => (prev === 'internships' ? prev : 'internships'))
      } else {
        setActiveNav((prev) => (prev === 'home' ? prev : 'home'))
      }
    }

    window.addEventListener('scroll', handleScrollSpy, { passive: true })
    return () => window.removeEventListener('scroll', handleScrollSpy)
  }, [activePage])

  useEffect(() => {
    document.title = PAGE_TITLES[activeNav] || PAGE_TITLES.home
  }, [activeNav])

  const handleNavigate = useCallback((pageId) => {
    if (pageId in HOME_ANCHORS) {
      isManualScrollRef.current = true
      clearTimeout(manualScrollTimerRef.current)
      manualScrollTimerRef.current = setTimeout(() => {
        isManualScrollRef.current = false
      }, 750)

      setActivePage('home')
      setActiveNav(pageId)
      window.location.hash = `#/${pageId}`
      setTimeout(() => scrollToElement(HOME_ANCHORS[pageId]), 60)
      return
    }
    const next = VALID_PAGES.has(pageId) ? pageId : 'home'
    isManualScrollRef.current = true
    clearTimeout(manualScrollTimerRef.current)
    manualScrollTimerRef.current = setTimeout(() => {
      isManualScrollRef.current = false
    }, 650)

    setActivePage(next)
    setActiveNav(next)
    window.location.hash = next === 'home' ? '' : `#/${next}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const renderPage = () => {
    switch (activePage) {
      case 'faqs':
        return <FaqsPage onNavigate={handleNavigate} />
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />
      case 'home':
      default:
        return <HomePage onNavigate={handleNavigate} />
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-ink">
      <Navbar activePage={activeNav} onNavigate={handleNavigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
    </div>
  )
}
