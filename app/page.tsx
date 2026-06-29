import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/sections/hero'
import { AboutSection } from '@/components/sections/about'
import { DestinationsPreviewSection } from '@/components/sections/destinations-preview'
import { HowItWorksSection } from '@/components/sections/how-it-works'
import { AIPreviewSection } from '@/components/sections/ai-preview'
import { TestimonialsSection } from '@/components/sections/testimonials'
import { CTASection } from '@/components/sections/cta'
import { Footer } from '@/components/footer'
import { ChatWidget } from '@/components/chat-widget'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <DestinationsPreviewSection />
        <HowItWorksSection />
        <AIPreviewSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  )
}
