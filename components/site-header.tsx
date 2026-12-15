'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, MessageCircle, X } from 'lucide-react'
import { business, whatsappLink } from '@/src/config/business'

const links = [
  ['About Us', '#about'],
  ['Categories', '#categories'],
  ['Offers', '#offers'],
  ['Our Stores', '#stores'],
  ['Contact Us', '#contact'],
]

const generalMessage = 'Hello Market N Basket! I would like to know more about your products and services.'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
const [activeSection, setActiveSection] = useState('#home')
const pathname = usePathname()

useEffect(() => {
  if (pathname !== '/') {
    setActiveSection('')
    return
  }

  const updateActiveSection = () => {
    setActiveSection(window.location.hash || '#home')
  }

  updateActiveSection()

  window.addEventListener('hashchange', updateActiveSection)

  return () => {
    window.removeEventListener(
      'hashchange',
      updateActiveSection
    )
  }
}, [pathname])

const handleNavigation = (section: string) => {
  setActiveSection(section)
  setOpen(false)
}

  return (
    <>
      <div className="topbar">
        <div className="shell topbar-inner">
          <span className="announcement-copy">Your Everyday Shopping Destination in Latur</span>
          <div className="announcement-details">
            <span>Open daily · 9 AM – 10 PM</span>
            <span className="announcement-divider" aria-hidden="true" />
            <span>Free Home delivery available</span>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="shell nav-inner">
          <Link href="/" className="brand" aria-label="Market N Basket home" onClick={() => setOpen(false)}>
            <span className="brand-logo-crop"><Image src={business.logoPath} alt="" fill priority sizes="68px" className="brand-logo-icon" /></span>
            <span className="brand-copy"><strong><i>10G</i> Market <i>N</i> Basket</strong><small>GROCERIES · ESSENTIALS · LATUR</small></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
                <Link
                  href="/#home"
                  aria-current={
                    activeSection === '#home' ? 'page' : undefined
                  }
                  onClick={() => handleNavigation('#home')}
                >
                  Home
                </Link>
              
                {links.map(([label, href]) => (
                  <Link
                    href={`/${href}`}
                    key={href}
                    aria-current={
                      activeSection === href ? 'location' : undefined
                    }
                    onClick={() => handleNavigation(href)}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            
          <a className="button button-whatsapp nav-cta" href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer">
            <MessageCircle size={17} aria-hidden="true" /> WhatsApp us
          </a>
          <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        {open && (
  <nav
    id="mobile-navigation"
    className="mobile-nav"
    aria-label="Mobile navigation"
  >
    <Link
      href="/#home"
      aria-current={
        activeSection === '#home' ? 'page' : undefined
      }
      onClick={() => handleNavigation('#home')}
    >
      Home
    </Link>

    {links.map(([label, href]) => (
      <Link
        href={`/${href}`}
        key={href}
        aria-current={
          activeSection === href ? 'location' : undefined
        }
        onClick={() => handleNavigation(href)}
      >
        {label}
      </Link>
    ))}

    <a
      className="mobile-whatsapp"
      href={whatsappLink(generalMessage)}
      target="_blank"
      rel="noreferrer"
      onClick={() => setOpen(false)}
    >
      <MessageCircle size={17} />
      Chat with us on WhatsApp
    </a>
  </nav>
)}
      </header>
    </>
  )
}
