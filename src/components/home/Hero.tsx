import { useEffect, useRef, type CSSProperties } from 'react'
import heroPlate from '../../assets/images/hero-plate.webp'
import { clamp } from '../../lib/format'
import { btn, SectionLink } from '../ui'

type TagProps = { text: string; m: [string, string]; d: [string, string] }

/** A label pinned to the plate rim. It travels with the plate but stays upright. */
function Tag({ text, m, d }: TagProps) {
  const vars = { '--lm': m[0], '--tm': m[1], '--l': d[0], '--t': d[1] } as CSSProperties
  return (
    <span
      aria-hidden="true"
      style={vars}
      className="absolute left-[var(--lm)] top-[var(--tm)] origin-left whitespace-nowrap rounded-full bg-chartreuse/70 py-[.2em] pl-[.55em] pr-[.7em] text-[.6rem] font-semibold text-aubergine opacity-[var(--ta,1)] shadow-[0_3px_12px_rgba(0,0,0,.22)] backdrop-blur-[3px] [transform:translateY(-50%)_rotate(calc(var(--rot,0deg)*-1))] sm:left-[var(--l)] sm:top-[var(--t)] sm:text-[.66rem]"
    >
      <i className="mr-[.45em] inline-block size-[.5em] rounded-full bg-aubergine align-middle" />
      {text}
    </span>
  )
}

export default function Hero() {
  const box = useRef<HTMLDivElement>(null)
  const wrap = useRef<HTMLDivElement>(null)

  // Plate turns and rises a little as you scroll; labels fade only once the plate is leaving the screen.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onScroll = () => {
      const w = wrap.current, b = box.current
      if (!w || !b) return
      const r = reduce ? 0 : window.scrollY * 0.06
      w.style.transform = reduce ? '' : `translateY(${-window.scrollY * 0.05}px) rotate(${r}deg)`
      w.style.setProperty('--rot', r + 'deg')
      w.style.setProperty('--ta', String(clamp((b.getBoundingClientRect().bottom - 90) / (window.innerHeight * 0.3))))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="relative flex flex-col overflow-hidden bg-aubergine px-5 pb-10 pt-6 text-cream lg:min-h-[calc(100svh-68px)] lg:flex-row lg:items-center lg:px-14 lg:py-0">
      <div aria-hidden className="pointer-events-none absolute bottom-[-12vw] right-1/2 aspect-square w-[110vw] translate-x-1/2 bg-[radial-gradient(closest-side,rgba(217,237,101,.28),transparent)] lg:bottom-auto lg:right-[-10vw] lg:top-1/2 lg:w-[min(100svh,75vw)] lg:-translate-y-1/2 lg:translate-x-0" />

      <div className="relative z-10 order-1 max-w-[560px] animate-rise lg:max-w-[min(560px,46vw)]">
        <h1 className="text-[clamp(2.2rem,9.5vw,3.6rem)] font-bold uppercase leading-none lg:text-[clamp(2.5rem,5.6vw,5rem)]">
          Good food.<br />No long<br />
          <span className="-ml-[.14em] bg-chartreuse px-[.14em] text-aubergine">story.</span>
        </h1>
        <p className="mb-8 mt-5 max-w-[36ch] text-base text-[#e3dacb] lg:mt-6 lg:text-[1.1rem]">
          Smoky jollof, glazed grilled chicken, sweet dodo. Made fresh, ready when you are.
        </p>
        <SectionLink to="menu" className={`${btn.base} ${btn.light}`}>ORDER NOW <span aria-hidden>↗</span></SectionLink>
      </div>

      <div ref={box} className="relative z-[2] order-2 mt-8 aspect-square w-[min(86vw,520px)] self-center lg:absolute lg:right-[-9vw] lg:top-1/2 lg:mt-0 lg:w-[min(96svh,66vw)] lg:-translate-y-1/2">
        <div ref={wrap} className="absolute inset-0">
          <img
            src={heroPlate} width={801} height={801} fetchPriority="high"
            alt="A plate of smoky party jollof rice with glazed grilled chicken, fried plantain and a small bowl of pepper sauce"
            className="size-full [filter:drop-shadow(0_40px_50px_rgba(0,0,0,.5))]"
          />
          <Tag text="Smoky party jollof" m={['5%', '17%']} d={['-5%', '48%']} />
          <Tag text="Glazed grilled chicken" m={['38%', '95%']} d={['44%', '94%']} />
          <Tag text="Pepper sauce" m={['60%', '9%']} d={['53%', '13%']} />
        </div>
      </div>
    </section>
  )
}
