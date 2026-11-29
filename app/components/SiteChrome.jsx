import Link from 'next/link';
import { ArrowUpRight, Instagram, MessageCircle, Phone } from 'lucide-react';

export const whatsappLink = 'https://wa.me/916281501880?text=Hello%2C%20I%27d%20like%20a%20quotation%20for%20Sri%20Sai%20Kiran%20envelopes.';

export function SiteHeader(){
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" href="/"><span className="brand-mark" aria-hidden="true">श्री</span><span><strong>Sri Sai Kiran</strong><small>Envelope Makers</small></span></Link>
    <nav className="desktop-nav" aria-label="Primary navigation"><Link href="/products/">Products</Link><Link href="/about/">Our story</Link><Link href="/customisation/">Customisation</Link><Link href="/gallery/">Gallery</Link><Link href="/faq/">FAQ</Link><Link href="/contact/">Contact</Link></nav>
    <a className="header-cta" href={whatsappLink} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16}/></a>
    <details className="mobile-nav"><summary>Menu</summary><div><Link href="/products/">Products</Link><Link href="/about/">Our story</Link><Link href="/customisation/">Customisation</Link><Link href="/gallery/">Gallery</Link><Link href="/faq/">FAQ</Link><Link href="/contact/">Contact</Link></div></details>
  </div></header>
}

export function SiteFooter(){
  return <footer className="site-footer"><div className="footer-grid">
    <div><div className="brand footer-brand"><span className="brand-mark">श्री</span><span><strong>Sri Sai Kiran</strong><small>Envelope Makers</small></span></div><p>Paper envelopes made with patience in India — for weddings, work and every thoughtful exchange.</p></div>
    <div><h4>Explore</h4><Link href="/products/">Product catalogue</Link><Link href="/customisation/">Customisation</Link><Link href="/gallery/">Gallery</Link><Link href="/faq/">FAQ & delivery</Link></div>
    <div><h4>Speak to us</h4><a href="tel:+916281501880"><Phone size={15}/> +91 62815 01880</a><a href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp enquiry</a><span>Quotation on request · India-wide dispatch</span></div>
  </div><div className="footer-bottom"><span>© 2026 Sri Sai Kiran Envelope Makers</span><span>Made for Indian paper traditions</span><Instagram size={17} aria-label="Instagram"/></div></footer>
}

export const WhatsAppButton=()=> <a className="whatsapp-float" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp"><MessageCircle size={22}/><span>WhatsApp us</span></a>;
