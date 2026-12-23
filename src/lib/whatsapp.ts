import { WHATSAPP_NUMBER } from '../config'

export const hasWhatsApp = Boolean(WHATSAPP_NUMBER)
export const waUrl = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
export function openWhatsApp(message: string) {
  if (hasWhatsApp) window.open(waUrl(message), '_blank', 'noopener')
}
