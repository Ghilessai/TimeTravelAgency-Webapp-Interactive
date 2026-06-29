'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, AlertTriangle, Clock, Thermometer, SlidersHorizontal } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ChatWidget } from '@/components/chat-widget'

const ALL_DESTINATIONS = [
  {
    id: 'paris-1889',
    slug: 'paris-1889',
    title: 'Paris 1889',
    era: '19th Century',
    period: 'Modern History',
    image: '/images/paris-1889.png',
    description: 'Witness the Eiffel Tower rising during the Universal Exposition. Walk the Belle Époque boulevards as Impressionism sweeps through the salons.',
    tags: ['1889 AD', 'Low Risk', 'Mild Climate'],
    vibe: 'Romantic · Cultural · Elegant',
    difficulty: 'Beginner',
    accentClass: 'text-amber-300',
    borderClass: 'hover:border-amber-500/30',
    glowClass: 'hover:shadow-amber-500/10',
    badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  },
  {
    id: 'cretaceous',
    slug: 'cretaceous',
    title: 'Cretaceous Period',
    era: '65 Million Years Ago',
    period: 'Prehistoric',
    image: '/images/cretaceous.png',
    description: 'Trek through primordial jungle as T-Rex stalks the horizon. Witness volcanic eruptions that shaped the planet. The ultimate prehistoric expedition.',
    tags: ['-65M Years', 'Extreme Risk', 'Tropical'],
    vibe: 'Wild · Prehistoric · Dangerous',
    difficulty: 'Expert',
    accentClass: 'text-emerald-400',
    borderClass: 'hover:border-emerald-500/30',
    glowClass: 'hover:shadow-emerald-500/10',
    badgeClass: 'bg-red-500/15 text-red-400 border-red-500/20',
  },
  {
    id: 'florence-1504',
    slug: 'florence-1504',
    title: 'Florence 1504',
    era: 'Italian Renaissance',
    period: 'Medieval & Renaissance',
    image: '/images/florence-1504.png',
    description: "Stand in Michelangelo's studio as he finishes David. Dine with the Medici. Walk the streets shared with Botticelli, da Vinci, and Machiavelli.",
    tags: ['1504 AD', 'Low Risk', 'Mediterranean'],
    vibe: 'Artistic · Intellectual · Warm',
    difficulty: 'Beginner',
    accentClass: 'text-orange-300',
    borderClass: 'hover:border-orange-500/30',
    glowClass: 'hover:shadow-orange-500/10',
    badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  },
]

const FILTER_OPTIONS = ['All Eras', 'Modern History', 'Medieval & Renaissance', 'Prehistoric']
const DIFFICULTY_OPTIONS = ['All Levels', 'Beginner', 'Expert']

function DestinationCard({ d, index }: { d: typeof ALL_DESTINATIONS[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/destinations/${d.slug}`}>
        <div
          className={`group relative rounded-3xl overflow-hidden border border-white/8 ${d.borderClass} ${d.glowClass} hover:shadow-2xl transition-all duration-500 cursor-pointer`}
        >
          {/* Image */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={d.image}
              alt={d.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, oklch(0.08 0.005 265) 0%, oklch(0.08 0.005 265 / 20%) 50%, transparent 100%)',
              }}
            />
            {/* Era + Difficulty badges */}
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="px-3 py-1.5 rounded-full glass text-xs font-medium text-foreground/80 border border-white/12">
                {d.era}
              </span>
              <span className={`px-3 py-1.5 rounded-full text-xs font-medium border ${d.badgeClass}`}>
                {d.difficulty}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <p className={`text-xs font-medium mb-2 ${d.accentClass} tracking-wide`}>{d.vibe}</p>
            <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-white transition-colors">
              {d.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 text-pretty line-clamp-2">
              {d.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {d.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg glass border border-white/8 text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className={`flex items-center gap-1.5 text-sm font-semibold ${d.accentClass} group-hover:gap-2.5 transition-all`}>
              Explore Era <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function DestinationsPage() {
  const [activeFilter, setActiveFilter] = useState('All Eras')
  const [activeDifficulty, setActiveDifficulty] = useState('All Levels')
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true })

  const filtered = ALL_DESTINATIONS.filter((d) => {
    const periodMatch = activeFilter === 'All Eras' || d.period === activeFilter
    const difficultyMatch = activeDifficulty === 'All Levels' || d.difficulty === activeDifficulty
    return periodMatch && difficultyMatch
  })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-20 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div ref={headerRef} className="pt-10 pb-14 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/8 text-xs font-medium text-primary mb-5"
            >
              <Clock className="w-3.5 h-3.5" />
              48 Verified Eras
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-4 text-balance"
            >
              Choose Your{' '}
              <span className="text-gold-shimmer">Destination</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-pretty"
            >
              From prehistoric wilderness to Renaissance salons — every era has been
              pre-scouted, safety-certified, and is ready for your arrival.
            </motion.p>
          </div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3 mb-10"
          >
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground mr-2">
              <SlidersHorizontal className="w-4 h-4" />
              Filter:
            </div>
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => setActiveFilter(opt)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                  activeFilter === opt
                    ? 'bg-primary/15 border-primary/40 text-primary'
                    : 'glass border-white/8 text-muted-foreground hover:text-foreground hover:border-white/16'
                }`}
              >
                {opt}
              </button>
            ))}
            <div className="h-4 w-px bg-white/10 mx-1" />
            {DIFFICULTY_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => setActiveDifficulty(opt)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                  activeDifficulty === opt
                    ? 'bg-accent/15 border-accent/40 text-accent'
                    : 'glass border-white/8 text-muted-foreground hover:text-foreground hover:border-white/16'
                }`}
              >
                {opt}
              </button>
            ))}
          </motion.div>

          {/* Count */}
          <p className="text-sm text-muted-foreground mb-6">
            Showing <span className="text-foreground font-medium">{filtered.length}</span> destinations
          </p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((d, i) => (
                <DestinationCard key={d.id} d={d} index={i} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center text-muted-foreground">
              <AlertTriangle className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p>No destinations match your filters.</p>
            </div>
          )}

          {/* Coming soon teaser */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 p-8 rounded-3xl glass border border-white/8 text-center"
          >
            <p className="text-xs text-muted-foreground/60 uppercase tracking-widest mb-2">
              Coming Soon
            </p>
            <p className="text-lg font-semibold text-foreground mb-1">
              45 More Eras Unlocking in 2025
            </p>
            <p className="text-sm text-muted-foreground">
              Ancient Rome 45 BC · Ming Dynasty 1420 · Moon Landing 1969 · and more…
            </p>
          </motion.div>
        </div>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  )
}
