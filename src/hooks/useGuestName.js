import { useState } from 'react'

/** Reads ?guest=Name (or ?to=Name) so each guest gets a personalized envelope. */
export function useGuestName() {
  const [name] = useState(() => {
    if (typeof window === 'undefined') return ''
    const params = new URLSearchParams(window.location.search)
    return (params.get('guest') || params.get('to') || '').trim().slice(0, 60)
  })
  return name
}