
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappFloat } from '@/components/whatsapp-float'
import { business } from '@/src/config/business'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),

  title: {
    default: 'Market N Basket Mart | Supermarket in Latur',
    template: '%s | Market N Basket Mart',
  },

  description:
    'Shop groceries, packaged foods, dairy products, household essentials, personal care and stationery at Market N Basket Mart in Latur. Visit our three branches or contact us for home delivery.',

  applicationName: 'Market N Basket Mart',

  authors: [{ name: business.registeredName }],

  creator: business.registeredName,

  publisher: business.registeredName,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    title: 'Market N Basket Mart | Supermarket in Latur',
    description:
      'Your everyday needs, all in one basket. Shop at our three supermarket branches in Latur.',
    siteName: 'Market N Basket Mart',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/market-basket-campaign.png',
        alt: 'Market N Basket Mart - Supermarket in Latur',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Market N Basket Mart | Supermarket in Latur',
    description:
      'Groceries, household essentials and everyday savings across three branches in Latur.',
    images: ['/market-basket-campaign.png'],
  },

  icons: {
    icon: business.logoPath,
    apple: business.logoPath,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#F97316',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${inter.variable} ${manrope.variable} font-sans antialiased`}
      >
        <SiteHeader />

        {children}

        <SiteFooter />

        <WhatsappFloat />

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
