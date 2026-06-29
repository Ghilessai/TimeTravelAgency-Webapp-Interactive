'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Clock } from 'lucide-react'

export function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-28 px-5 md:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-4xl overflow-hidden"
        >
          {/* Gradient background */}
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse 80% 60% at 30% 50%, oklch(0.62 0.22 250 / 20%) 0%, transparent 60%),
                radial-gradient(ellipse 60% 80% at 70% 60%, oklch(0.78 0.18 72 / 12%) 0%, transparent 60%),
                oklch(0.11 0.01 265)
              `,
            }}
          />

          {/* Border */}
          <div
            className="absolute inset-0 rounded-4xl pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, oklch(0.62 0.22 250 / 30%), oklch(0.78 0.18 72 / 20%), transparent)',
              maskImage: 'linear-gradient(black, black)',
              WebkitMaskImage: 'linear-gradient(black, black)',
              padding: '1px',
            }}
          />
          <div className="absolute inset-px rounded-4xl bg-transparent pointer-events-none border border-white/8" />

          {/* Animated orbs */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, oklch(0.62 0.22 250 / 15%) 0%, transparent 70%)',
              filter: 'blur(40px)',
            }}
          />
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 7, repeat: Infinity, delay: 1.5 }}
            className="absolute top-1/2 right-1/4 -translate-y-1/2 w-48 h-48 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, oklch(0.78 0.18 72 / 12%) 0%, transparent 70%)',
              filter: 'blur(40px)',
            }}
          />

          {/* Content */}
          <div className="relative z-10 px-8 md:px-16 py-16 md:py-20 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/8 text-xs font-medium text-primary mb-6"
            >
              <Clock className="w-3.5 h-3.5" />
              Limited Temporal Slots Available
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 text-balance"
            >
              Ready to Travel{' '}
              <span className="text-gold-shimmer">Through Time?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed mb-10 text-pretty"
            >
              Join 2,400+ travelers who have already stepped beyond the boundaries of
              the present. Your era is waiting.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/destinations"
                className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105"
              >
                Book Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/destinations"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl glass border border-white/12 text-foreground font-semibold text-sm hover:bg-white/8 transition-all duration-300"
              >
                View All Destinations
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
