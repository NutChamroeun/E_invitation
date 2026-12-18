import { useEffect, useState } from 'react';
import { parseInviteRoute, sanitizeGuestName } from '@lurnlurn/guest-kit';

function readCurrentRoute() {
  if (typeof window === 'undefined') {
    return { mode: 'invite', guestName: '', rawSlug: '' };
  }

  const parsed = parseInviteRoute(window.location.pathname, window.location.search);
  if (parsed.mode === 'dashboard') {
    return parsed;
  }

  const serverInjected =
    typeof window.__INVITE_GUEST__ === 'string'
      ? sanitizeGuestName(window.__INVITE_GUEST__)
      : '';

  return {
    ...parsed,
    guestName: parsed.guestName || serverInjected,
  };
}

export function useGuestName() {
  const [routeState, setRouteState] = useState(readCurrentRoute);

  useEffect(() => {
    const handlePopState = () => {
      setRouteState(readCurrentRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return routeState;
}