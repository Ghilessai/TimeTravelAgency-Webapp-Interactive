'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useCallback } from 'react'
import { Clock } from 'lucide-react'
import { useLanguage } from '@/lib/i18n'

export function Footer() {
  const { t } = useLanguage()
  const router = useRouter()
  const pathname = usePathname()

  const handleAnchorLink = useCallback(
    (anchor: string) => (e: React.MouseEvent) => {
      e.preventDefault()
      if (pathname === '/') {
        const el = document.getElementById(anchor)
        el?.scrollIntoView({ behavior: 'smooth' })
      } else {
        router.push(`/#${anchor}`)
      }
    },
    [pathname, router]
  )

  const links = {
    [t('nav_destinations')]: [
      { label: 'Paris 1889', href: '/destinations/paris-1889', anchor: null },
      { label: 'Cretaceous Period', href: '/destinations/cretaceous', anchor: null },
      { label: 'Florence 1504', href: '/destinations/florence-1504', anchor: null },
      { label: t('filter_all_eras'), href: '/destinations', anchor: null },
    ],
    Company: [
      { label: t('nav_about'), href: '#about', anchor: 'about' },
      { label: t('nav_how_it_works'), href: '#how-it-works', anchor: 'how-it-works' },
      { label: 'Safety Protocol', href: '#', anchor: null },
      { label: 'Careers', href: '#', anchor: null },
    ],
    Support: [
      { label: 'FAQ', href: '#', anchor: null },
      { label: 'Contact', href: '#', anchor: null },
      { label: 'Traveler Guide', href: '#', anchor: null },
      { label: 'Emergency Protocol', href: '#', anchor: null },
    ],
  }

  return (
    <footer className="relative border-t border-white/8 px-5 md:px-8 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center">
                <Clock className="w-4 h-4 text-primary" strokeWidth={1.5} />
              </div>
              <span className="text-lg font-semibold tracking-tight text-foreground">
                Time<span className="text-gold-shimmer">TravelAgency</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
              {t('footer_tagline')}
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/60 mb-4">
                {category}
              </p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    {item.anchor ? (
                      <a
                        href={item.href}
                        onClick={handleAnchorLink(item.anchor)}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/8">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} TimeTravelAgency Inc. {t('footer_copyright')}
          </p>
          <div className="flex gap-5">
            {[
              { key: 'footer_privacy' as const, href: '#' },
              { key: 'footer_terms' as const, href: '#' },
              { key: 'footer_ethics' as const, href: '#' },
            ].map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {t(item.key)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
