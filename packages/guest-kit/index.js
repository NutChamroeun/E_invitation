/**
 * Shared guest slug, dynamic route parser, and Khmer share-message helpers
 * used across both the Wedding Invitation app and the Host Dashboard.
 */

export const HONORIFIC_PREFIXES = ['លោក ', 'លោកស្រី ', 'អ្នកនាង ', 'កញ្ញា ', 'បង ', 'ឯកឧត្តម ']
export const HONORIFIC_SUFFIXES = [' និងភរិយា', ' និងស្វាមី', ' និងគ្រួសារ']
export const GUEST_GROUPS = ['VIP', 'Family', 'Friends', 'Work']

/** Encodes a Khmer or English guest name into a clean dynamic URL segment */
export function encodeGuestSlug(name) {
  const cleaned = String(name || '').trim().replace(/\s+/g, '-')
  return encodeURIComponent(cleaned)
}

/** Decodes a dynamic URL segment back into the full display guest name */
export function decodeGuestSlug(slug) {
  if (!slug) return ''
  try {
    return decodeURIComponent(slug).replace(/-/g, ' ').trim().slice(0, 80)
  } catch {
    return String(slug).replace(/-/g, ' ').trim().slice(0, 80)
  }
}

/** Builds a dynamic route URL: https://domain/invite/<guestSlug> */
export function buildGuestInviteUrl(origin, name) {
  const cleanOrigin = String(origin || '').replace(/\/$/, '')
  const trimmed = String(name || '').trim()
  if (!trimmed) return `${cleanOrigin}/`
  return `${cleanOrigin}/invite/${encodeGuestSlug(trimmed)}`
}

/** Builds a polite Khmer wedding greeting paired with the personalized link */
export function buildKhmerGreeting(couple, guestName, url) {
  const pair = `${couple.groom.khmer} និង ${couple.bride.khmer}`
  const trimmed = String(guestName || '').trim()
  if (trimmed) {
    return `សិរីមង្គលអាពាហ៍ពិពាហ៍ · ${pair} 💍\n\nយើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ${trimmed} ចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ នៅថ្ងៃសៅរ៍ ទី២០ ខែកុម្ភៈ ឆ្នាំ២០២៧ នៅមជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ។ វត្តមានរបស់ភ្ញៀវគ្រប់រូប ជាកិត្តិយសរបស់គ្រួសារយើងខ្ញុំទាំងមូល។\n\nសូមចុចបើកធៀបអញ្ជើញខាងក្រោម:\n${url}`
  }
  return `សិរីមង្គលអាពាហ៍ពិពាហ៍ · ${pair} 💍\n\nយើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ នៅថ្ងៃសៅរ៍ ទី២០ ខែកុម្ភៈ ឆ្នាំ២០២៧ នៅមជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ។\n\nសូមចុចបើកធៀបអញ្ជើញខាងក្រោម:\n${url}`
}

/** Parses current pathname + query into { view: 'dashboard' | 'invitation', guestName } */
export function parseInviteRoute(pathname = '/', search = '') {
  const path = pathname.replace(/\/+$/, '') || '/'

  if (path === '/dashboard' || path === '/admin') {
    return { view: 'dashboard', guestName: '' }
  }

  const dynamicMatch = path.match(/^\/(?:invite|to)\/(.+)$/)
  if (dynamicMatch && dynamicMatch[1]) {
    return { view: 'invitation', guestName: decodeGuestSlug(dynamicMatch[1]) }
  }

  const params = new URLSearchParams(search)
  const queryName = (params.get('to') || params.get('guest') || '').trim().slice(0, 80)
  return { view: 'invitation', guestName: queryName }
}