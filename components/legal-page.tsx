import Link from 'next/link'
import { ArrowLeft, Mail, Phone } from 'lucide-react'
import { business } from '@/src/config/business'

const privacySections = [
  ['Introduction', 'This Privacy Policy explains how 10G Market N Basket Mart (Market N Basket) handles information customers may choose to share when contacting or interacting with our supermarket.'],
  ['Scope of this policy', 'This policy covers enquiries made through our website contact links, phone, email, WhatsApp and conversations relating to our stores and services.'],
  ['Information customers may provide', 'Customers may voluntarily provide details such as their name, phone number, delivery address and order requirements when communicating with the business. Please share only information needed for your enquiry or request.'],
  ['Contact information and customer enquiries', 'If you contact us, we may use the contact details and information you provide to respond to your enquiry, provide requested details and communicate about your request.'],
  ['Order and home delivery information', 'When discussing a possible order or home delivery, customers may provide order requirements and a delivery address. Product availability, delivery arrangements and any applicable charges should be confirmed directly with the supermarket.'],
  ['WhatsApp communication', 'If you contact us through WhatsApp, your communication is also subject to WhatsApp’s own terms and privacy practices. We use the information you choose to send to respond to your request.'],
  ['Customer consent and promotional communication', 'We will send promotional WhatsApp messages only where appropriate consent has been obtained. Providing information for a customer enquiry does not by itself mean you have agreed to promotional messages.'],
  ['Opting out of promotional messages', 'You may opt out of promotional communication at any time by replying STOP or contacting us using the details below.'],
  ['Information sharing', 'We do not describe or promise specific information-sharing practices beyond what is necessary to address a request. Please contact us if you have questions about how information related to your enquiry is handled.'],
  ['Data security and retention', 'We take reasonable care with information received through customer communications. We do not make claims here about particular security systems or fixed retention periods.'],
  ['Customer privacy rights', 'For questions about information you have shared, or to request that we review or update it, contact us using the business email or phone number below.'],
  ['Third-party services', 'Our website may link to third-party services such as WhatsApp and Google Maps. Their services are governed by their own terms and privacy policies.'],
  ['Changes to this policy', 'We may update this policy from time to time. The current version will be available on this page.'],
]

const termsSections = [
  ['Introduction', 'These Terms & Conditions apply to your use of the Market N Basket informational website. By using this website, you agree to use it lawfully and respectfully.'],
  ['Business information', `${business.brand} is the customer-facing brand of ${business.registeredName}, a supermarket and retail business located in Latur, Maharashtra, India.`],
  ['Website usage', 'Website information is provided to help customers learn about the supermarket, its product categories, locations and contact options. You may not misuse the website or interfere with its availability.'],
  ['Product availability and pricing', 'Product selection, availability and pricing may vary by store and may change. Please contact or visit the supermarket to confirm current details.'],
  ['Offers and promotions', 'Offers and promotions, when available, are subject to confirmation by the supermarket. No discount, price or validity period is promised on this website unless expressly stated.'],
  ['WhatsApp enquiries', 'WhatsApp links on this website open a conversation with the business. Sending an enquiry does not itself constitute confirmation of an order.'],
  ['Home delivery and order confirmation', 'Home delivery availability, product availability, delivery arrangements and any charges should be confirmed with the supermarket. An order is confirmed only after details have been agreed directly with the business.'],
  ['Returns and refunds', 'Please contact the supermarket to confirm applicable return, exchange or refund conditions for a particular purchase. This website does not establish a return period or refund guarantee.'],
  ['Intellectual property', 'Website text, design and brand references are provided for the business. Do not reproduce or use business materials in a way that misrepresents the business or without appropriate permission.'],
  ['Third-party links', 'Links to third-party websites are provided for convenience. Market N Basket is not responsible for the content or policies of external services.'],
  ['Limitation of liability', 'We aim to keep website information useful and current but do not guarantee it is complete or error-free. Please confirm important product, price and service details directly with the supermarket.'],
  ['Applicable Indian law', 'These terms are intended to be read in accordance with applicable laws of India.'],
  ['Changes to these terms', 'We may revise these terms from time to time. The current version will be available on this page.'],
]

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy'
  const sections = isPrivacy ? privacySections : termsSections
  return <main className="legal-main"><div className="legal-top"><div className="shell"><Link className="legal-back" href="/"><ArrowLeft size={16} /> Back to Market N Basket</Link><span className="eyebrow">{business.registeredName}</span><h1>{isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}</h1><p>{business.brand} · Latur, Maharashtra</p></div></div><div className="shell legal-layout"><article className="legal-content"><p className="legal-updated">Business information and policy details are maintained for customer reference. Please contact us if you have any questions.</p>{sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}<section><h2>Contact information</h2><p>For questions about this {isPrivacy ? 'Privacy Policy or information you have shared' : 'Terms & Conditions'}, contact {business.registeredName}.</p><div className="legal-contacts"><a href={`mailto:${business.email}`}><Mail size={17} />{business.email}</a><a href={`tel:${business.phone}`}><Phone size={17} />{business.phoneDisplay}</a></div></section></article><aside className="legal-aside"><span className="eyebrow">NEED TO REACH US?</span><h2>We’re happy to help.</h2><p>Contact our team for questions about this policy or your customer enquiry.</p><a href={`mailto:${business.email}`}>{business.email}</a><a href={`tel:${business.phone}`}>{business.phoneDisplay}</a></aside></div></main>
}
