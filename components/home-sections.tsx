import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, Clock3, HeartHandshake, MapPin, MessageCircle, Phone, ShoppingBasket, Sparkles, Truck } from 'lucide-react'
import { business, mapsLink, whatsappLink } from '@/src/config/business'

const serviceBenefits = [
  { icon: BadgeCheck, label: 'Quality Products' },
  { icon: Sparkles, label: 'Everyday Value' },
  { icon: Truck, label: 'Free Home Delivery' },
  { icon: MapPin, label: 'Three Convenient Stores' },
  { icon: HeartHandshake, label: 'Friendly Customer Service' },
]
const messages = {
  general: 'Hello Market N Basket! I would like to know more about your products and services.',
  products: 'Hello Market N Basket! I have a question about your products.',
  delivery: 'Hello Market N Basket! I would like to enquire about home delivery.',
  offers: 'Hello Market N Basket! Please share your latest offers and promotions.',
}

function SectionHeading({ title, text, kicker }: { title: string; text?: string; kicker?: string }) {
  return <div className="section-heading">
    {kicker && <span className="section-kicker">{kicker}</span>}
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>
}

function HeroSection() {
  return <section className="hero" id="home">
    <div className="hero-media"><Image src="/hero_banner.png" alt= " Packaged groceries and everyday essentials arranged for Market N Basket " fill priority sizes="100vw" className="hero-image" /></div>
    <div className="hero-wash" aria-hidden="true" />
    <div className="shell hero-inner">
      <div className="hero-copy">
        <span className="hero-kicker">WELCOME TO MARKET N BASKET</span>
        <h1>Everything You Need.<br /><span>All in One Basket.</span></h1>
        <p>Discover quality groceries, everyday essentials and convenient shopping at your neighbourhood supermarket in Latur.</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="#categories">Explore Categories <ArrowRight size={18} /></Link>
          <a className="button button-light-outline" href={whatsappLink(messages.general)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Shop via WhatsApp</a>
        </div>
        <div className="hero-subline"><span className="hero-subline-mark" />Three Stores. Everyday Essentials. Free Home Delivery.</div>
      </div>
    </div>
    <a className="hero-scroll" href="#benefits" aria-label="Scroll to shopping benefits"><ArrowDownRight size={19} /></a>
  </section>
}

function BenefitsStrip() {
  return <section className="benefits-strip" id="benefits" aria-label="Shopping benefits">
    <div className="shell benefits-inner">{serviceBenefits.map(({ icon: Icon, label }) => <div className="benefit-item" key={label}><Icon size={20} strokeWidth={1.8} aria-hidden="true" /><span>{label}</span></div>)}</div>
  </section>
}

function CategoriesSection() {
  return <section className="categories-section section-pad" id="categories">
    <div className="shell">
      <SectionHeading title="Shop by Category" text="Everything your home needs, all in one place." kicker="THE EVERYDAY SHOP" />
      <div className="category-grid">{business.categories.map((category) => <a className="category-item" href={whatsappLink(`${messages.products} I am interested in ${category.name}.`)} target="_blank" rel="noreferrer" key={category.name}>
        <span className="category-image-wrap"><Image src={category.image} alt={category.alt} fill sizes="(max-width: 560px) 38vw, (max-width: 900px) 22vw, 13vw" className="category-image" /></span>
        <span className="category-name">{category.name}<ArrowUpRight size={14} aria-hidden="true" /></span>
      </a>)}</div>
      <a className="text-link categories-link" href={whatsappLink(messages.products)} target="_blank" rel="noreferrer">Ask us about our range <ArrowRight size={16} /></a>
    </div>
  </section>
}

function OffersSection() {
  const [feature, ...sideOffers] = business.offers
  return <section className="offers-section section-pad" id="offers">
    <div className="shell">
      <div className="offers-topline"><SectionHeading title="Good things for your everyday." text="Ask our team on WhatsApp about current in-store promotions." kicker="A LITTLE SOMETHING EXTRA" /><a className="button button-orange-outline" href={whatsappLink(messages.offers)} target="_blank" rel="noreferrer">Discover our latest offers <ArrowRight size={17} /></a></div>
      <div className="offer-editorial">
        <a className="offer-feature" href={whatsappLink(messages.offers)} target="_blank" rel="noreferrer">
          <Image src={feature.image} alt={feature.alt} fill sizes="(max-width: 760px) 100vw, 58vw" className="offer-photo" />
          <span className="offer-caption"><span className="offer-kicker">MARKET N BASKET · EVERYDAY</span><strong>{feature.title}</strong><span className="offer-link">Ask us on WhatsApp <ArrowUpRight size={17} /></span></span>
        </a>
        <div className="offer-side">{sideOffers.map((offer, index) => <a className={`offer-small offer-small-${index + 1}`} href={whatsappLink(messages.offers)} target="_blank" rel="noreferrer" key={offer.title}>
          <Image src={offer.image} alt={offer.alt} fill sizes="(max-width: 760px) 100vw, 40vw" className="offer-photo" />
          <span className="offer-small-wash" aria-hidden="true" />
          <span className="offer-small-caption"><strong>{offer.title}</strong><span>Enquire for details <ArrowUpRight size={15} /></span></span>
        </a>)}</div>
      </div>
      <p className="offers-note">No offers are listed here. Contact us on WhatsApp to discover our latest promotions.</p>
    </div>
  </section>
}

function AboutSection() {
  return <section className="about-section section-pad" id="about">
    <div className="shell about-grid">
      <div className="about-image-wrap"><Image src="/aabout_us.jpg" alt= " Packaged groceries and pantry staples arranged in a shopping basket " fill sizes="(max-width: 760px) 100vw, 48vw" className="about-image" /><span className="about-image-label">GOOD FOOD. EVERYDAY LIFE.</span></div>
      <div className="about-copy"><span className="section-kicker">A LOCAL STORY, SINCE 2023</span><h2>Your Trusted Neighbourhood Supermarket</h2><p>Market N Basket brings groceries, daily essentials, household products and personal care together for families across Latur.</p><p>With three convenient locations, a welcoming shopping experience and Free home delivery available, we make it easier to take care of everyday needs.</p><Link href="#stores" className="text-link">Meet us in Latur <ArrowRight size={16} /></Link></div>
    </div>
  </section>
}

function DeliverySection() {
  return <section className="delivery-section" id="delivery">
    <div className="delivery-banner">
      <Image src="/market-basket-delivery.png" alt= " Paper grocery bags filled with packaged groceries and daily essentials " fill sizes="100vw" className="delivery-photo" />
      <div className="delivery-wash" aria-hidden="true" />
      <div className="shell delivery-content"><span className="delivery-kicker"><ShoppingBasket size={17} /> YOUR EVERYDAY, MADE EASIER</span><h2>Your Everyday Essentials,<br />Delivered to Your Doorstep.</h2><p>Send us your grocery requirements on WhatsApp and enjoy convenient Free home delivery from Market N Basket.</p><a className="button button-dark-orange" href={whatsappLink(messages.delivery)} target="_blank" rel="noreferrer">Order on WhatsApp <ArrowRight size={18} /></a><small>Availability and delivery charges can be confirmed through WhatsApp.</small></div>
    </div>
  </section>
}

function StoresSection() {
  return <section className="stores-section section-pad" id="stores">
    <div className="shell">
      <div className="stores-heading"><SectionHeading title="Three Stores. One Trusted Brand." text="Visit us in Latur. All three stores welcome you daily from 9 AM to 10 PM." kicker="COME BY, WE’RE HERE" /><span className="stores-count">03 <small>LOCATIONS<br />IN LATUR</small></span></div>
      <div className="store-list">{business.branches.map((branch, index) => <article className="store-row" key={branch.name}>
        <span className="store-number">0{index + 1}</span>
        <div className="store-main"><span className="store-label">MARKET N BASKET</span><h3>{branch.name}</h3><p><MapPin size={16} />{branch.address}</p></div>
        <div className="store-hours"><Clock3 size={16} /><span>Open daily<strong>9:00 AM – 10:00 PM</strong></span></div>
        <div className="store-actions"><a className="store-directions" href={mapsLink(branch.mapQuery)} target="_blank" rel="noreferrer">Get Directions <ArrowUpRight size={17} /></a><a className="store-call" href={`tel:${business.phone}`} aria-label={`Call Market N Basket ${branch.name}`}><Phone size={16} /></a></div>
      </article>)}</div>
    </div>
  </section>
}

function ContactSection() {
  return <section className="contact-section section-pad" id="contact">
    <div className="shell contact-grid"><div className="contact-intro"><span className="section-kicker">WE’RE JUST A MESSAGE AWAY</span><h2>Need a hand with your everyday shop?</h2><p>Talk to our team about products, store details or home delivery.</p><a className="button button-primary" href={whatsappLink(messages.general)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp us</a></div>
      <div className="contact-information"><div><span>CALL</span><a href={`tel:${business.phone}`}>{business.phoneDisplay}</a></div><div><span>WHATSAPP</span><a href={whatsappLink(messages.general)} target="_blank" rel="noreferrer">{business.whatsappDisplay}</a></div><div><span>EMAIL</span><a href={`mailto:${business.email}`}>{business.email}</a></div><div><span>STORE HOURS</span><strong>Daily · 9 AM – 10 PM</strong></div><div className="contact-registered"><span>REGISTERED BUSINESS</span><strong>{business.registeredName}</strong><small>{business.location}</small></div></div>
    </div>
  </section>
}

export function HomeSections() {
  return <><HeroSection /><BenefitsStrip /><CategoriesSection /><OffersSection /><AboutSection /><DeliverySection /><StoresSection /><ContactSection /></>
}
