import { Link } from 'react-router-dom'
import { useTitle } from '../lib/useTitle'

export default function Legal() {
  useTitle('Privacy and terms')
  return (
    <div className="min-h-[70svh] px-5 pb-[clamp(90px,9vw,130px)] pt-[clamp(36px,5vw,70px)] lg:px-14">
      <Link to="/" className="mb-6 inline-block text-[.78rem] font-bold tracking-[.14em]">← BACK HOME</Link>
      <div className="max-w-[680px] [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-[clamp(1.3rem,2.2vw,1.8rem)]">
        <span className="text-[.82rem] font-bold tracking-[.16em] text-muted">LEGAL</span>
        <h1 className="my-2 mb-4 text-[clamp(2rem,4vw,3.2rem)] leading-[1.06]">Privacy and terms.</h1>
        <h2>Privacy</h2>
        <p>We only collect what you type into the order and catering forms: your name, phone number, delivery address and any notes. We use it to prepare and deliver your order, and it reaches us as a WhatsApp message. This site has no accounts and takes no card details. Your cart is stored only in your own browser. We never sell your information.</p>
        <h2>Terms</h2>
        <p>Prices are in naira. An order is confirmed once we reply on WhatsApp. Delivery fees depend on your area and are confirmed before you pay. Food is cooked to order, so please contact us as early as you can if you need to change or cancel. If you have an allergy, tell us in the order notes and we will do our best to help.</p>
      </div>
    </div>
  )
}
