/** A small copy of the plate flies into the cart button, so adding to cart feels like something happened. */
export function flyToCart(src: Element | null) {
  const target = document.getElementById('cart-button')
  if (!src || !target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const a = src.getBoundingClientRect()
  const b = target.getBoundingClientRect()
  if (!a.width) return
  const img = document.createElement('img')
  img.src = (src as HTMLImageElement).currentSrc || (src as HTMLImageElement).src
  img.alt = ''
  img.setAttribute('aria-hidden', 'true')
  Object.assign(img.style, {
    position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px',
    zIndex: '60', pointerEvents: 'none', transformOrigin: 'center', filter: 'drop-shadow(0 12px 14px rgba(0,0,0,.35))',
  })
  document.body.appendChild(img)
  const dx = b.left + b.width / 2 - (a.left + a.width / 2)
  const dy = b.top + b.height / 2 - (a.top + a.height / 2)
  const s = Math.max(0.06, 34 / a.width)
  const anim = img.animate(
    [
      { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * 0.55}px,${dy * 0.55 - 50}px) scale(${(1 + s) / 2.2}) rotate(140deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px,${dy}px) scale(${s}) rotate(300deg)`, opacity: 0.25 },
    ],
    { duration: 700, easing: 'cubic-bezier(.4,.1,.3,1)' },
  )
  anim.onfinish = () => img.remove()
  anim.oncancel = () => img.remove()
}

/** Tiny buzz on phones that support it (Android). */
export const buzz = () => { try { navigator.vibrate?.(12) } catch { /* not supported */ } }
