'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, X, Send, Sparkles, User, ChevronDown } from 'lucide-react'
import { useLanguage } from '@/lib/i18n'

type Message = { role: 'user' | 'ai'; content: string }

const RESPONSES: Record<string, Record<string, string>> = {
  en: {
    default:
      "That's a fascinating question about temporal travel. Our AI concierge is available 24/7 to help you plan the perfect journey. Would you like to schedule a consultation with our team?",
    safe: 'Our safest destinations are Paris 1889 and Florence 1504 — both rated Low Risk. The Cretaceous Period is our most extreme, rated Extreme Risk. All journeys include full quantum safety protocols.',
    cost: 'Pricing starts at $45,000 for a 3-day solo journey. Premium packages with accommodation and full historical immersion start at $120,000. Corporate and research packages available on request.',
    stay: 'Standard packages offer 3, 7, or 14-day experiences. Our Temporal Integrity Field supports stays up to 30 days. Longer stays require special authorization from our Safety Council.',
    paris:
      "Paris 1889 is one of our most beloved destinations. You'll arrive just as the Eiffel Tower is being completed for the Universal Exposition. Belle Époque fashion, Impressionist salons, and the finest cuisine in history await. Risk level: Low.",
  },
  fr: {
    default:
      "Excellente question sur le voyage temporel ! Notre concierge IA est disponible 24h/24 pour vous aider à planifier le voyage parfait. Souhaitez-vous planifier une consultation avec notre équipe ?",
    safe: "Nos destinations les plus sûres sont Paris 1889 et Florence 1504 — toutes deux notées Risque Faible. La période Crétacée est la plus extrême, notée Risque Extrême. Tous les voyages incluent des protocoles de sécurité quantique complets.",
    cost: "Les tarifs commencent à 45 000 $ pour un voyage solo de 3 jours. Les forfaits premium avec hébergement et immersion historique complète débutent à 120 000 $. Des forfaits entreprises et recherche sont disponibles sur demande.",
    stay: "Les forfaits standard proposent des séjours de 3, 7 ou 14 jours. Notre Champ d'Intégrité Temporelle supporte des séjours jusqu'à 30 jours. Les séjours plus longs nécessitent une autorisation spéciale de notre Conseil de Sécurité.",
    paris:
      "Paris 1889 est l'une de nos destinations les plus appréciées. Vous arriverez juste au moment où la Tour Eiffel est achevée pour l'Exposition Universelle. Mode Belle Époque, salons impressionnistes et la meilleure cuisine de l'histoire vous attendent. Niveau de risque : Faible.",
  },
}

function getResponse(input: string, lang: string): string {
  const lower = input.toLowerCase()
  const r = RESPONSES[lang] ?? RESPONSES.en
  if (lower.includes('safe') || lower.includes('danger') || lower.includes('risk') || lower.includes('sûr') || lower.includes('risque')) return r.safe
  if (lower.includes('cost') || lower.includes('price') || lower.includes('much') || lower.includes('tarif') || lower.includes('prix') || lower.includes('coût')) return r.cost
  if (lower.includes('long') || lower.includes('stay') || lower.includes('duration') || lower.includes('rester') || lower.includes('durée') || lower.includes('temps')) return r.stay
  if (lower.includes('paris')) return r.paris
  return r.default
}

export function ChatWidget() {
  const { locale, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Reset messages (with translated greeting) when locale changes or widget opens
  useEffect(() => {
    setMessages([{ role: 'ai', content: t('ai_initial_message') }])
  }, [locale, t])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const quickReplies = [
    t('ai_quick_reply_1'),
    t('ai_quick_reply_2'),
    t('ai_quick_reply_3'),
    t('ai_quick_reply_4'),
  ]

  const send = (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = { role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const aiMsg: Message = { role: 'ai', content: getResponse(text, locale) }
      setMessages((prev) => [...prev, aiMsg])
      setIsTyping(false)
    }, 1200)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-[340px] sm:w-[380px] rounded-3xl overflow-hidden shadow-2xl shadow-black/40"
            style={{ background: '#ffffff', border: '1px solid #e2e8f0' }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 px-5 py-4 border-b border-slate-200"
              style={{ background: 'oklch(0.08 0.005 265)' }}
            >
              <div className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{t('chat_header_name')}</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-white/60">{t('ai_online')}</span>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors"
                aria-label={t('chat_close')}
              >
                <ChevronDown className="w-4 h-4 text-white/70" />
              </button>
            </div>

            {/* Messages */}
            <div className="px-4 py-4 space-y-3 h-72 overflow-y-auto bg-slate-50">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center ${
                      msg.role === 'ai'
                        ? 'bg-blue-100 border border-blue-200'
                        : 'bg-slate-200 border border-slate-300'
                    }`}
                  >
                    {msg.role === 'ai' ? (
                      <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    ) : (
                      <User className="w-3.5 h-3.5 text-slate-600" />
                    )}
                  </div>
                  <div
                    className={`max-w-[240px] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white rounded-tr-sm shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 border border-blue-200 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  <div className="px-3.5 py-3 rounded-2xl rounded-tl-sm bg-white border border-slate-200 shadow-sm flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        className="w-1.5 h-1.5 rounded-full bg-slate-400"
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            <div className="px-4 pt-3 pb-2 bg-white flex flex-wrap gap-1.5 border-t border-slate-100">
              {quickReplies.map((r) => (
                <button
                  key={r}
                  onClick={() => send(r)}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-600 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all"
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 pb-4 pt-2 bg-white">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  send(input)
                }}
                className="flex items-center gap-2 bg-slate-100 rounded-xl border border-slate-200 px-3.5 py-2.5"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t('chat_input_placeholder')}
                  className="flex-1 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 outline-none"
                />
                <button
                  type="submit"
                  className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center hover:bg-blue-700 transition-colors"
                  aria-label={t('chat_send')}
                >
                  <Send className="w-3 h-3 text-white" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="relative w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/30 hover:bg-primary/90 transition-colors"
        aria-label={t('chat_open')}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-6 h-6 text-primary-foreground" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Bot className="w-6 h-6 text-primary-foreground" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        <motion.div
          animate={{ scale: [1, 1.6, 1.6], opacity: [0.5, 0, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute inset-0 rounded-2xl bg-primary"
        />
      </motion.button>
    </div>
  )
}
