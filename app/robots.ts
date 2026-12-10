import type { MetadataRoute } from 'next'
import { business } from '@/src/config/business'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = business.siteUrl || undefined
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: baseUrl ? `${baseUrl}/sitemap.xml` : undefined,
    host: baseUrl,
  }
}
