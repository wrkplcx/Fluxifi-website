import type { Metadata, Viewport } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { SmoothScroll } from '@/components/austere/smooth-scroll'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Fluxifi | Forward deployed engineers for AV and IT',
  description: 'We run your AV and IT projects, build one system of record, and own the outcome.',
  openGraph: {
    siteName: 'Fluxifi',
    type: 'website',
    title: 'Fluxifi | Forward deployed engineers for AV and IT',
    description: 'We run your AV and IT projects, build one system of record, and own the outcome.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fluxifi | Forward deployed engineers for AV and IT',
    description: 'We run your AV and IT projects, build one system of record, and own the outcome.',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(min-width: 1024px)').matches)document.documentElement.classList.add('motion-ok')}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://calendly.com" />
        {/* Apollo tracking script */}
        <Script
          id="apollo-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,o.onload=function(){window.trackingFunctions.onLoad({appId:"68b0a17a43b2e1001d94bb3c"})},document.head.appendChild(o)}initApollo();`
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}>
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
