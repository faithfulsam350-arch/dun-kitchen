import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { DISHES, unitPrice, type Dish } from '../../data/menu'
import { clamp, naira } from '../../lib/format'
import { buzz, flyToCart } from '../../lib/fly'
import { useCart } from '../../state/cart'
import { useDragScroll } from '../ui'
import jollof from '../../assets/images/jollof.webp'
import egusi from '../../assets/images/egusi.webp'
import suya from '../../assets/images/suya.webp'
import platter from '../../assets/images/dodo-suya-platter.webp'
import spread from '../../assets/images/sunday-spread.webp'

const FILTERS = [
  { label: 'All', img: '' },
  { label: 'Bestsellers', img: jollof },
  { label: 'Rice', img: jollof },
  { label: 'Swallow', img: egusi },
  { label: 'Proteins', img: suya },
  { label: 'Platters', img: platter },
  { label: 'Meal Packages', img: spread },
]
const TONES = [
  'bg-aubergine text-cream hover:[&_.add]:bg-chartreuse',
  'bg-chartreuse text-aubergine',
  'bg-stone text-aubergine',
]

function QuickAdd({ dish }: { dish: Dish }) {
  const { add } = useCart()
  const [done, setDone] = useState(false)
  return (
    <button
      type="button" aria-label={`Add ${dish.name} to cart`}
      onClick={(e) => { flyToCart(e.currentTarget.closest('article')?.querySelector('img') ?? null); buzz(); add(dish, dish.portions[0].label, [], 1); setDone(true); window.setTimeout(() => setDone(false), 1200) }}
      className="add rounded-full border-2 border-current px-[1.1em] py-[.55em] text-[.7rem] font-bold tracking-[.12em] transition hover:bg-aubergine hover:text-cream"
    >
      {done ? 'ADDED ✓' : 'ADD +'}
    </button>
  )
}

function DishCard({ dish, index }: { dish: Dish; index: number }) {
  const tilt = (index * 37) % 60 - 20
  return (
    <article className={`group relative w-[var(--w)] opacity-[calc(.8+var(--focus,1)*.2)] transition-opacity duration-200 flex-none snap-start rounded-[var(--rad)] px-4 pb-[18px] pt-[calc(var(--w)*.56+12px)] md:px-[22px] md:pb-5 md:pt-[calc(var(--w)*.58+14px)] ${TONES[index % 3]} ${index % 2 ? 'mt-[26px] md:mt-11' : ''}`}>
      <Link to={`/dish/${dish.id}`} aria-label={`View ${dish.name}`} tabIndex={-1}>
        <img
          src={dish.img} alt="" loading="lazy" style={{ '--r': `${tilt}deg` } as React.CSSProperties}
          className="absolute left-1/2 top-0 w-[104%] select-none [filter:drop-shadow(0_24px_24px_rgba(0,0,0,.35))] [translate:-50%_calc(-48%-var(--focus,0)*5%)] [rotate:calc(var(--r)+var(--roll,0deg))] [scale:calc(1+var(--focus,0)*.05)] transition-[translate,rotate,scale] duration-200 ease-out [@media(hover:hover)]:duration-500 [@media(hover:hover)]:group-hover:[translate:-50%_-52%] [@media(hover:hover)]:group-hover:[rotate:calc(var(--r)+14deg)] [@media(hover:hover)]:group-hover:[scale:1.04] [@media(hover:none)]:group-active:[scale:.93]"
          draggable={false}
        />
      </Link>
      {dish.bestseller && <small className="mb-1 block text-[.62rem] font-bold tracking-[.16em] opacity-85">BESTSELLER</small>}
      <h3 className="mb-1 text-[1.02rem] leading-tight md:text-[1.15rem]"><Link to={`/dish/${dish.id}`}>{dish.name}</Link></h3>
      <p className="mb-2 line-clamp-2 text-[.88rem] leading-[1.4]">{dish.short}</p>
      <p className="mb-2.5 text-[.9rem] font-bold">From {naira(unitPrice(dish, dish.portions[0].label, []))}</p>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <QuickAdd dish={dish} />
        <Link to={`/dish/${dish.id}`} aria-label={`Details for ${dish.name}`} className="text-[.72rem] font-bold tracking-[.12em] underline underline-offset-4">DETAILS →</Link>
      </div>
    </article>
  )
}

export default function Menu() {
  const [filter, setFilter] = useState('All')
  const rail = useRef<HTMLDivElement>(null)
  useDragScroll(rail)
  const shown = DISHES.filter((d) => filter === 'All' || (filter === 'Bestsellers' ? d.bestseller : d.category === filter))
  const step = (dir: number) => {
    const c = rail.current?.querySelector('article')
    rail.current?.scrollBy({ left: dir * ((c?.clientWidth ?? 280) + 30), behavior: 'smooth' })
  }

  // Touch screens have no hover, so the plates roll as the row scrolls and the dish nearest the centre lifts.
  useEffect(() => {
    const el = rail.current
    if (!el || !window.matchMedia('(hover: none)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const mid = window.innerWidth / 2
      el.querySelectorAll<HTMLElement>('article').forEach((a) => {
        const r = a.getBoundingClientRect()
        const d = (r.left + r.width / 2 - mid) / window.innerWidth
        a.style.setProperty('--roll', clamp(d * 60, -30, 30) + 'deg')
        a.style.setProperty('--focus', String(clamp(1 - Math.abs(d) * 1.6)))
      })
    }
    const request = () => { if (!raf) raf = requestAnimationFrame(update) }
    el.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    update()
    return () => { el.removeEventListener('scroll', request); window.removeEventListener('resize', request); cancelAnimationFrame(raf) }
  }, [filter])

  const choose = (f: string) => { setFilter(f); if (rail.current) rail.current.scrollLeft = 0 }

  return (
    <section id="menu" className="relative -mt-[var(--rad)] rounded-t-[var(--rad)] bg-cream pb-[clamp(70px,9vw,120px)] pt-[clamp(70px,9vw,130px)]">
      <div className="flex flex-wrap items-end justify-between gap-8 px-5 lg:px-14">
        <div>
          <h2 className="text-[clamp(1.8rem,8vw,2.4rem)] leading-[1.08] lg:text-[clamp(2rem,3.8vw,3.2rem)]">What’s cooking?</h2>
          <p className="mt-2">Find your next favourite.</p>
        </div>
        <div className="flex gap-2.5 [@media(hover:none)]:hidden">
          {[['←', -1, 'Previous dishes'], ['→', 1, 'Next dishes']].map(([t, d, l]) => (
            <button key={l as string} type="button" aria-label={l as string} onClick={() => step(d as number)} className="size-12 rounded-full border-2 border-aubergine text-xl transition hover:bg-aubergine hover:text-cream">{t}</button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="Filter menu by category" className="flex gap-2.5 overflow-x-auto px-5 pt-7 [scrollbar-width:none] lg:flex-wrap lg:px-14">
        {FILTERS.map((f) => (
          <button key={f.label} type="button" aria-pressed={filter === f.label} onClick={() => choose(f.label)}
            className={`flex flex-none items-center rounded-full border-2 border-aubergine text-[.75rem] font-bold uppercase tracking-[.12em] transition ${f.img ? 'py-[.45em] pl-[.5em] pr-[1.1em]' : 'px-5 py-[.6em]'} ${filter === f.label ? 'bg-aubergine text-cream' : 'hover:bg-aubergine/10'}`}>
            {f.img && <img src={f.img} alt="" className="mr-2.5 size-9" />}
            {f.label}
          </button>
        ))}
      </div>

      <div
        ref={rail} role="region" aria-label="Menu dishes" tabIndex={0}
        className="flex snap-x snap-proximity scroll-pl-5 gap-3.5 overflow-x-auto px-5 pb-10 pt-[calc(var(--w)*.52+12px)] [--w:54vw] [scrollbar-width:none] [@media(hover:hover)]:cursor-grab [@media(hover:hover)]:select-none md:gap-[30px] md:[--w:clamp(260px,26vw,340px)] lg:scroll-pl-14 lg:px-14"
      >
        {shown.map((d, i) => <DishCard key={d.id + filter} dish={d} index={i} />)}
      </div>
    </section>
  )
}
