import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Dr. Nouriel Roubini - Biography',
    template: '%s | Dr. Nouriel Roubini'
  },
  description: 'Dr. Nouriel Roubini is one of the world\'s most influential economists and thought leaders, captivating audiences with his sharp insights and unrivaled ability to forecast global trends.',
  keywords: [
    'Nouriel Roubini',
    'economist',
    'global economics',
    'financial crisis',
    'economic forecasting',
    'thought leader',
    'speaker',
    'academic',
    'financial markets'
  ],
  authors: [{ name: 'Dr. Nouriel Roubini' }],
  creator: 'Dr. Nouriel Roubini',
  publisher: 'Dr. Nouriel Roubini',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://nourielroubini.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nourielroubini.com',
    title: 'Dr. Nouriel Roubini - Biography',
    description: 'Dr. Nouriel Roubini is one of the world\'s most influential economists and thought leaders, captivating audiences with his sharp insights and unrivaled ability to forecast global trends.',
    siteName: 'Dr. Nouriel Roubini',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Dr. Nouriel Roubini - Economist and Thought Leader',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Nouriel Roubini - Biography',
    description: 'Dr. Nouriel Roubini is one of the world\'s most influential economists and thought leaders.',
    images: ['/og-image.jpg'],
    creator: '@Nouriel',
  },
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
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}