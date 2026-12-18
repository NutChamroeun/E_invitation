import { useEffect, useMemo, useState } from 'react';
import { toKhmerDigits } from '../lib/khmer';

function computeTimeLeft(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isCompleted: diff <= 0,
    daysKh: Array.from(toKhmerDigits(days, days >= 100 ? 3 : 2)),
    hoursKh: Array.from(toKhmerDigits(hours, 2)),
    minutesKh: Array.from(toKhmerDigits(minutes, 2)),
    secondsKh: Array.from(toKhmerDigits(seconds, 2)),
  };
}

export function useCountdown(isoDate) {
  const targetMs = useMemo(() => new Date(isoDate).getTime(), [isoDate]);
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetMs));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetMs));
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  return timeLeft;
}