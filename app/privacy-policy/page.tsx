import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Privacy Policy | Market N Basket',
  description: 'Read the privacy policy for 10G Market N Basket Mart, serving customers in Latur, Maharashtra.',
  robots: { index: true, follow: true },
}

export default function PrivacyPolicyPage() {
  return <LegalPage type="privacy" />
}
