import { Link, Navigate } from 'react-router-dom'
import { useTitle } from '../lib/useTitle'
import { hasWhatsApp, waUrl } from '../lib/whatsapp'
import { useCart } from '../state/cart'
import { btn, MessageBox } from '../components/ui'

export default function OrderSent() {
  useTitle('Your order')
  const { lastOrder } = useCart()
  if (!lastOrder) return <Navigate to="/" replace />
  return (
    <div className="min-h-[70svh] px-5 pb-[clamp(90px,9vw,130px)] pt-[clamp(36px,5vw,70px)] lg:px-14">
      <h1 className="mb-3 text-[clamp(2rem,4vw,3.2rem)] leading-[1.06]">{hasWhatsApp ? 'Order sent.' : 'Your order is ready.'}</h1>
      <p className="max-w-[52ch]">
        {hasWhatsApp ? 'WhatsApp should have opened with your order. Send the message and we’ll take it from here.' : 'Copy the message below and send it to us on WhatsApp to place your order.'}
      </p>
      <div className="max-w-[640px]"><MessageBox title="Your order" message={lastOrder.message} /></div>
      <div className="flex flex-wrap gap-3">
        {hasWhatsApp && <a href={waUrl(lastOrder.message)} target="_blank" rel="noopener" className={`${btn.base} ${btn.dark}`}>OPEN WHATSAPP <span aria-hidden>↗</span></a>}
        <Link to="/" state={{ scroll: 'menu' }} className={`${btn.base} ${btn.dark}`}>BACK TO MENU</Link>
      </div>
    </div>
  )
}
