import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AREAS } from '../data/content'
import { estimate } from '../lib/delivery'
import { naira, pad } from '../lib/format'
import { useTitle } from '../lib/useTitle'
import { openWhatsApp } from '../lib/whatsapp'
import { useCart } from '../state/cart'
import { btn, Chip, LineDetails } from '../components/ui'

const field = 'w-full border-0 border-b-2 border-aubergine bg-transparent py-2 text-[1.05rem] font-medium text-aubergine'
const lab = 'grid gap-1 text-[.72rem] font-bold tracking-[.12em]'

function days() {
  return Array.from({ length: 7 }, (_, k) => {
    const d = new Date(Date.now() + k * 864e5)
    const value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
    const label = k === 0 ? 'Today' : k === 1 ? 'Tomorrow' : d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
    return { value, label }
  })
}
function times() {
  const out: { value: string; label: string }[] = []
  for (let m = 600; m <= 1230; m += 30) {
    const h = Math.floor(m / 60), mm = m % 60
    out.push({ value: `${pad(h)}:${pad(mm)}`, label: `${h > 12 ? h - 12 : h}:${pad(mm)} ${h >= 12 ? 'pm' : 'am'}` })
  }
  return out
}

export default function Checkout() {
  useTitle('Checkout')
  const { lines, subtotal, clear, setLastOrder } = useCart()
  const nav = useNavigate()
  const [later, setLater] = useState(false)
  const [area, setArea] = useState(AREAS[0])
  const dayList = useMemo(days, [])
  const timeList = useMemo(times, [])
  const est = estimate(lines)

  if (!lines.length) {
    return (
      <div className="min-h-[70svh] px-5 pb-32 pt-10 lg:px-14">
        <Link to="/" state={{ scroll: 'menu' }} className="text-[.78rem] font-bold tracking-[.14em]">← BACK TO MENU</Link>
        <h1 className="mt-6 text-[clamp(2rem,4vw,3.2rem)]">Your cart is empty.</h1>
        <p className="mt-2">Pick something good first.</p>
      </div>
    )
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const when = later
      ? `Scheduled for ${dayList.find((d) => d.value === f.get('day'))?.label} at ${timeList.find((t) => t.value === f.get('time'))?.label}`
      : `As soon as possible (estimated ${est})`
    const items = lines.map((l) => `${l.qty}× ${l.name} (${[l.portion, ...l.addOns].join(' · ')}) — ${naira(l.unit * l.qty)}`).join('\n')
    const message = [
      'Hi DÚN Kitchen, I’d like to order:', items, '', `Subtotal: ${naira(subtotal)}`, '',
      `Name: ${f.get('name')}`, `Phone: ${f.get('phone')}`, `Address: ${f.get('address')} (${f.get('area')})`,
      `When: ${when}`, `Payment: ${f.get('payment')}`, ...(f.get('notes') ? [`Notes: ${f.get('notes')}`] : []),
    ].join('\n')
    openWhatsApp(message)
    setLastOrder({ message, total: subtotal })
    clear()
    nav('/order-sent')
  }

  return (
    <div className="min-h-[70svh] px-5 pb-[clamp(90px,9vw,130px)] pt-[clamp(36px,5vw,70px)] lg:px-14">
      <Link to="/" state={{ scroll: 'menu' }} className="mb-6 inline-block text-[.78rem] font-bold tracking-[.14em]">← KEEP BROWSING</Link>
      <h1 className="mb-6 text-[clamp(2rem,4vw,3.2rem)] leading-[1.06]">Let’s get this to you.</h1>
      <div className="grid items-start gap-[clamp(24px,4vw,56px)] lg:grid-cols-12">
        <form onSubmit={submit} className="grid gap-4 lg:col-span-7">
          <label className={lab}>NAME<input name="name" required autoComplete="name" className={field} /></label>
          <label className={lab}>PHONE OR WHATSAPP<input name="phone" type="tel" required autoComplete="tel" className={field} /></label>
          <label className={lab}>DELIVERY ADDRESS<input name="address" required autoComplete="street-address" className={field} /></label>
          <label className={lab}>AREA
            <select name="area" value={area} onChange={(e) => setArea(e.target.value)} className={`${field} bg-cream`}>
              {AREAS.map((a) => <option key={a} value={a} className="bg-cream text-aubergine">{a === 'Another area' ? 'Another area (we’ll confirm)' : a}</option>)}
            </select>
          </label>
          {area === 'Another area' && <p className="text-[.85rem] text-[#4d3d4a]">We’ll confirm if we can deliver there, and the delivery fee, on WhatsApp.</p>}

          <fieldset>
            <legend className="mb-2 text-[.72rem] font-bold tracking-[.14em]">DELIVERY TIME</legend>
            <div className="flex flex-wrap gap-2">
              <Chip type="radio" name="when" checked={!later} onChange={() => setLater(false)}>As soon as possible</Chip>
              <Chip type="radio" name="when" checked={later} onChange={() => setLater(true)}>Schedule for later</Chip>
            </div>
            <p className="mt-3 text-[.85rem] text-[#4d3d4a]">Estimated delivery: <b>{est}</b></p>
            {later && (
              <div className="mt-4 grid gap-4">
                <div className="flex flex-wrap gap-2">
                  {dayList.map((d, i) => <Chip key={d.value} type="radio" name="day" value={d.value} defaultChecked={i === 0}>{d.label}</Chip>)}
                </div>
                <label className={lab}>TIME
                  <select name="time" className={`${field} max-w-60 bg-cream`}>
                    {timeList.map((t) => <option key={t.value} value={t.value} className="bg-cream text-aubergine">{t.label}</option>)}
                  </select>
                </label>
              </div>
            )}
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-[.72rem] font-bold tracking-[.14em]">PAYMENT</legend>
            <div className="flex flex-wrap gap-2">
              <Chip type="radio" name="payment" value="Pay on delivery" defaultChecked>Pay on delivery</Chip>
              <Chip type="radio" name="payment" value="Bank transfer">Bank transfer</Chip>
            </div>
          </fieldset>

          <label className={lab}>NOTES (OPTIONAL)
            <textarea name="notes" rows={2} placeholder="Allergies, gate code, anything we should know" className={`${field} placeholder:text-aubergine/55`} />
          </label>
          <button type="submit" className={`${btn.base} ${btn.dark} justify-self-start`}>PLACE ORDER <span aria-hidden>↗</span></button>
        </form>

        <aside className="rounded-[var(--rad)] bg-stone p-[clamp(20px,3vw,32px)] lg:sticky lg:top-[90px] lg:col-span-5">
          <h2 className="mb-4 text-[clamp(1.3rem,2.2vw,1.8rem)]">Your order</h2>
          {lines.map((l) => (
            <div key={l.key} className="grid gap-1.5 border-t border-aubergine/25 py-3">
              <div className="flex items-baseline justify-between gap-4"><b>{l.qty}× {l.name}</b><span>{naira(l.unit * l.qty)}</span></div>
              <LineDetails line={l} tone="light" />
            </div>
          ))}
          <div className="flex justify-between border-t-2 border-aubergine pt-3 text-[1.1rem]"><span>Subtotal</span><b>{naira(subtotal)}</b></div>
          <p className="mt-3 text-[.85rem] text-[#4d3d4a]">Estimated delivery: <b>{est}</b>. Delivery fee depends on your area and is confirmed before you pay.</p>
        </aside>
      </div>
    </div>
  )
}
