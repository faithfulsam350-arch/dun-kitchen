import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Header from './components/Header'
import { useCart } from './state/cart'
import Home from './pages/Home'
import DishPage from './pages/DishPage'
import Checkout from './pages/Checkout'
import OrderSent from './pages/OrderSent'
import About from './pages/About'
import Legal from './pages/Legal'

export default function App() {
  const { drawerOpen, liveMessage } = useCart()
  const loc = useLocation()

  // New page: scroll to the top (or to the requested section) and move focus to the page heading.
  useEffect(() => {
    const target = (loc.state as { scroll?: string } | null)?.scroll
    if (target) { window.setTimeout(() => document.getElementById(target)?.scrollIntoView(), 60); return }
    window.scrollTo(0, 0)
    if (loc.pathname !== '/') {
      const h1 = document.querySelector<HTMLElement>('main h1')
      if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }) }
    }
  }, [loc.pathname, loc.state])

  return (
    <>
      <div inert={drawerOpen}>
        <a href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById('main'); m?.setAttribute('tabindex', '-1'); m?.focus() }}
           className="absolute -top-20 left-3 z-[100] rounded-full bg-chartreuse px-4 py-2.5 font-bold text-aubergine focus:top-3">Skip to content</a>
        <Header />
        <main id="main" className="outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dish/:id" element={<DishPage />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-sent" element={<OrderSent />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Legal />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <CartDrawer />
      <div role="status" aria-live="polite" className="sr-only">{liveMessage}</div>
    </>
  )
}
