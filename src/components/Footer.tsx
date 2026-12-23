import { Link } from 'react-router-dom'
import { BRAND } from '../config'
import { useCart } from '../state/cart'
import { SectionLink } from './ui'

export default function Footer() {
  const { openDrawer } = useCart()
  const a = 'hover:text-chartreuse'
  return (
    <footer className="relative -mt-[var(--rad)] grid grid-cols-2 gap-8 rounded-t-[var(--rad)] bg-aubergine px-5 pb-[calc(36px+env(safe-area-inset-bottom,0px))] pt-[60px] text-cream lg:grid-cols-[2fr_1fr_1fr] lg:px-14">
      <div className="col-span-2 lg:col-span-1">
        <Link to="/" className="font-display text-[2rem] font-extrabold">DÚN<i className="ml-[.05em] inline-block size-[.3em] rounded-full bg-chartreuse" /></Link>
        <p className="mt-2 text-stone">{BRAND.tagline}</p>
      </div>
      <ul className="grid gap-2 text-[.9rem]">
        <li><SectionLink to="menu" className={a}>Menu</SectionLink></li>
        <li><SectionLink to="catering" className={a}>Catering</SectionLink></li>
        <li><SectionLink to="how" className={a}>How it works</SectionLink></li>
        <li><SectionLink to="delivery" className={a}>Delivery</SectionLink></li>
        <li><SectionLink to="faq" className={a}>FAQs</SectionLink></li>
      </ul>
      <ul className="grid content-start gap-2 text-[.9rem]">
        <li><Link to="/about" className={a}>About</Link></li>
        <li><Link to="/privacy" className={a}>Privacy and terms</Link></li>
        <li><button type="button" onClick={openDrawer} className={a}>Cart</button></li>
      </ul>
      <small className="col-span-full border-t border-[#54404f] pt-5 text-[.7rem] tracking-[.1em] text-stone">© {BRAND.year} DÚN KITCHEN</small>
    </footer>
  )
}
