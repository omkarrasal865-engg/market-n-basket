'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, MessageCircle, X } from 'lucide-react'
import { business, whatsappLink } from '@/src/config/business'

const links = [
  ['About Us', '#about'],
  ['Categories', '#categories'],
  ['Offers', '#offers'],
  ['Our Stores', '#stores'],
  ['Contact Us', '#contact'],
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="topbar">
        <div className="shell topbar-inner">
          <span>Serving Latur since {business.established}</span>
          <span className="topbar-detail">Open daily · 9 AM – 10 PM</span>
          <span className="topbar-detail">Home delivery available</span>
          <a href={`tel:${business.phone}`}>Call {business.phoneDisplay}</a>
        </div>
      </div>
      <header className="site-header">
        <div className="shell nav-inner">
          <Link href="/" className="brand" aria-label="Market N Basket home" onClick={() => setOpen(false)}>
            <span className="brand-mark" aria-hidden="true">M<span>N</span>B</span>
            <span className="brand-copy"><strong>{business.brand}</strong><small>YOUR EVERYDAY BASKET</small></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/">Home</Link>
            {links.map(([label, href]) => <Link href={`/${href}`} key={href}>{label}</Link>)}
          </nav>
          <a className="button button-whatsapp nav-cta" href={whatsappLink('Hello Market N Basket! I would like to know more about your products and services.')} target="_blank" rel="noreferrer">
            <MessageCircle size={17} aria-hidden="true" /> WhatsApp us
          </a>
          <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          {links.map(([label, href]) => <Link href={`/${href}`} key={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <a href={whatsappLink('Hello Market N Basket! I would like to know more about your products and services.')} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Chat with us on WhatsApp</a>
        </nav>}
      </header>
    </>
  )
}
