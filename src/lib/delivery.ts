import { getDish } from '../data/menu'
import type { Line } from '../state/cart'

/** Estimated delivery window: longest prep time in the cart plus travel time. */
export function estimate(lines: Line[]) {
  let lo = 0
  let hi = 0
  for (const l of lines) {
    const d = getDish(l.dishId)
    if (!d) continue
    lo = Math.max(lo, d.prep[0])
    hi = Math.max(hi, d.prep[1])
  }
  return `${lo + 20}–${hi + 30} minutes`
}
