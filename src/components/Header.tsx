import { Link } from 'react-router-dom'
import { useCart } from '../state/cart'
import { SectionLink } from './ui'

export default function Header() {
  const { count, openDrawer, drawerOpen } = useCart()
  const link = 'relative py-2 hover:text-chartreuse'
  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-20 flex h-[68px] items-center justify-between bg-aubergine px-4 text-cream sm:px-5 lg:px-14">
      <Link to="/" aria-label="DÚN Kitchen home" className="flex-none whitespace-nowrap font-display text-[clamp(1.2rem,6vw,1.7rem)] font-extrabold tracking-tight">
        DÚN<i className="ml-[.05em] inline-block size-[.3em] rounded-full bg-chartreuse" />
      </Link>
      <nav aria-label="Main" className="flex items-center gap-2.5 text-[.62rem] font-medium tracking-[.04em] min-[360px]:gap-3 min-[360px]:text-[.66rem] min-[420px]:gap-4 min-[420px]:text-[.72rem] sm:gap-8 sm:text-[.78rem] sm:tracking-[.12em]">
        <SectionLink to="menu" className={link}>MENU</SectionLink>
        <SectionLink to="catering" className={link}>CATERING</SectionLink>
        <Link to="/about" className={link}>ABOUT</Link>
        <button id="cart-button" type="button" onClick={openDrawer} aria-controls="cart" aria-expanded={drawerOpen} className={link + ' tracking-[inherit]'}>
          CART
          <span key={count} className="ml-1.5 inline-grid animate-pop size-[1.6em] min-w-[1.6em] place-items-center rounded-full bg-chartreuse text-[.9em] font-bold text-aubergine">{count}</span>
        </button>
      </nav>
    </header>
  )
}
