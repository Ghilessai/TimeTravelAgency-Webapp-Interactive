'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Sliders, Bot, CreditCard } from 'lucide-react'
import { useLanguage, type TranslationKey } from '@/lib/i18n'

type StepDef = {
  number: string
  icon: React.ElementType
  titleKey: TranslationKey
  descKey: TranslationKey
  colorClass: string
  bgClass: string
}

const steps: StepDef[] = [
  {
    number: '01',
    icon: MapPin,
    titleKey: 'how_step1_title',
    descKey: 'how_step1_desc',
    colorClass: 'text-blue-400',
    bgClass: 'bg-blue-500/10 border-blue-500/20',
  },
  {
    number: '02',
    icon: Sliders,
    titleKey: 'how_step2_title',
    descKey: 'how_step2_desc',
    colorClass: 'text-amber-300',
    bgClass: 'bg-amber-500/10 border-amber-500/20',
  },
  {
    number: '03',
    icon: Bot,
    titleKey: 'how_step3_title',
    descKey: 'how_step3_desc',
    colorClass: 'text-emerald-400',
    bgClass: 'bg-emerald-500/10 border-emerald-500/20',
  },
  {
    number: '04',
    icon: CreditCard,
    titleKey: 'how_step4_title',
    descKey: 'how_step4_desc',
    colorClass: 'text-violet-400',
    bgClass: 'bg-violet-500/10 border-violet-500/20',
  },
]

export function HowItWorksSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="how-it-works" className="relative py-28 px-5 md:px-8 overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, oklch(1 0 0 / 8%), transparent)' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, oklch(1 0 0 / 8%), transparent)' }}
      />

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/8 text-xs font-medium text-accent mb-5"
          >
            {t('how_badge')}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-foreground text-balance max-w-xl mx-auto"
          >
            {t('how_title_1')}{' '}
            <span className="text-gold-shimmer">{t('how_title_2')}</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6 md:gap-4 relative">
          <div
            className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px"
            style={{ background: 'linear-gradient(to right, transparent, oklch(1 0 0 / 12%), oklch(1 0 0 / 12%), transparent)' }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center md:items-center text-left md:text-center"
            >
              <div
                className={`relative z-10 w-20 h-20 rounded-2xl ${step.bgClass} border flex flex-col items-center justify-center mb-6 shrink-0`}
              >
                <step.icon className={`w-6 h-6 ${step.colorClass}`} strokeWidth={1.5} />
                <span className={`text-xs font-bold mt-1 ${step.colorClass} opacity-60`}>
                  {step.number}
                </span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <h3 className="text-lg font-bold text-foreground">{t(step.titleKey)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed text-pretty max-w-xs">
                  {t(step.descKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
