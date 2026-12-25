import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DISHES, getDish, unitPrice } from '../data/menu'
import { naira } from '../lib/format'
import { useTitle } from '../lib/useTitle'
import { useCart } from '../state/cart'
import { buzz, flyToCart } from '../lib/fly'
import { btn, Chip } from '../components/ui'

const legend = 'mb-2 text-[.72rem] font-bold tracking-[.14em]'

export default function DishPage() {
  const { id = '' } = useParams()
  const dish = getDish(id)
  useTitle(dish?.name ?? 'Dish not found')
  if (!dish) {
    return (
      <div className="min-h-[70svh] px-5 pb-32 pt-10 lg:px-14">
        <Link to="/" className="text-[.78rem] font-bold tracking-[.14em]">← BACK TO MENU</Link>
        <h1 className="mt-6 text-[2rem]">We couldn’t find that dish.</h1>
      </div>
    )
  }
  return <DishDetail key={dish.id} dish={dish} />
}

function DishDetail({ dish }: { dish: NonNullable<ReturnType<typeof getDish>> }) {
  const { add, openDrawer } = useCart()
  const [portion, setPortion] = useState(dish.portions[0].label)
  const [addOns, setAddOns] = useState<string[]>([])
  const [qty, setQty] = useState(1)
  const unit = unitPrice(dish, portion, addOns)
  const related = [1, 2, 3].map((k) => DISHES[(DISHES.indexOf(dish) + k) % DISHES.length])

  return (
    <div className="min-h-[70svh] px-5 pb-[clamp(90px,9vw,130px)] pt-[clamp(36px,5vw,70px)] lg:px-14">
      <Link to="/" state={{ scroll: 'menu' }} className="mb-6 inline-block text-[.78rem] font-bold tracking-[.14em]">← BACK TO MENU</Link>
      <div className="grid items-start gap-[clamp(24px,4vw,56px)] lg:grid-cols-12">
        <div className="relative mx-auto aspect-square w-full max-w-[420px] lg:col-span-6 lg:max-w-[560px]">
          <div aria-hidden className="absolute inset-[3%] rounded-full bg-chartreuse" />
          <img src={dish.img} alt={`${dish.name}, served on a cream plate`} className="relative -mt-[2%] -ml-[2%] w-[104%] [filter:drop-shadow(0_26px_28px_rgba(33,31,32,.4))]" />
        </div>

        <div className="lg:col-span-6">
          <span className="text-[.82rem] font-bold tracking-[.16em] text-muted">{dish.category.toUpperCase()}</span>
          <h1 className="my-2 text-[clamp(2rem,4vw,3.2rem)] leading-[1.06]">{dish.name}</h1>
          <p className="mb-4 font-display text-[1.6rem] font-extrabold">{naira(unit)}</p>
          <p>{dish.long}</p>
          <ul className="my-4 list-disc pl-5">{dish.includes.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="mb-5 text-[.9rem] text-muted">Ready in about {dish.prepText}.</p>

          <fieldset className="mb-5">
            <legend className={legend}>{dish.category === 'Meal Packages' ? 'SIZE' : 'PORTION'}</legend>
            <div className="flex flex-wrap gap-2">
              {dish.portions.map((p) => (
                <Chip key={p.label} type="radio" name="portion" checked={portion === p.label} onChange={() => setPortion(p.label)}>
                  {p.label}{p.price ? ` +${naira(p.price)}` : ''}
                </Chip>
              ))}
            </div>
          </fieldset>

          {dish.addOns.length > 0 && (
            <fieldset className="mb-5">
              <legend className={legend}>ADD-ONS</legend>
              <div className="flex flex-wrap gap-2">
                {dish.addOns.map((a) => (
                  <Chip key={a.label} type="checkbox" checked={addOns.includes(a.label)}
                    onChange={() => setAddOns((s) => (s.includes(a.label) ? s.filter((x) => x !== a.label) : [...s, a.label]))}>
                    {a.label} +{naira(a.price)}
                  </Chip>
                ))}
              </div>
            </fieldset>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-3.5 rounded-full border-2 border-aubergine p-1 font-bold">
              <button type="button" aria-label="Fewer" onClick={() => setQty(Math.max(1, qty - 1))} className="size-9 rounded-full bg-aubergine text-lg text-cream">−</button>
              <span aria-live="polite" className="min-w-5 text-center">{qty}</span>
              <button type="button" aria-label="More" onClick={() => setQty(Math.min(20, qty + 1))} className="size-9 rounded-full bg-aubergine text-lg text-cream">+</button>
            </div>
            <button type="button" className={`${btn.base} ${btn.dark}`} onClick={() => { flyToCart(document.querySelector('main img')); buzz(); add(dish, portion, addOns, qty); window.setTimeout(openDrawer, 600) }}>
              ADD TO CART · {naira(unit * qty)}
            </button>
          </div>
        </div>
      </div>

      <h2 className="mb-5 mt-[clamp(40px,6vw,80px)] text-[clamp(1.3rem,2.2vw,1.8rem)]">You might also like</h2>
      <div className="flex flex-wrap gap-5">
        {related.map((d) => (
          <Link key={d.id} to={`/dish/${d.id}`} className="w-[90px] text-center text-[.8rem] font-bold sm:w-[110px]">
            <img src={d.img} alt="" className="mb-1.5 w-full [filter:drop-shadow(0_12px_12px_rgba(33,31,32,.3))]" />
            {d.name}
          </Link>
        ))}
      </div>
    </div>
  )
}
