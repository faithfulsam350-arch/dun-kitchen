import { Link } from 'react-router-dom'
import cook from '../assets/images/cook.webp'
import { useTitle } from '../lib/useTitle'
import { btn } from '../components/ui'

const VALUES = [
  ['Cooked fresh', 'Every order is cooked on the day, never reheated.'],
  ['Made properly', 'Real ingredients, slow methods, no shortcuts.'],
  ['Easy to order', 'One message, no accounts, no fuss.'],
]

export default function About() {
  useTitle('About')
  return (
    <div className="min-h-[70svh] px-5 pb-[clamp(90px,9vw,130px)] pt-[clamp(36px,5vw,70px)] lg:px-14">
      <Link to="/" className="mb-6 inline-block text-[.78rem] font-bold tracking-[.14em]">← BACK HOME</Link>
      <div className="grid items-start gap-[clamp(24px,4vw,56px)] lg:grid-cols-12">
        <div className="lg:col-span-6 [&>p]:mb-4 [&>p]:max-w-[52ch]">
          <span className="text-[.82rem] font-bold tracking-[.16em] text-muted">ABOUT</span>
          <h1 className="my-2 mb-4 text-[clamp(2rem,4vw,3.2rem)] leading-[1.06]">Good food. No long story.</h1>
          <p>DÚN comes from the Yoruba word <i>dùn</i>, which means sweet, or tasting good. That is the whole idea: Nigerian food made properly, with nothing complicated about getting it.</p>
          <p>We cook in small batches, every day, and we cook to order. The jollof is smoky because we cook it the slow way. The suya comes straight off the grill. The stews are made the way your mother would make them, only you don’t have to stand over the pot.</p>
          <p>Ordering is just as simple. Pick your food, make it yours, send us one message. We take it from there.</p>
          <ul className="my-6 grid gap-3.5">
            {VALUES.map(([t, d]) => <li key={t} className="border-t-2 border-aubergine pt-3"><b className="block font-display text-[1.05rem] font-extrabold">{t}</b>{d}</li>)}
          </ul>
          <Link to="/" state={{ scroll: 'menu' }} className={`${btn.base} ${btn.dark}`}>ORDER NOW <span aria-hidden>↗</span></Link>
        </div>
        <img src={cook} alt="A cook stirring a pot of party jollof over a flame" className="aspect-[16/10] w-full rounded-[var(--rad)] object-cover lg:col-span-5 lg:col-start-8 lg:aspect-[4/5]" />
      </div>
    </div>
  )
}
