'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Clock, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage, type Locale } from '@/lib/i18n'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { locale, setLocale, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Navigate to home page then scroll to a section anchor
  const handleAnchorLink = useCallback(
    (anchor: string) => (e: React.MouseEvent) => {
      e.preventDefault()
      setMobileOpen(false)
      if (pathname === '/') {
        const el = document.getElementById(anchor)
        el?.scrollIntoView({ behavior: 'smooth' })
      } else {
        router.push(`/#${anchor}`)
      }
    },
    [pathname, router]
  )

  const navLinks = [
    { href: '/', label: t('nav_home'), anchor: null },
    { href: '/destinations', label: t('nav_destinations'), anchor: null },
    { href: '#about', label: t('nav_about'), anchor: 'about' },
    { href: '#how-it-works', label: t('nav_how_it_works'), anchor: 'how-it-works' },
  ]

  const toggleLocale = () => setLocale(locale === 'en' ? 'fr' : 'en')

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-[oklch(0.07_0.006_265/0.92)] backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center group-hover:border-primary/80 transition-all duration-300 group-hover:glow-blue">
              <Clock className="w-4 h-4 text-primary" strokeWidth={1.5} />
            </div>
            <span className="text-lg font-semibold tracking-tight text-foreground">
              Time<span className="text-gold-shimmer">TravelAgency</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
              link.anchor ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleAnchorLink(link.anchor)}
                  className="px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 text-muted-foreground hover:text-foreground hover:bg-white/8 cursor-pointer"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                    pathname === link.href
                      ? 'text-foreground bg-white/8'
                      : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language switcher */}
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-xs font-semibold text-muted-foreground hover:text-foreground hover:border-white/20 transition-all duration-200"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5" />
              {locale === 'en' ? 'FR' : 'EN'}
            </button>
            <a
              href="#about"
              onClick={handleAnchorLink('about')}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              {t('nav_sign_in')}
            </a>
            <a
              href="#how-it-works"
              onClick={handleAnchorLink('how-it-works')}
              className="px-5 py-2 text-sm font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 hover:shadow-lg hover:shadow-primary/25 cursor-pointer"
            >
              {t('nav_book_now')}
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/8 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed top-16 left-0 right-0 z-40 bg-[oklch(0.08_0.006_265/0.97)] backdrop-blur-2xl border-b border-white/10"
          >
            <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
              {navLinks.map((link) =>
                link.anchor ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleAnchorLink(link.anchor)}
                    className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-all cursor-pointer"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-all"
                  >
                    {link.label}
                  </Link>
                )
              )}
              <div className="pt-3 pb-1 border-t border-white/8 flex flex-col gap-2">
                <button
                  onClick={toggleLocale}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl border border-white/10 text-muted-foreground hover:text-foreground transition-all"
                >
                  <Globe className="w-4 h-4" />
                  {locale === 'en' ? 'Passer en Français' : 'Switch to English'}
                </button>
                <a
                  href="#how-it-works"
                  onClick={handleAnchorLink('how-it-works')}
                  className="px-4 py-3 text-sm font-semibold text-center rounded-xl bg-primary text-primary-foreground cursor-pointer"
                >
                  {t('nav_book_now')}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
