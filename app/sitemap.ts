import type { MetadataRoute } from 'next'
import { business } from '@/src/config/business'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!business.siteUrl) return []
  return ['', '/privacy-policy', '/terms-and-conditions'].map((path) => ({
    url: `${business.siteUrl.replace(/\/$/, '')}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.5,
  }))
}
