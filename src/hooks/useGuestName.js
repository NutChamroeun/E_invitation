import { useState } from 'react'

/** Reads ?to=Name (or ?guest=Name) and allows live host preview updates. */
export function useGuestName() {
  return useState(() => {
    if (typeof window === 'undefined') return ''
    const params = new URLSearchParams(window.location.search)
    return (params.get('to') || params.get('guest') || '').trim().slice(0, 80)
  })
}