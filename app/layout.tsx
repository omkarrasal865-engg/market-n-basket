import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappFloat } from '@/components/whatsapp-float'
import { business } from '@/src/config/business'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })

export const metadata: Metadata = {
  metadataBase: business.siteUrl ? new URL(business.siteUrl) : undefined,
  title: 'Market N Basket | Supermarket & Grocery Store in Latur',
  description: 'Market N Basket is your neighbourhood supermarket in Latur, offering groceries, daily essentials, household products, exciting offers and home delivery through two convenient store locations.',
  applicationName: business.brand,
  openGraph: {
    title: 'Market N Basket | Supermarket & Grocery Store in Latur',
    description: 'Your everyday needs, all in one basket. Visit our two convenient stores in Latur.',
    images: business.siteUrl ? [`${business.siteUrl}/market-basket-hero.png`] : undefined,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Market N Basket | Supermarket & Grocery Store in Latur',
    description: 'Your everyday needs, all in one basket. Visit our two convenient stores in Latur.',
    images: business.siteUrl ? [`${business.siteUrl}/market-basket-hero.png`] : undefined,
  },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#166534',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${inter.variable} ${jakarta.variable} font-sans antialiased`}><SiteHeader />{children}<SiteFooter /><WhatsappFloat />{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
