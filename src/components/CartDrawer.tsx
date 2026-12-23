import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { naira } from '../lib/format'
import { estimate } from '../lib/delivery'
import { useCart } from '../state/cart'
import { btn, LineDetails } from './ui'

export default function CartDrawer() {
  const { lines, subtotal, inc, dec, clear, drawerOpen, closeDrawer } = useCart()
  const panel = useRef<HTMLElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const [confirm, setConfirm] = useState(false)

  useEffect(() => { if (drawerOpen) closeBtn.current?.focus(); else setConfirm(false) }, [drawerOpen])
  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeDrawer(); return }
      if (e.key !== 'Tab' || !panel.current) return
      const f = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href],button,input,textarea,select')).filter((x) => !(x as HTMLButtonElement).disabled && x.offsetParent !== null)
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawerOpen, closeDrawer])

  const onClear = () => {
    if (confirm) { clear(); setConfirm(false); closeBtn.current?.focus() }
    else { setConfirm(true); window.setTimeout(() => setConfirm(false), 3000) }
  }

  return (
    <>
      <div onClick={() => closeDrawer()} className={`fixed inset-0 z-40 bg-ink/55 transition-opacity duration-300 ${drawerOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />
      <aside
        ref={panel} id="cart" role="dialog" aria-modal="true" aria-label="Your cart" aria-hidden={!drawerOpen} inert={!drawerOpen}
        className={`fixed inset-y-0 right-0 z-[41] flex w-[min(420px,100%)] flex-col gap-6 overflow-y-auto rounded-l-[var(--rad)] bg-aubergine px-7 pb-7 pt-[calc(24px+env(safe-area-inset-top,0px))] text-cream transition-transform duration-[450ms] ease-[cubic-bezier(.2,.8,.2,1)] ${drawerOpen ? 'translate-x-0' : 'translate-x-[102%]'}`}
      >
        <header className="flex items-center justify-between">
          <h2 className="text-[1.6rem]">Your food, your call.</h2>
          <button ref={closeBtn} type="button" onClick={() => closeDrawer()} className="rounded-full border border-stone px-4 py-2 text-[.72rem] tracking-[.12em]">CLOSE</button>
        </header>

        {lines.length === 0 ? (
          <p className="my-auto text-[1.05rem] text-stone">Nothing here yet. Pick something good.</p>
        ) : (
          <>
            <div>
              {lines.map((l, i) => (
                <div key={l.key} className="grid gap-2 border-b border-[#54404f] py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <b>{l.name}</b>
                    <span className="whitespace-nowrap font-bold">{naira(l.unit * l.qty)}</span>
                  </div>
                  <LineDetails line={l} tone="dark" />
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => dec(i)} aria-label={`Remove one ${l.name}`} className="size-8 rounded-full border border-stone">−</button>
                    <span aria-live="polite">{l.qty}</span>
                    <button type="button" onClick={() => inc(i)} aria-label={`Add one ${l.name}`} className="size-8 rounded-full border border-stone">+</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-auto pt-4">
              <div className="mb-1 flex justify-between text-[1.2rem]"><span>Subtotal</span><b>{naira(subtotal)}</b></div>
              <p className="mb-4 text-[.85rem] text-stone">Estimated delivery: {estimate(lines)}. Delivery fee is confirmed when you send your order.</p>
              <Link to="/checkout" onClick={() => closeDrawer(false)} className={`${btn.base} ${btn.light}`}>CHECKOUT <span aria-hidden>↗</span></Link>
              <button type="button" onClick={onClear} className="ml-4 text-[.82rem] text-stone underline underline-offset-4">{confirm ? 'Tap again to clear' : 'Clear cart'}</button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
