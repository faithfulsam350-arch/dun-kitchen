import { useEffect, useMemo, useRef, useState } from 'react'
import { clamp } from '../../lib/format'

const PARTS = [
  { t: 'Proper Nigerian food, cooked fresh and made easy to order. No long story.', hl: false },
  { t: 'Just the good part.', hl: true },
]

/** The statement lights up word by word as it scrolls into view. */
export default function Idea() {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = useMemo(() => PARTS.flatMap((p) => p.t.split(' ').map((w) => ({ w, hl: p.hl }))), [])
  const [n, setN] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const tick = () => {
      const el = ref.current
      if (!el) return
      if (reduce) return setN(words.length)
      const r = el.getBoundingClientRect(), h = window.innerHeight
      setN(Math.round(clamp((h * 0.85 - r.top) / (h * 0.55 + r.height * 0.5)) * words.length))
    }
    tick()
    window.addEventListener('scroll', tick, { passive: true })
    window.addEventListener('resize', tick)
    return () => { window.removeEventListener('scroll', tick); window.removeEventListener('resize', tick) }
  }, [words.length])

  return (
    <section id="idea" className="bg-stone px-5 py-[clamp(80px,12vw,170px)] text-aubergine lg:px-14">
      <p ref={ref} className="max-w-[1100px] font-display text-[clamp(1.25rem,2.2vw,1.9rem)] font-semibold leading-[1.3] tracking-tight">
        {words.map((x, i) => (
          <span key={i}>
            <span className={`transition-opacity duration-300 ${i < n ? 'opacity-100' : 'opacity-20'} ${x.hl && i < n ? 'rounded bg-chartreuse px-[.14em] shadow-[.3em_0_0_var(--color-chartreuse)]' : ''}`}>{x.w}</span>{' '}
          </span>
        ))}
      </p>
    </section>
  )
}
