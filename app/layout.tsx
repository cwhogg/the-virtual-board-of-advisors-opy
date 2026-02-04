import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap'
})

export const metadata: Metadata = {
  title: {
    default: 'Sage Sessions - Expert voices between coaching calls',
    template: '%s | Sage Sessions'
  },
  description: 'AI coaching companion providing voice conversations with thought leader personas for growth-oriented professionals seeking support between coaching sessions.',
  keywords: [
    'between coaching sessions support',
    'AI coaching companion',
    'voice-based reflection app',
    'coaching accountability between sessions',
    'multi-advisor consultation AI',
    'thought leader AI personas',
    'coaching momentum maintenance',
    'framework application coaching tool'
  ],
  authors: [{ name: 'Sage Sessions' }],
  creator: 'Sage Sessions',
  publisher: 'Sage Sessions',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sagesessions.com',
    title: 'Sage Sessions - Expert voices between coaching calls',
    description: 'AI coaching companion providing voice conversations with thought leader personas for growth-oriented professionals seeking support between coaching sessions.',
    siteName: 'Sage Sessions',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sage Sessions - Expert voices between coaching calls',
    description: 'AI coaching companion providing voice conversations with thought leader personas for growth-oriented professionals seeking support between coaching sessions.',
    creator: '@sagesessions',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: '#6366F1',
  manifest: '/manifest.json'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body bg-background text-text-primary antialiased">
        {children}
      </body>
    </html>
  )
}