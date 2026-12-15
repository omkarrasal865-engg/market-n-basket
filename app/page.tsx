
import type { Metadata } from 'next'
import { HomeSections } from '@/components/home-sections'
import { business, mapsLink } from '@/src/config/business'

const siteUrl = business.siteUrl.replace(/\/+$/, '')

const title = 'Market N Basket Mart | Supermarket in Latur'

const description =
  'Shop groceries, packaged foods, dairy products, household essentials, personal care and stationery at Market N Basket Mart. Visit our Katpur Road, Ausa Road and Kokate Nagar branches in Latur. Home delivery available.'

export const metadata: Metadata = {
  title: {
    absolute: title,
  },

  description,

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: 'Market N Basket Mart',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${siteUrl}/market-basket-campaign.png`,
        alt: 'Market N Basket Mart - Supermarket in Latur',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${siteUrl}/market-basket-campaign.png`],
  },
}

const structuredData = {
  '@context': 'https://schema.org',

  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: business.brand,
      legalName: business.registeredName,
      alternateName: 'Market N Basket Mart',
      url: siteUrl,
      logo: `${siteUrl}${business.logoPath}`,
      telephone: business.phone,
      email: business.email,
      foundingDate: String(business.established),
    },

    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Market N Basket Mart',
      alternateName: business.brand,
      inLanguage: 'en-IN',
      publisher: {
        '@id': `${siteUrl}/#organization`,
      },
    },

    ...business.branches.map((branch) => ({
      '@type': 'GroceryStore',

      '@id': `${siteUrl}/#store-${branch.name
        .toLowerCase()
        .replace(/\s+/g, '-')}`,

      name: business.brand,

      description: `Market N Basket supermarket located at ${branch.name}, Latur, Maharashtra.`,

      url: siteUrl,

      telephone: business.phone,

      email: business.email,

      logo: `${siteUrl}${business.logoPath}`,

      ...(branch.image
        ? { image: new URL(branch.image, siteUrl).href }
        : {}),

      parentOrganization: {
        '@id': `${siteUrl}/#organization`,
      },

      address: {
        '@type': 'PostalAddress',
        streetAddress: branch.address,
        addressLocality: 'Latur',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },

      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '22:00',
      },

      hasMap: mapsLink(branch.mapQuery),
    })),
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />

      <main>
        <HomeSections />
      </main>
    </>
  )
}
