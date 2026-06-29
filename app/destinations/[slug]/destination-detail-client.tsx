'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CloudSun,
  AlertTriangle,
  BarChart3,
  Shirt,
  Zap,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import type { Destination } from '@/lib/destinations-data'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ChatWidget } from '@/components/chat-widget'

function Section({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function DestinationDetailClient({ destination: d }: { destination: Destination }) {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const [galleryIndex, setGalleryIndex] = useState(0)

  const prevImage = () =>
    setGalleryIndex((i) => (i - 1 + d.galleryImages.length) % d.galleryImages.length)
  const nextImage = () =>
    setGalleryIndex((i) => (i + 1) % d.galleryImages.length)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <div ref={heroRef} className="relative h-[85vh] overflow-hidden">
        <motion.div style={{ y: imageY }} className="absolute inset-0 scale-110">
          <Image
            src={d.heroImage}
            alt={d.title}
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-background/55" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, oklch(0.08 0.005 265) 0%, transparent 60%)',
            }}
          />
        </motion.div>

        <motion.div
          style={{ opacity: textOpacity }}
          className="relative z-10 h-full flex flex-col justify-end pb-14 px-5 md:px-8"
        >
          <div className="max-w-7xl mx-auto w-full">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              All Destinations
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="flex flex-wrap gap-3 mb-4">
                <span className="px-3 py-1.5 rounded-full glass border border-white/12 text-xs font-medium text-foreground/80">
                  {d.era}
                </span>
                <span className={`px-3 py-1.5 rounded-full glass border border-white/12 text-xs font-medium ${d.difficultyColor}`}>
                  {d.difficulty}
                </span>
                <span className="px-3 py-1.5 rounded-full glass border border-white/12 text-xs font-medium text-foreground/80">
                  {d.year}
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground mb-3">
                {d.title}
              </h1>
              <p className={`text-base font-medium ${d.accentClass}`}>{d.vibe}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Main content */}
      <main className="px-5 md:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left: main content */}
            <div className="lg:col-span-2 space-y-12">

              {/* Description */}
              <Section>
                <h2 className="text-2xl font-bold text-foreground mb-4">About This Era</h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">{d.description}</p>
              </Section>

              {/* Info grid */}
              <Section>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { icon: CloudSun, label: 'Climate', content: d.climate, accent: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
                    { icon: AlertTriangle, label: 'Risks', content: d.risks, accent: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
                    { icon: Calendar, label: 'Historical Context', content: d.historicalContext, accent: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-500/20' },
                    { icon: BarChart3, label: 'Difficulty', content: `${d.difficulty} level. ${d.risks.split('.')[0]}.`, accent: d.difficultyColor, bg: 'bg-white/4 border-white/8' },
                  ].map(({ icon: Icon, label, content, accent, bg }) => (
                    <div key={label} className={`rounded-2xl p-5 border ${bg}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className={`w-4 h-4 ${accent}`} strokeWidth={1.5} />
                        <span className={`text-xs font-semibold uppercase tracking-wider ${accent}`}>
                          {label}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed text-pretty line-clamp-4">
                        {content}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Gallery */}
              <Section>
                <h2 className="text-2xl font-bold text-foreground mb-5">Gallery</h2>
                <div className="relative rounded-3xl overflow-hidden aspect-[16/9] group">
                  <Image
                    src={d.galleryImages[galleryIndex]}
                    alt={`${d.title} gallery image ${galleryIndex + 1}`}
                    fill
                    className="object-cover transition-all duration-500"
                  />
                  {/* Nav buttons */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl glass border border-white/12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/12"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5 text-foreground" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl glass border border-white/12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/12"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5 text-foreground" />
                  </button>
                  {/* Dots */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {d.galleryImages.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setGalleryIndex(i)}
                        className={`w-2 h-2 rounded-full transition-all ${i === galleryIndex ? 'bg-foreground w-5' : 'bg-foreground/30'}`}
                        aria-label={`Go to image ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </Section>

              {/* Activities */}
              <Section>
                <h2 className="text-2xl font-bold text-foreground mb-5">
                  Immersive Activities
                </h2>
                <div className="space-y-3">
                  {d.activities.map((activity, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-4 rounded-2xl glass border border-white/8 hover:border-white/14 transition-colors group"
                    >
                      <div
                        className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: `${d.accentColor}20`, border: `1px solid ${d.accentColor}30` }}
                      >
                        <Zap className={`w-3.5 h-3.5 ${d.accentClass}`} strokeWidth={1.5} />
                      </div>
                      <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed">
                        {activity}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Safety & clothing */}
              <Section>
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Clothing */}
                  <div className="glass rounded-2xl p-6 border border-white/8">
                    <div className="flex items-center gap-2 mb-4">
                      <Shirt className="w-4 h-4 text-amber-300" strokeWidth={1.5} />
                      <h3 className="text-base font-semibold text-foreground">
                        What to Wear
                      </h3>
                    </div>
                    <ul className="space-y-2.5">
                      {d.clothing.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400/60 mt-1.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Warnings */}
                  <div className="glass rounded-2xl p-6 border border-white/8">
                    <div className="flex items-center gap-2 mb-4">
                      <AlertTriangle className="w-4 h-4 text-red-400" strokeWidth={1.5} />
                      <h3 className="text-base font-semibold text-foreground">
                        Safety Tips
                      </h3>
                    </div>
                    <ul className="space-y-2.5">
                      {d.warnings.map((warning, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400/60 mt-1.5 shrink-0" />
                          {warning}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Section>
            </div>

            {/* Right: Sticky booking sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Section>
                  <div className="glass-strong rounded-3xl border border-white/10 p-7">
                    {/* Price */}
                    <div className="mb-6 pb-6 border-b border-white/8">
                      <p className="text-xs text-muted-foreground mb-1">Starting from</p>
                      <p className="text-3xl font-bold text-foreground">{d.price}</p>
                      <p className="text-xs text-muted-foreground mt-1">per traveler · all-inclusive</p>
                    </div>

                    {/* Details */}
                    <div className="space-y-3 mb-6">
                      {[
                        { label: 'Duration', value: d.duration },
                        { label: 'Difficulty', value: d.difficulty },
                        { label: 'Year', value: d.year },
                        { label: 'Climate', value: d.climate.split('.')[0] },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex items-start justify-between gap-3">
                          <span className="text-xs text-muted-foreground">{label}</span>
                          <span className="text-xs font-medium text-foreground text-right max-w-[180px]">{value}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <Link
                      href="#"
                      className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02] group"
                    >
                      Book This Timeline
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                    <p className="text-center text-xs text-muted-foreground mt-3">
                      Free cancellation up to 7 days before departure
                    </p>

                    {/* Consult AI */}
                    <div className="mt-5 p-4 rounded-2xl bg-primary/8 border border-primary/20">
                      <p className="text-xs font-medium text-primary mb-1">
                        Have questions?
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Ask our CHRONO AI about this destination — use the chat button below.
                      </p>
                    </div>
                  </div>
                </Section>

                {/* Other destinations */}
                <Section className="mt-5">
                  <div className="glass rounded-2xl border border-white/8 p-5">
                    <p className="text-sm font-semibold text-foreground mb-4">Other Eras</p>
                    <div className="space-y-2">
                      {['paris-1889', 'cretaceous', 'florence-1504']
                        .filter((s) => s !== d.slug)
                        .map((slug) => {
                          const labels: Record<string, string> = {
                            'paris-1889': 'Paris 1889',
                            cretaceous: 'Cretaceous Period',
                            'florence-1504': 'Florence 1504',
                          }
                          return (
                            <Link
                              key={slug}
                              href={`/destinations/${slug}`}
                              className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group"
                            >
                              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                                {labels[slug]}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                            </Link>
                          )
                        })}
                    </div>
                  </div>
                </Section>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  )
}
