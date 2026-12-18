import { useEffect, useState } from 'react'

const compute = (target) => {
  const diff = Math.max(0, target - Date.now())
  return {
    done: diff === 0,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function useCountdown(iso) {
  const target = new Date(iso).getTime()
  const [left, setLeft] = useState(() => compute(target))
  useEffect(() => {
    const id = setInterval(() => setLeft(compute(target)), 1000)
    return () => clearInterval(id)
  }, [target])
  return left
}