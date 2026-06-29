'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Bot, Send, Sparkles, User } from 'lucide-react'
import { useLanguage } from '@/lib/i18n'

export function AIPreviewSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [inputValue, setInputValue] = useState('')

  const chatMessages = [
    { role: 'user', content: t('ai_preview_q1') },
    { role: 'ai', content: t('ai_preview_a1') },
    { role: 'user', content: t('ai_preview_q2') },
    { role: 'ai', content: t('ai_preview_a2') },
  ]

  const suggestions = [
    t('ai_preview_s1'),
    t('ai_preview_s2'),
    t('ai_preview_s3'),
    t('ai_preview_s4'),
  ]

  const bullets = [
    t('ai_bullet_1'),
    t('ai_bullet_2'),
    t('ai_bullet_3'),
  ]

  return (
    <section className="relative py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/8 text-xs font-medium text-primary mb-5"
            >
              <Bot className="w-3.5 h-3.5" />
              {t('ai_badge')}
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance"
            >
              {t('ai_title_1')}{' '}
              <span className="text-blue-glow">{t('ai_title_2')}</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground leading-relaxed mb-8 text-pretty"
            >
              {t('ai_desc')}
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-3"
            >
              {bullets.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right: Chat UI */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div
              className="absolute inset-0 rounded-3xl blur-3xl"
              style={{ background: 'radial-gradient(ellipse, oklch(0.62 0.22 250 / 12%) 0%, transparent 70%)' }}
            />

            <div className="relative glass-strong rounded-3xl border border-white/10 overflow-hidden">
              {/* Chat header */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/8">
                <div className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t('chat_header_name')}</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs text-muted-foreground">{t('ai_online_monitoring')}</span>
                  </div>
                </div>
                <div className="ml-auto flex gap-1.5">
                  {['bg-red-500/60', 'bg-amber-500/60', 'bg-emerald-500/60'].map((c) => (
                    <div key={c} className={`w-2.5 h-2.5 rounded-full ${c}`} />
                  ))}
                </div>
              </div>

              {/* Messages */}
              <div className="px-5 py-4 space-y-4 max-h-72 overflow-y-auto">
                {chatMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.15 }}
                    className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center ${
                        msg.role === 'ai'
                          ? 'bg-primary/20 border border-primary/30'
                          : 'bg-accent/20 border border-accent/30'
                      }`}
                    >
                      {msg.role === 'ai' ? (
                        <Sparkles className="w-3.5 h-3.5 text-primary" />
                      ) : (
                        <User className="w-3.5 h-3.5 text-accent" />
                      )}
                    </div>
                    <div
                      className={`max-w-xs px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-accent/15 border border-accent/20 text-foreground rounded-tr-sm'
                          : 'bg-white/5 border border-white/8 text-muted-foreground rounded-tl-sm'
                      }`}
                    >
                      {msg.content.split('**').map((part, j) =>
                        j % 2 === 1 ? (
                          <strong key={j} className="text-foreground font-semibold">
                            {part}
                          </strong>
                        ) : (
                          part
                        )
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Suggested prompts */}
              <div className="px-5 pb-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setInputValue(s)}
                    className="px-3 py-1.5 rounded-lg glass border border-white/8 text-xs text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="px-5 pb-5">
                <div className="flex items-center gap-3 glass rounded-xl border border-white/10 px-4 py-3">
                  <input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={t('ai_preview_placeholder')}
                    className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
                  />
                  <button className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center hover:bg-primary/30 transition-colors">
                    <Send className="w-3.5 h-3.5 text-primary" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
