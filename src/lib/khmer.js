const KHMER_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩']
const KHMER_DAYS = ['អាទិត្យ', 'ច័ន្ទ', 'អង្គារ', 'ពុធ', 'ព្រហស្បតិ៍', 'សុក្រ', 'សៅរ៍']
const KHMER_MONTHS = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ']
const EN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const DIGIT_RE = /\d/g

/** '2027' → '២០២៧' */
export const toKhmerDigits = (value) => String(value).replace(DIGIT_RE, (d) => KHMER_DIGITS[d])

/**
 * Splits an ISO date (with offset) into the parts of the *event's* local
 * calendar day, independent of the guest's own time zone.
 */
function eventParts(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso)
  const [, y, m, d, hh, mm] = match.map(Number)
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  return { y, m, d, hh, mm, weekday }
}

export function formatWedding(iso) {
  const { y, m, d, weekday } = eventParts(iso)
  return {
    dayKh: `ថ្ងៃ${KHMER_DAYS[weekday]}`,
    dateKh: `ទី${toKhmerDigits(d)} ខែ${KHMER_MONTHS[m - 1]} ឆ្នាំ${toKhmerDigits(y)}`,
    fullKh: `ថ្ងៃ${KHMER_DAYS[weekday]} ទី${toKhmerDigits(d)} ខែ${KHMER_MONTHS[m - 1]} ឆ្នាំ${toKhmerDigits(y)}`,
    dayEn: EN_DAYS[weekday],
    dateEn: `${d} ${EN_MONTHS[m - 1]} ${y}`,
    numeric: `${String(d).padStart(2, '0')} . ${String(m).padStart(2, '0')} . ${y}`,
    day: d,
    monthKh: KHMER_MONTHS[m - 1],
    monthEn: EN_MONTHS[m - 1],
    year: y,
  }
}

/** '17:00' → 'ម៉ោង ៥:០០ ល្ងាច' */
export function formatTimeKh(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  const period = h < 12 ? 'ព្រឹក' : h < 13 ? 'ថ្ងៃត្រង់' : h < 18 ? 'ល្ងាច' : 'យប់'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `ម៉ោង ${toKhmerDigits(h12)}:${toKhmerDigits(String(m).padStart(2, '0'))} ${period}`
}