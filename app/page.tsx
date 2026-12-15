import type { Metadata } from 'next'
import { HomeSections } from '@/components/home-sections'
import { business } from '@/src/config/business'

export const metadata: Metadata = {
  title: 'Market N Basket | Supermarket & Grocery Store in Latur',
  description: 'Market N Basket is your neighbourhood supermarket in Latur, offering groceries, daily essentials, household products, exciting offers and Free home delivery through three convenient store locations.',
  openGraph: {
    title: 'Market N Basket | Supermarket & Grocery Store in Latur',
    description: 'Your everyday needs, all in one basket. Visit our three convenient stores in Latur.',
    images: business.siteUrl ? [`${business.siteUrl}/market-basket-hero.png`] : undefined,
    type: 'website',
  },
  alternates: business.siteUrl ? { canonical: business.siteUrl } : undefined,
}

const structuredData = business.branches.map((branch) => ({
  '@context': 'https://schema.org',
  '@type': 'GroceryStore',
  name: business.brand,
  legalName: business.registeredName,
  telephone: business.phone,
  email: business.email,
  image: business.siteUrl ? `${business.siteUrl}/market-basket-hero.png` : undefined,
  address: {
    '@type': 'PostalAddress',
    streetAddress: branch.address,
    addressLocality: 'Latur',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Su 09:00-22:00',
  foundingDate: String(business.established),
  url: business.siteUrl || undefined,
}))

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <main><HomeSections /></main>
  </>
}
