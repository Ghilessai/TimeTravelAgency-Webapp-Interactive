import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { LanguageProvider } from '@/lib/i18n'
import { HashScroll } from '@/components/hash-scroll'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'TimeTravelAgency — Travel Through Time',
  description:
    "Experience history like never before with immersive temporal journeys. Book your time travel experience with the world's first AI-powered temporal agency.",
  generator: 'v0.app',
  keywords: ['time travel', 'temporal journeys', 'historical experiences', 'luxury travel'],
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <LanguageProvider>
          <HashScroll />
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
