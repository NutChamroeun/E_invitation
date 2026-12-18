/**
 * Calendar reminder helpers (Google Calendar link + Apple/Outlook .ics download).
 */

function toUtcStamp(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
}

function escapeIcs(text) {
  return String(text || '')
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
}

function getEventDetails(inv) {
  const start = new Date(inv.date)
  // Full wedding day (07:00 – 21:00 local time = +14 hours)
  const end = new Date(start.getTime() + 14 * 60 * 60 * 1000)
  const title = `ពិធីមង្គលការ ${inv.couple.groom.khmer} & ${inv.couple.bride.khmer} (${inv.couple.groom.english} & ${inv.couple.bride.english})`
  const location = `${inv.venue.khmer} — ${inv.venue.address}`
  const details = `${inv.message.body}\n\n${inv.venue.english}\nGoogle Maps: ${inv.venue.mapsUrl}`
  return { start, end, title, location, details }
}

/** Direct Google Calendar event creation URL. */
export function getGoogleCalendarUrl(inv) {
  const { start, end, title, location, details } = getEventDetails(inv)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${toUtcStamp(start)}/${toUtcStamp(end)}`,
    details,
    location,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

/** Generates and downloads a universal .ics file with 1-day & 2-hour reminders. */
export function downloadIcsFile(inv) {
  const { start, end, title, location, details } = getEventDetails(inv)
  const now = toUtcStamp(new Date())
  const uid = `wedding-${start.getTime()}@e-invitation`

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Khmer Wedding E-Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${now}`,
    `DTSTART:${toUtcStamp(start)}`,
    `DTEND:${toUtcStamp(end)}`,
    `SUMMARY:${escapeIcs(title)}`,
    `DESCRIPTION:${escapeIcs(details)}`,
    `LOCATION:${escapeIcs(location)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(title)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(title)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'khmer-wedding-invitation.ics'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}