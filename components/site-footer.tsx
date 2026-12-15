import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { business, mapsLink } from '@/src/config/business'

export function SiteFooter() {
  const socials = [
    { label: 'Instagram', url: business.social.instagram },
    { label: 'Facebook', url: business.social.facebook },
  ].filter((item) => item.url)

  return <footer className="site-footer">
    <div className="shell footer-grid">
      <div className="footer-brand-block">
        <Link href="/" className="brand footer-brand" aria-label="Market N Basket home"><Image src={business.logoPath} alt="Market N Basket Mart official logo" width={110} height={112} className="brand-logo footer-brand-logo" /></Link>
        <p>Your neighbourhood supermarket for groceries, everyday essentials and more. Serving Latur with three convenient locations and Free home delivery available.</p>
        <div className="social-links">{socials.map(({ label, url }) => <a href={url} key={label} aria-label={label} target="_blank" rel="noreferrer"><span>{label}</span><ArrowUpRight size={14} /></a>)}</div>
      </div>
      <div><h3>Explore</h3><ul><li><Link href="/#about">About us</Link></li><li><Link href="/#categories">Categories</Link></li><li><Link href="/#offers">Offers</Link></li><li><Link href="/#stores">Our stores</Link></li><li><Link href="/#contact">Contact</Link></li></ul></div>
      <div><h3>Visit us</h3>{business.branches.map((branch) => <a className="footer-address" key={branch.name} href={mapsLink(branch.mapQuery)} target="_blank" rel="noreferrer"><MapPin size={16} /><span><strong>{branch.name}</strong><br />{branch.address}</span><ArrowUpRight size={14} /></a>)}</div>
      <div><h3>Get in touch</h3><a className="footer-contact" href={`tel:${business.phone}`}><Phone size={16} />{business.phoneDisplay}</a><a className="footer-contact" href={`mailto:${business.email}`}>{business.email}</a><p className="footer-hours">Open daily<br />9:00 AM – 10:00 PM</p></div>
    </div>
    <div className="shell footer-bottom"><span>© {new Date().getFullYear()} {business.registeredName}. All rights reserved.</span><div><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-and-conditions">Terms &amp; Conditions</Link></div></div>
  </footer>
}
