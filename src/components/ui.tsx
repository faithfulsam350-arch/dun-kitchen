import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getDish } from '../data/menu'
import { naira } from '../lib/format'
import type { Line } from '../state/cart'

export const btn = {
  base: 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[.74rem] font-bold uppercase tracking-[.12em] transition duration-200 hover:-translate-y-0.5 sm:px-6 sm:text-[.8rem]',
  dark: 'bg-aubergine text-cream hover:bg-chartreuse hover:text-aubergine',
  light: 'bg-chartreuse text-aubergine hover:bg-white',
}

/** Scroll to a section on the home page, navigating there first if needed. */
export function useGoToSection() {
  const nav = useNavigate()
  const loc = useLocation()
  return (id: string) => {
    if (loc.pathname === '/') document.getElementById(id)?.scrollIntoView()
    else nav('/', { state: { scroll: id } })
  }
}

export function SectionLink({ to, className, children, onClick }: { to: string; className?: string; children: ReactNode; onClick?: () => void }) {
  const go = useGoToSection()
  return (
    <a href="#/" className={className} onClick={(e) => { e.preventDefault(); onClick?.(); go(to) }}>
      {children}
    </a>
  )
}

/** Lets a mouse drag a horizontally scrolling row (touch already scrolls natively). */
export function useDragScroll(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let down = false, sx = 0, sl = 0, moved = 0
    const pd = (e: PointerEvent) => { if (e.pointerType !== 'mouse' || e.button) return; down = true; moved = 0; sx = e.clientX; sl = el.scrollLeft; el.style.scrollSnapType = 'none' }
    const pm = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx)); el.scrollLeft = sl - dx }
    const pu = () => { if (down) { down = false; el.style.scrollSnapType = '' } }
    const click = (e: MouseEvent) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0 } }
    el.addEventListener('pointerdown', pd)
    window.addEventListener('pointermove', pm)
    window.addEventListener('pointerup', pu)
    el.addEventListener('click', click, true)
    return () => { el.removeEventListener('pointerdown', pd); window.removeEventListener('pointermove', pm); window.removeEventListener('pointerup', pu); el.removeEventListener('click', click, true) }
  }, [ref])
}

/** Portion and add-ons for a cart line, one per row with prices. */
export function LineDetails({ line, tone }: { line: Line; tone: 'dark' | 'light' }) {
  const d = getDish(line.dishId)
  if (!d) return null
  const portionPrice = d.portions.find((p) => p.label === line.portion)?.price ?? 0
  return (
    <ul className={`grid gap-1 text-[.86rem] ${tone === 'dark' ? 'text-stone' : 'text-[#4d3d4a]'}`}>
      <li className="flex justify-between gap-4"><span>{line.portion}</span>{portionPrice > 0 && <i className="not-italic">+{naira(portionPrice)}</i>}</li>
      {line.addOns.map((a) => (
        <li key={a} className="flex justify-between gap-4">
          <span>+ {a}</span>
          <i className="not-italic">{naira(d.addOns.find((x) => x.label === a)?.price ?? 0)}</i>
        </li>
      ))}
    </ul>
  )
}

/** Shows a prepared WhatsApp message with a copy button (fallback when WhatsApp can't open). */
export function MessageBox({ title, message, tone = 'light' }: { title: string; message: string; tone?: 'light' | 'dark' }) {
  const btnRef = useRef<HTMLButtonElement>(null)
  const copy = async () => {
    try { await navigator.clipboard.writeText(message); if (btnRef.current) btnRef.current.textContent = 'COPIED ✓' }
    catch { if (btnRef.current) btnRef.current.textContent = 'SELECT AND COPY' }
  }
  return (
    <div role="status" className={`my-4 rounded-[18px] border-2 border-dashed p-4 ${tone === 'dark' ? 'border-stone text-cream' : 'border-aubergine text-aubergine'}`}>
      <b className="mb-2 block">{title}</b>
      <pre className="mb-3 whitespace-pre-wrap font-[inherit] text-[.92rem]">{message}</pre>
      <button ref={btnRef} type="button" onClick={copy} className="rounded-full border border-current px-4 py-2 text-[.72rem] font-medium tracking-[.12em]">COPY MESSAGE</button>
    </div>
  )
}

export const Chip = ({ children, checked, ...rest }: { children: ReactNode; checked?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className="relative block">
    <input className="peer absolute size-px opacity-0" checked={checked} {...rest} />
    <span className="inline-block cursor-pointer rounded-full border-2 border-aubergine px-4 py-2 text-[.85rem] font-bold transition peer-checked:bg-aubergine peer-checked:text-chartreuse peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-aubergine">
      {children}
    </span>
  </label>
)
