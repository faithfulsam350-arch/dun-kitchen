import { useState } from 'react'
import jollof from '../../assets/images/jollof.webp'
import { DELIVERY, FAQ, REVIEWS } from '../../data/content'
import { btn, SectionLink } from '../ui'

const sheet = 'relative -mt-[var(--rad)] rounded-t-[var(--rad)]'
const h2 = 'text-[clamp(1.8rem,8vw,2.4rem)] leading-[1.08] lg:text-[clamp(2rem,3.8vw,3.2rem)]'
const label = 'text-[.82rem] font-bold tracking-[.16em]'

export function Delivery() {
  return (
    <section id="delivery" className={`${sheet} grid gap-8 bg-stone px-5 pb-[clamp(90px,9vw,130px)] pt-[clamp(70px,9vw,130px)] text-aubergine lg:grid-cols-12 lg:gap-14 lg:px-14`}>
      <div className="lg:col-span-4">
        <span className={`${label} text-[#4d3d4a]`}>DELIVERY</span>
        <h2 className={`${h2} my-4`}>Delivery, explained.</h2>
      </div>
      <dl className="lg:col-span-7 lg:col-start-6">
        {DELIVERY.map((x, i) => (
          <div key={x.t} className={`grid gap-4 border-t-2 border-aubergine py-5 sm:grid-cols-[1fr_2fr] ${i === DELIVERY.length - 1 ? 'border-b-2' : ''}`}>
            <dt className="font-display text-[1.05rem] font-extrabold">{x.t}</dt>
            <dd className="max-w-[44ch]">{x.d}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Faq() {
  return (
    <section id="faq" className={`${sheet} grid gap-8 bg-cream px-5 pb-[clamp(90px,9vw,130px)] pt-[clamp(70px,9vw,130px)] lg:grid-cols-12 lg:gap-14 lg:px-14`}>
      <div className="lg:col-span-4">
        <span className={`${label} text-muted`}>FAQ</span>
        <h2 className={`${h2} my-4`}>Frequently asked questions.</h2>
      </div>
      <div className="lg:col-span-7 lg:col-start-6">
        {FAQ.map((x, i) => (
          <details key={x.q} className={`group border-t-2 border-aubergine py-5 ${i === FAQ.length - 1 ? 'border-b-2' : ''}`}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[clamp(1rem,1.5vw,1.15rem)] font-extrabold">
              {x.q}<span aria-hidden className="text-2xl leading-none group-open:hidden">+</span><span aria-hidden className="hidden text-2xl leading-none group-open:inline">−</span>
            </summary>
            <p className="mt-3 max-w-[56ch]">{x.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Reviews() {
  const [i, setI] = useState(0)
  const go = (d: number) => setI((i + d + REVIEWS.length) % REVIEWS.length)
  return (
    <section id="love" className={`${sheet} bg-aubergine px-5 pb-[clamp(90px,9vw,130px)] pt-[clamp(80px,11vw,150px)] text-cream lg:px-14`}>
      <span className={`${label} text-chartreuse`}>WHAT PEOPLE SAY</span>
      <div key={i} aria-live="polite" className="animate-rise">
        <blockquote className="my-6 min-h-[4.4em] max-w-[30ch] font-display text-[clamp(1.3rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-tight">“{REVIEWS[i].q}”</blockquote>
        <cite className="mb-6 block text-[.8rem] font-bold not-italic tracking-[.14em] text-chartreuse">{REVIEWS[i].by.toUpperCase()}</cite>
      </div>
      <div className="flex gap-2.5">
        <button type="button" onClick={() => go(-1)} className="rounded-full border border-stone px-4 py-2 text-[.72rem] tracking-[.12em]">← PREV</button>
        <button type="button" onClick={() => go(1)} className="rounded-full border border-stone px-4 py-2 text-[.72rem] tracking-[.12em]">NEXT →</button>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className={`${sheet} flex flex-col items-start overflow-hidden bg-chartreuse px-5 pb-[calc(var(--rad)+24px)] pt-[clamp(90px,13vw,190px)] text-aubergine lg:px-14 lg:pb-[clamp(90px,13vw,190px)]`}>
      <h2 className="relative z-[2] mb-8 text-[clamp(1.9rem,3.6vw,3rem)] uppercase leading-[1.1]">Hungry yet?<br />Good.</h2>
      <SectionLink to="menu" className={`${btn.base} ${btn.dark} relative z-[2]`}>ORDER NOW <span aria-hidden>↗</span></SectionLink>
      <img src={jollof} alt="" aria-hidden className="order-3 -mr-[8vw] mb-[-22vw] mt-6 w-[84vw] self-end rotate-[-12deg] [filter:drop-shadow(0_30px_40px_rgba(33,31,32,.4))] lg:absolute lg:right-[-14vw] lg:top-1/2 lg:m-0 lg:w-[min(62vw,95svh)] lg:-translate-y-1/2 lg:-rotate-[16deg]" />
    </section>
  )
}

