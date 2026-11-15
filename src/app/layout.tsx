import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'
import { GalleryProvider } from '@/context/GalleryContext'

const playfair = Playfair_Display({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://spicehomevn.netlify.app'),
  title: 'SpiceHome Homestay — Phú Nhuận, Sài Gòn',
  description:
    'Homestay ấm cúng giữa lòng Phú Nhuận, TP. Hồ Chí Minh. Cozy and authentic homestay in the heart of Phú Nhuận, Ho Chi Minh City.',
  keywords: ['homestay', 'saigon', 'ho chi minh city', 'phu nhuan', 'spicehome', 'vietnam'],
  openGraph: {
    title: 'SpiceHome Homestay',
    description: 'Cozy authentic homestay in Phú Nhuận, Saigon',
    type: 'website',
    url: 'https://spicehomevn.netlify.app',
    siteName: 'SpiceHome Homestay',
    locale: 'vi_VN',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SpiceHome Homestay — Khu vực chung, Phú Nhuận, Sài Gòn',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpiceHome Homestay',
    description: 'Cozy authentic homestay in Phú Nhuận, Saigon',
    images: ['/images/og-image.jpg'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover', // lets the lightbox and booking bar respect the notch / home bar
  themeColor: '#1A1A18',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-inter antialiased">
        <LanguageProvider>
          <GalleryProvider>
            {children}
          </GalleryProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
