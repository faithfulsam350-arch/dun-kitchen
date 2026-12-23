import { useEffect, useRef, useState } from 'react'
import jollof from '../../assets/images/jollof.webp'
import suya from '../../assets/images/suya.webp'
import dodo from '../../assets/images/dodo.webp'
import plantain from '../../assets/images/plantain.webp'
import sauce from '../../assets/images/pepper-sauce.webp'
import chicken from '../../assets/images/chicken.webp'
import { clamp } from '../../lib/format'
import { btn, SectionLink } from '../ui'

const MSG = 'Hi DÚN, I’d like to order:\n1× Party Jollof\nLarge · plantain, sauce, chicken'
const TEXT = [
  ['Pick your food.', 'Browse the menu and choose what you’re craving.'],
  ['Make it yours.', 'Portions and add-ons, right on the plate.'],
  ['Send your order.', 'One structured message. That’s it.'],
  ['Eat.', 'Good food. No long story.'],
]
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2)
const F = (a: number, b: number, p: number) => ease(clamp((p - a) / (b - a)))
const place = (el: HTMLElement | null, x: number, y: number, sc: number, rot: number, op: number) => {
  if (!el) return
  el.style.transform = `translate(calc(-50% + ${x}%),calc(-50% + ${y}%)) scale(${sc}) rotate(${rot}deg)`
  el.style.opacity = String(op)
}
const shadow = '[filter:drop-shadow(0_24px_26px_rgba(33,31,32,.4))]'

/** A scroll-driven scene: pick a dish, add extras, send the order, eat. */
export default function HowItWorks() {
  const sec = useRef<HTMLElement>(null)
  const sticky = useRef<HTMLDivElement>(null)
  const r = { os: useRef<HTMLImageElement>(null), od: useRef<HTMLImageElement>(null), jg: useRef<HTMLDivElement>(null), a1: useRef<HTMLImageElement>(null), a2: useRef<HTMLImageElement>(null), a3: useRef<HTMLImageElement>(null), ph: useRef<HTMLDivElement>(null), msg: useRef<HTMLDivElement>(null), rp: useRef<HTMLDivElement>(null), st: useRef<HTMLDivElement>(null) }
  const [step, setStep] = useState(0)
  const [reduced, setReduced] = useState(false)
  const stepRef = useRef(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const upd = (p: number) => {
      const e = F(0, 0.1, p), c = F(0.16, 0.26, p), L = F(0.5, 0.58, p), L2 = F(0.76, 0.84, p), pb = L * (1 - L2)
      place(r.os.current, 45 + 120 * c, 260 * (1 - e) - 35 * (1 - c), 0.8, 10 + 18 * (1 - e), e * (1 - c))
      place(r.od.current, 50 + 120 * c, 260 * (1 - e) + 55 * (1 - c), 0.8, -8 - 18 * (1 - e), e * (1 - c))
      place(r.jg.current, -55 * (1 - c) - 45 * pb, 260 * (1 - e) - 10 * (1 - c), (0.85 + 0.15 * c) * (1 + 0.12 * F(0.44, 0.5, p)) * (1 - 0.38 * pb), -14 * (1 - c) + 40 * (1 - e), e)
      const t1 = F(0.27, 0.34, p), t2 = F(0.33, 0.4, p), t3 = F(0.39, 0.46, p)
      const fly = (el: HTMLElement | null, x: number, y: number, rot: number, t: number) => { if (el) { el.style.transform = `translate(${x * (1 - t)}%,${y * (1 - t)}%) rotate(${rot * (1 - t)}deg)`; el.style.opacity = String(t) } }
      fly(r.a1.current, 150, 0, 60, t1); fly(r.a2.current, -150, 60, -60, t2); fly(r.a3.current, 60, -160, 40, t3)
      const g = F(0.5, 0.58, p), ex = F(0.76, 0.84, p)
      place(r.ph.current, 62, 130 * (1 - g) + 130 * ex, 1, 0, g * (1 - ex))
      const n = Math.floor(F(0.56, 0.68, p) * MSG.length)
      if (r.msg.current) { r.msg.current.textContent = MSG.slice(0, n); r.msg.current.style.display = n ? '' : 'none' }
      if (r.rp.current) r.rp.current.style.opacity = String(F(0.7, 0.74, p))
      if (r.st.current) r.st.current.style.opacity = String(F(0.84, 0.9, p))
      const s = Math.min(3, Math.floor(p * 4))
      if (s !== stepRef.current) { stepRef.current = s; setStep(s) }
    }
    if (reduce) { setReduced(true); upd(1); return }
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const s = sec.current, k = sticky.current
        if (!s || !k) return
        const top = parseFloat(getComputedStyle(k).top) || 0
        const total = s.offsetHeight - k.offsetHeight
        upd(total > 0 ? clamp((top - s.getBoundingClientRect().top) / total) : 0)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const abs = 'absolute left-1/2 top-1/2 opacity-0 will-change-transform'
  return (
    <section ref={sec} id="how" className={`relative -mt-[var(--rad)] rounded-t-[var(--rad)] bg-cream ${reduced ? 'h-auto' : 'h-[430svh]'}`}>
      <div ref={sticky} className={`grid content-start gap-2 overflow-hidden px-5 pt-[22px] lg:grid-cols-[5fr_7fr] lg:content-center lg:items-center lg:gap-8 lg:px-14 ${reduced ? 'min-h-[80svh] py-10' : 'sticky top-[calc(68px+env(safe-area-inset-top,0px))] h-[calc(100svh-68px-env(safe-area-inset-top,0px))]'}`}>
        <div key={step} className="animate-rise">
          <span className="text-[.82rem] font-bold tracking-[.16em]">HOW IT WORKS</span>
          <h2 className="mb-3 mt-2 text-[clamp(1.8rem,8vw,2.4rem)] leading-[1.08] lg:my-3 lg:text-[clamp(1.8rem,3.2vw,2.8rem)]">{TEXT[step][0]}</h2>
          <p className="mb-3 max-w-[32ch] lg:mb-5">{TEXT[step][1]}</p>
          {step === 3 && <SectionLink to="menu" className={`${btn.base} ${btn.dark}`}>ORDER NOW <span aria-hidden>↗</span></SectionLink>}
        </div>

        <div role="img" aria-label="Animation: pick a dish, add extras, send the order, then eat" className="relative aspect-square w-[min(100%,calc(100svh-300px))] self-center justify-self-center lg:w-[min(100%,calc(100svh-120px))]">
          <img ref={r.os} src={suya} alt="" className={`${abs} w-[56%] lg:w-[48%] ${shadow}`} />
          <img ref={r.od} src={dodo} alt="" className={`${abs} w-[56%] lg:w-[48%] ${shadow}`} />
          <div ref={r.jg} className={`${abs} aspect-square w-[56%] lg:w-[48%]`}>
            <img src={jollof} alt="" className={`absolute inset-0 size-full ${shadow}`} />
            <img ref={r.a1} src={plantain} alt="" className={`absolute left-[6%] top-[60%] w-[40%] opacity-0 ${shadow}`} />
            <img ref={r.a2} src={sauce} alt="" className={`absolute bottom-[2%] right-0 w-[34%] opacity-0 ${shadow}`} />
            <img ref={r.a3} src={chicken} alt="" className={`absolute -right-[6%] -top-[2%] w-[48%] opacity-0 ${shadow}`} />
            <div ref={r.st} className="pointer-events-none absolute inset-x-[22%] -top-[6%] flex h-[40%] justify-around opacity-0">
              {[0, 1.4, 2.8].map((d) => <span key={d} style={{ animationDelay: `${d}s` }} className="h-full w-[10%] animate-steam rounded-full bg-white/60 blur-md" />)}
            </div>
          </div>

          {/* Phone mock-up. Sizes use container units (cqw) so everything scales with the phone. */}
          <div ref={r.ph} className={`${abs} @container h-[88%] w-[46%] rounded-[13%/5.8%] bg-[#17101a] shadow-[0_30px_50px_rgba(33,31,32,.35),inset_0_0_0_1px_#4a3a49] lg:w-[40%]`}>
            <div className="absolute inset-[2.4cqw] flex flex-col overflow-hidden rounded-[11cqw] bg-[#EFE7DA] text-ink">
              <i className="absolute left-1/2 top-[2.2cqw] z-10 h-[6cqw] w-[24cqw] -translate-x-1/2 rounded-full bg-[#0e090f]" />
              <div className="bg-aubergine text-cream">
                <div className="flex h-[10.5cqw] items-center justify-between px-[7cqw] pt-[3.4cqw] text-[3.8cqw] font-bold">
                  <span>9:41</span>
                  <span className="flex items-center gap-[1.4cqw] [&>svg]:h-[3cqw] [&>svg]:w-auto [&>svg]:fill-current" aria-hidden>
                    <svg viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx=".8" /><rect x="4.7" y="5" width="3" height="6" rx=".8" /><rect x="9.4" y="2.5" width="3" height="8.5" rx=".8" /><rect x="14" y="0" width="3" height="11" rx=".8" /></svg>
                    <svg viewBox="0 0 16 11"><path d="M8 9.5l1.6-1.8a2.3 2.3 0 00-3.2 0L8 9.5zM3.8 5.3l1.2 1.3a4.2 4.2 0 016 0l1.2-1.3a6 6 0 00-8.4 0zM.9 2.4l1.2 1.3a8.3 8.3 0 0111.8 0l1.2-1.3a10 10 0 00-14.2 0z" /></svg>
                    <svg viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="currentColor" /><rect x="2" y="2" width="16" height="8" rx="1.8" /><rect x="23" y="4" width="1.6" height="4" rx=".8" /></svg>
                  </span>
                </div>
                <div className="flex items-center gap-[2.6cqw] px-[4cqw] pb-[3.4cqw] pt-[3cqw]">
                  <i className="grid size-[8.5cqw] place-items-center rounded-full bg-chartreuse font-display text-[4cqw] font-extrabold not-italic text-aubergine">D</i>
                  <span><b className="block text-[4.2cqw] leading-tight">DÚN Kitchen</b><small className="text-[3cqw] text-chartreuse">online</small></span>
                </div>
              </div>
              <div className="flex min-h-0 flex-1 flex-col justify-end gap-[2.4cqw] overflow-hidden p-[3cqw]">
                <div ref={r.msg} className="ml-auto max-w-[92%] whitespace-pre-line break-words rounded-[3.6cqw_3.6cqw_1cqw_3.6cqw] bg-chartreuse px-[3cqw] py-[2.4cqw] text-[4.3cqw] font-medium leading-[1.3] text-aubergine" />
                <div ref={r.rp} className="mr-auto max-w-[92%] rounded-[3.6cqw_3.6cqw_3.6cqw_1cqw] bg-white px-[3cqw] py-[2.4cqw] text-[4.3cqw] leading-[1.3] opacity-0">Order sent. We’ll take it from here.</div>
              </div>
              <div className="flex items-center gap-[2cqw] px-[3cqw] pb-[4cqw] pt-[2cqw]">
                <span className="flex-1 rounded-full bg-white px-[3.5cqw] py-[2.2cqw] text-[3.8cqw] text-[#8a7f8a]">Message</span>
                <i className="size-[8cqw] rounded-full bg-aubergine" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
