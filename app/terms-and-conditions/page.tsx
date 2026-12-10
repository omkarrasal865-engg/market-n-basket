import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Terms & Conditions | Market N Basket',
  description: 'Read the terms and conditions for the Market N Basket website and customer information in Latur, Maharashtra.',
  robots: { index: true, follow: true },
}

export default function TermsPage() {
  return <LegalPage type="terms" />
}
