import { useEffect } from 'react'

export function useTitle(title: string) {
  useEffect(() => {
    const prev = document.title
    document.title = title ? `${title} — DÚN Kitchen` : 'DÚN Kitchen — Good food. No long story.'
    return () => { document.title = prev }
  }, [title])
}
