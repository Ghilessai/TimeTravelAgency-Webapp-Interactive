'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, AlertTriangle, Clock, Thermometer } from 'lucide-react'
import { useLanguage, type TranslationKey } from '@/lib/i18n'

type DestinationDef = {
  id: string
  slug: string
  titleKey: TranslationKey
  eraKey: TranslationKey
  descKey: TranslationKey
  vibeKey: TranslationKey
  image: string
  yearLabel: string
  riskKey: TranslationKey
  climateKey: TranslationKey
  accentColor: string
  accentClass: string
  borderClass: string
  glowClass: string
}

const destinations: DestinationDef[] = [
  {
    id: 'paris-1889',
    slug: 'paris-1889',
    titleKey: 'dest_paris_era' as TranslationKey,
    eraKey: 'dest_paris_era',
    descKey: 'dest_paris_desc',
    vibeKey: 'dest_paris_vibe',
    image: '/images/paris-1889.png',
    yearLabel: '1889 AD',
    riskKey: 'dest_tag_low_risk',
    climateKey: 'dest_tag_mild_climate',
    accentColor: 'oklch(0.78 0.18 72)',
    accentClass: 'text-amber-300',
    borderClass: 'hover:border-amber-500/40',
    glowClass: 'hover:shadow-amber-500/10',
  },
  {
    id: 'cretaceous',
    slug: 'cretaceous',
    titleKey: 'dest_cretaceous_era' as TranslationKey,
    eraKey: 'dest_cretaceous_era',
    descKey: 'dest_cretaceous_desc',
    vibeKey: 'dest_cretaceous_vibe',
    image: '/images/cretaceous.png',
    yearLabel: '-65M',
    riskKey: 'dest_tag_extreme_risk',
    climateKey: 'dest_tag_tropical',
    accentColor: 'oklch(0.65 0.18 145)',
    accentClass: 'text-emerald-400',
    borderClass: 'hover:border-emerald-500/40',
    glowClass: 'hover:shadow-emerald-500/10',
  },
  {
    id: 'florence-1504',
    slug: 'florence-1504',
    titleKey: 'dest_florence_era' as TranslationKey,
    eraKey: 'dest_florence_era',
    descKey: 'dest_florence_desc',
    vibeKey: 'dest_florence_vibe',
    image: '/images/florence-1504.png',
    yearLabel: '1504 AD',
    riskKey: 'dest_tag_low_risk',
    climateKey: 'dest_tag_mediterranean',
    accentColor: 'oklch(0.70 0.18 40)',
    accentClass: 'text-orange-300',
    borderClass: 'hover:border-orange-500/40',
    glowClass: 'hover:shadow-orange-500/10',
  },
]

const DEST_TITLES: Record<string, string> = {
  'paris-1889': 'Paris 1889',
  cretaceous: 'Cretaceous Period',
  'florence-1504': 'Florence 1504',
}

function DestinationCard({ destination, index }: { destination: DestinationDef; index: number }) {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const tags = [
    { label: destination.yearLabel, icon: Clock },
    { label: t(destination.riskKey), icon: AlertTriangle },
    { label: t(destination.climateKey), icon: Thermometer },
  ]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/destinations/${destination.slug}`}>
        <div
          className={`group relative rounded-3xl overflow-hidden border border-white/8 ${destination.borderClass} ${destination.glowClass} hover:shadow-2xl transition-all duration-500 cursor-pointer`}
        >
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={destination.image}
              alt={DEST_TITLES[destination.slug] ?? destination.slug}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={{
                background: `linear-gradient(to top, oklch(0.08 0.005 265) 0%, oklch(0.08 0.005 265 / 30%) 50%, transparent 100%)`,
              }}
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: `radial-gradient(ellipse at center, ${destination.accentColor}10 0%, transparent 70%)` }}
            />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1.5 rounded-full glass text-xs font-medium text-foreground/80 border border-white/12">
                {t(destination.eraKey)}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <p className={`text-xs font-medium mb-2 ${destination.accentClass} tracking-wide`}>
              {t(destination.vibeKey)}
            </p>
            <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-white transition-colors">
              {DEST_TITLES[destination.slug]}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5 text-pretty">
              {t(destination.descKey)}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {tags.map((tag) => (
                <div
                  key={tag.label}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg glass border border-white/8 text-xs text-muted-foreground"
                >
                  <tag.icon className="w-3 h-3" strokeWidth={1.5} />
                  {tag.label}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex items-center justify-between">
              <span
                className={`text-sm font-semibold ${destination.accentClass} flex items-center gap-1.5 group-hover:gap-2.5 transition-all`}
              >
                {t('destinations_explore_era')}
                <ArrowRight className="w-4 h-4" />
              </span>
              <div
                className="w-8 h-8 rounded-lg border border-white/12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
                style={{ background: `${destination.accentColor}20` }}
              >
                <ArrowRight className="w-3.5 h-3.5 text-foreground" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export function DestinationsPreviewSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="destinations" className="relative py-28 px-5 md:px-8">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, oklch(0.62 0.22 250 / 6%) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        <div ref={ref} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/8 text-xs font-medium text-primary mb-5"
            >
              {t('destinations_badge')}
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-foreground text-balance"
            >
              {t('destinations_title_1')}{' '}
              <span className="text-blue-glow">{t('destinations_title_2')}</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              href="/destinations"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
            >
              {t('destinations_view_all')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination, i) => (
            <DestinationCard key={destination.id} destination={destination} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
