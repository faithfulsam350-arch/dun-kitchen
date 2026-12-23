import { useState, type FormEvent } from 'react'
import catering from '../../assets/images/catering.webp'
import { hasWhatsApp, openWhatsApp } from '../../lib/whatsapp'
import { Chip, MessageBox, btn } from '../ui'

const EVENTS = ['Office lunch', 'Wedding', 'Birthday', 'Something else']
const GUESTS = ['10–25', '25–50', '50–100', '100+']
const line = 'w-full border-0 border-b-2 border-aubergine bg-transparent py-2 text-[1.05rem] font-medium text-aubergine placeholder:text-aubergine/55'

export default function Catering() {
  const [msg, setMsg] = useState('')

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const m = ['Hi DÚN Kitchen, I’d like to enquire about catering.', `Event: ${f.get('event')}`, `Guests: ${f.get('guests')} guests`, `Date: ${f.get('date') || 'Flexible'}`, `Name: ${f.get('name')}`]
    if (f.get('phone')) m.push(`WhatsApp: ${f.get('phone')}`)
    if (f.get('notes')) m.push(`Notes: ${f.get('notes')}`)
    const message = m.join('\n')
    setMsg(message)
    openWhatsApp(message)
  }

  return (
    <section id="catering" className="relative -mt-[var(--rad)] overflow-hidden rounded-t-[var(--rad)] bg-chartreuse pb-[clamp(70px,9vw,120px)] pt-[clamp(70px,9vw,120px)] text-aubergine">
      <div className="mx-5 mb-[clamp(40px,6vw,80px)] overflow-hidden rounded-[var(--rad)] lg:mx-14">
        <img src={catering} alt="A shared table of Nigerian dishes: jollof, grilled chicken, suya, plantain, stews and fried rice" loading="lazy" className="block h-[clamp(240px,46vw,600px)] w-full object-cover" />
      </div>
      <div className="grid gap-10 px-5 lg:grid-cols-12 lg:gap-14 lg:px-14">
        <div className="lg:col-span-5">
          <span className="text-[.82rem] font-bold tracking-[.16em]">CATERING</span>
          <h2 className="mb-4 mt-3 text-[clamp(1.8rem,8vw,2.4rem)] leading-[1.08] lg:text-[clamp(2rem,3.8vw,3.2rem)]">Feeding more than a few?</h2>
          <p className="max-w-[34ch]">Office lunches, weddings, birthdays. Tell us about your event and we’ll shape the spread.</p>
        </div>
        <form onSubmit={submit} className="grid gap-4 lg:col-span-6 lg:col-start-7">
          <p className="mt-1 font-display text-[1.15rem] font-semibold">I’m planning a…</p>
          <div role="radiogroup" aria-label="Event type" className="flex flex-wrap gap-2">
            {EVENTS.map((v, i) => <Chip key={v} type="radio" name="event" value={v} required={i === 0}>{v}</Chip>)}
          </div>
          <p className="mt-1 font-display text-[1.15rem] font-semibold">for about…</p>
          <div role="radiogroup" aria-label="Number of guests" className="flex flex-wrap gap-2">
            {GUESTS.map((v, i) => <Chip key={v} type="radio" name="guests" value={v} required={i === 0}>{v}</Chip>)}
          </div>
          <p className="mt-1 font-display text-[1.15rem] font-semibold">guests, on…</p>
          <input type="date" name="date" aria-label="Event date" className={line} />
          <p className="mt-1 font-display text-[1.15rem] font-semibold">I’m…</p>
          <input name="name" required placeholder="Your name" autoComplete="name" className={line} />
          <input name="phone" type="tel" placeholder="WhatsApp number (optional)" autoComplete="tel" className={line} />
          <details className="group">
            <summary className="cursor-pointer list-none text-[.85rem] font-bold tracking-[.06em]">+ Add a note</summary>
            <textarea name="notes" rows={2} placeholder="Location, menu ideas, allergies…" className={`${line} mt-2`} />
          </details>
          <button type="submit" className={`${btn.base} ${btn.dark} justify-self-start`}>SEND ENQUIRY <span aria-hidden>↗</span></button>
          {msg && <MessageBox title={hasWhatsApp ? 'WhatsApp is opening. Send the message to send your enquiry.' : 'Your enquiry is ready.'} message={msg} />}
        </form>
      </div>
    </section>
  )
}
