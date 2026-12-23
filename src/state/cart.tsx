import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { getDish, unitPrice, type Dish } from '../data/menu'

export type Line = { key: string; dishId: string; name: string; portion: string; addOns: string[]; qty: number; unit: number }
export type LastOrder = { message: string; total: number }

type Ctx = {
  lines: Line[]
  count: number
  subtotal: number
  add: (dish: Dish, portion: string, addOns: string[], qty: number) => void
  inc: (i: number) => void
  dec: (i: number) => void
  clear: () => void
  drawerOpen: boolean
  openDrawer: () => void
  closeDrawer: (restoreFocus?: boolean) => void
  lastOrder: LastOrder | null
  setLastOrder: (o: LastOrder | null) => void
  announce: (text: string) => void
  liveMessage: string
}

const CartContext = createContext<Ctx | null>(null)
const KEY = 'dun-cart'

function load(): Line[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]') as Line[]
    return raw.filter((l) => getDish(l.dishId))
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(load)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [lastOrder, setLastOrder] = useState<LastOrder | null>(null)
  const [liveMessage, setLive] = useState('')
  const opener = useRef<HTMLElement | null>(null)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(lines)) } catch { /* private mode */ }
  }, [lines])

  const announce = useCallback((text: string) => {
    setLive('')
    window.setTimeout(() => setLive(text), 60)
  }, [])

  const add = useCallback((dish: Dish, portion: string, addOns: string[], qty: number) => {
    const key = `${dish.id}|${portion}|${addOns.join(',')}`
    setLines((prev) => {
      const found = prev.find((l) => l.key === key)
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
      return [...prev, { key, dishId: dish.id, name: dish.name, portion, addOns, qty, unit: unitPrice(dish, portion, addOns) }]
    })
    announce(`${dish.name} added to cart`)
  }, [announce])

  const inc = (i: number) => setLines((p) => p.map((l, j) => (j === i ? { ...l, qty: l.qty + 1 } : l)))
  const dec = (i: number) => setLines((p) => p.flatMap((l, j) => (j !== i ? [l] : l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : [])))
  const clear = () => { setLines([]); announce('Cart cleared') }

  const openDrawer = () => { opener.current = document.activeElement as HTMLElement | null; setDrawerOpen(true) }
  const closeDrawer = (restoreFocus = true) => {
    setDrawerOpen(false)
    if (restoreFocus) window.setTimeout(() => {
      const el = opener.current
      if (el && document.contains(el) && el.offsetParent !== null) el.focus()
      else document.getElementById('cart-button')?.focus()
    }, 0)
  }

  const value = useMemo<Ctx>(() => ({
    lines,
    count: lines.reduce((t, l) => t + l.qty, 0),
    subtotal: lines.reduce((t, l) => t + l.qty * l.unit, 0),
    add, inc, dec, clear, drawerOpen, openDrawer, closeDrawer, lastOrder, setLastOrder, announce, liveMessage,
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [lines, drawerOpen, lastOrder, liveMessage, add, announce])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const c = useContext(CartContext)
  if (!c) throw new Error('useCart must be used inside CartProvider')
  return c
}
