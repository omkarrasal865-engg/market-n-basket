import { MessageCircle } from 'lucide-react'
import { business, whatsappLink } from '@/src/config/business'

export function WhatsappFloat() {
  return <a className="whatsapp-float" href={whatsappLink('Hello Market N Basket! I would like to know more about your products and services.')} target="_blank" rel="noreferrer" aria-label={`Chat with Market N Basket on WhatsApp at ${business.whatsappDisplay}`}>
    <span className="whatsapp-tooltip">Chat with us</span><MessageCircle size={25} aria-hidden="true" />
  </a>
}
