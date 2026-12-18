import { useState } from 'react'
import { parseInviteRoute } from '@lurnlurn/guest-kit'

/** Reads dynamic route /invite/:guestSlug, /to/:guestSlug, or ?to=Name */
export function useGuestName() {
  return useState(() => {
    if (typeof window === 'undefined') return ''
    return parseInviteRoute(window.location.pathname, window.location.search).guestName
  })
}