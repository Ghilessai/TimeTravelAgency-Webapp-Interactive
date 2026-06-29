'use client'

import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Brain, Shield, Zap, Globe } from 'lucide-react'
import { useLanguage, type TranslationKey } from '@/lib/i18n'

const featureKeys: Array<{
  icon: React.ElementType
  titleKey: TranslationKey
  descKey: TranslationKey
}> = [
  { icon: Brain, titleKey: 'about_feature_ai_title', descKey: 'about_feature_ai_desc' },
  { icon: Shield, titleKey: 'about_feature_safe_title', descKey: 'about_feature_safe_desc' },
  { icon: Zap, titleKey: 'about_feature_instant_title', descKey: 'about_feature_instant_desc' },
  { icon: Globe, titleKey: 'about_feature_eras_title', descKey: 'about_feature_eras_desc' },
]

function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: React.ElementType
  title: string
  description: string
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="glass rounded-2xl p-6 border border-white/8 hover:border-primary/30 transition-all duration-300 hover:bg-white/4 group"
    >
      <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center mb-4 group-hover:bg-primary/25 transition-colors">
        <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
      </div>
      <h3 className="text-base font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  )
}

export function AboutSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/8 text-xs font-medium text-accent mb-6"
            >
              {t('about_badge')}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance"
            >
              {t('about_title_1')}{' '}
              <span className="text-gold-shimmer">{t('about_title_2')}</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground leading-relaxed mb-4 text-pretty"
            >
              {t('about_p1')}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-muted-foreground leading-relaxed text-pretty"
            >
              {t('about_p2')}
            </motion.p>
          </div>

          {/* Right: Image + features grid */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative rounded-3xl overflow-hidden aspect-video border border-white/8"
            >
              <Image
                src="/images/temporal-device.png"
                alt="TimeTravelAgency temporal displacement device"
                fill
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, oklch(0.08 0.005 265) 0%, transparent 60%)',
                }}
              />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-xs text-muted-foreground font-mono">{t('about_engine_title')}</p>
                <p className="text-sm font-semibold text-foreground">{t('about_engine_subtitle')}</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {featureKeys.map((feat, i) => (
                <FeatureCard
                  key={feat.titleKey}
                  icon={feat.icon}
                  title={t(feat.titleKey)}
                  description={t(feat.descKey)}
                  index={i}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
