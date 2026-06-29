'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { useLanguage, type TranslationKey } from '@/lib/i18n'

type TestimonialDef = {
  nameKey: TranslationKey
  roleKey: TranslationKey
  avatar: string
  rating: number
  eraKey: TranslationKey
  reviewKey: TranslationKey
  accentColor: string
  borderColor: string
}

const testimonialDefs: TestimonialDef[] = [
  {
    nameKey: 'test1_name',
    roleKey: 'test1_role',
    avatar: 'IF',
    rating: 5,
    eraKey: 'test1_era',
    reviewKey: 'test1_review',
    accentColor: 'text-amber-300',
    borderColor: 'border-amber-500/20',
  },
  {
    nameKey: 'test2_name',
    roleKey: 'test2_role',
    avatar: 'MW',
    rating: 5,
    eraKey: 'test2_era',
    reviewKey: 'test2_review',
    accentColor: 'text-emerald-400',
    borderColor: 'border-emerald-500/20',
  },
  {
    nameKey: 'test3_name',
    roleKey: 'test3_role',
    avatar: 'YT',
    rating: 5,
    eraKey: 'test3_era',
    reviewKey: 'test3_review',
    accentColor: 'text-blue-400',
    borderColor: 'border-blue-500/20',
  },
]

function TestimonialCard({
  def,
  index,
}: {
  def: TestimonialDef
  index: number
}) {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className={`relative glass rounded-3xl p-7 border ${def.borderColor} hover:bg-white/4 transition-all duration-300`}
    >
      <Quote className="absolute top-6 right-6 w-8 h-8 text-white/6" strokeWidth={1} />

      <div className="flex gap-1 mb-4">
        {Array.from({ length: def.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>

      <span className={`text-xs font-medium ${def.accentColor} mb-3 block`}>
        {t('testimonials_journey')} {t(def.eraKey)}
      </span>

      <p className="text-sm text-muted-foreground leading-relaxed mb-6 text-pretty">
        &ldquo;{t(def.reviewKey)}&rdquo;
      </p>

      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-xl glass border ${def.borderColor} flex items-center justify-center text-xs font-bold text-foreground`}
        >
          {def.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{t(def.nameKey)}</p>
          <p className="text-xs text-muted-foreground">{t(def.roleKey)}</p>
        </div>
      </div>
    </motion.div>
  )
}

export function TestimonialsSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    {
      valueKey: 'testimonials_stat1_value' as TranslationKey,
      labelKey: 'testimonials_stat1_label' as TranslationKey,
      suffixKey: 'testimonials_stat1_suffix' as TranslationKey,
    },
    {
      valueKey: 'testimonials_stat2_value' as TranslationKey,
      labelKey: 'testimonials_stat2_label' as TranslationKey,
      suffixKey: null,
    },
    {
      valueKey: 'testimonials_stat3_value' as TranslationKey,
      labelKey: 'testimonials_stat3_label' as TranslationKey,
      suffixKey: null,
    },
  ]

  return (
    <section className="relative py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/8 text-xs font-medium text-accent mb-5"
          >
            {t('testimonials_badge')}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-foreground text-balance"
          >
            {t('testimonials_title_1')}{' '}
            <span className="text-gold-shimmer">{t('testimonials_title_2')}</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonialDefs.map((def, i) => (
            <TestimonialCard key={def.nameKey} def={def} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-8 mt-16 pt-12 border-t border-white/8"
        >
          {stats.map((stat) => (
            <div key={stat.labelKey} className="text-center">
              <div className="text-3xl font-bold text-foreground">
                {t(stat.valueKey)}
                {stat.suffixKey && (
                  <span className="text-lg text-muted-foreground">{t(stat.suffixKey)}</span>
                )}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{t(stat.labelKey)}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
