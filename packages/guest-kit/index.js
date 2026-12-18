export const MAX_GUEST_NAME_LENGTH = 120;
export const HONORIFIC_PREFIXES = ['លោក ', 'លោកស្រី ', 'អ្នកនាង ', 'កញ្ញា ', 'បង ', 'ឯកឧត្តម '];
export const HONORIFIC_SUFFIXES = [' និងភរិយា', ' និងស្វាមី', ' និងគ្រួសារ'];
export const GUEST_GROUPS = ['VIP', 'Family', 'Friends', 'Work'];

export function sanitizeGuestName(raw) {
  if (raw == null) return '';
  const str = Array.isArray(raw) ? raw.filter(Boolean).join(' ') : String(raw);
  return str
    .normalize('NFC')
    .replace(/[\u0000-\u001F\u007F<>]/g, ' ')
    .replace(/[ \t\r\n\u00A0]+/g, ' ')
    .trim()
    .slice(0, MAX_GUEST_NAME_LENGTH);
}

function decodeBase64UrlUtf8(token) {
  try {
    const normalized = token.replace(/-/g, '+').replace(/_/g, '/');
    const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
    const b64 = normalized + pad;
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(b64, 'base64').toString('utf8');
    }
    const binary = atob(b64);
    const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
    return new TextDecoder('utf-8').decode(bytes);
  } catch {
    return '';
  }
}

function safeDecodeUri(input) {
  let current = input;
  for (let i = 0; i < 2; i += 1) {
    if (!/%[0-9A-Fa-f]{2}/.test(current)) break;
    try {
      const next = decodeURIComponent(current);
      if (next === current) break;
      current = next;
    } catch {
      break;
    }
  }
  return current;
}

export function encodeGuestSlug(guestName) {
  const clean = sanitizeGuestName(guestName);
  if (!clean) return '';
  const hyphenSafe = clean
    .replace(/~/g, '~~')
    .replace(/-/g, '~-')
    .replace(/ /g, '-');
  return encodeURIComponent(hyphenSafe);
}

export function decodeGuestSlug(rawSlug) {
  if (rawSlug == null) return '';
  const joined = Array.isArray(rawSlug)
    ? rawSlug.filter(Boolean).join('/')
    : String(rawSlug);

  const trimmed = joined.trim().replace(/^\/+|\/+$/g, '');
  if (!trimmed) return '';

  if (trimmed.startsWith('b64_') || trimmed.startsWith('b64:')) {
    const decodedB64 = decodeBase64UrlUtf8(trimmed.slice(4));
    if (decodedB64) return sanitizeGuestName(decodedB64);
  }

  const plusHandled = trimmed.replace(/\+/g, ' ');
  const uriDecoded = safeDecodeUri(plusHandled);

  const TILDE_TOKEN = '\uFFF1';
  const HYPHEN_TOKEN = '\uFFF0';
  const unslugged = uriDecoded
    .replace(/~~/g, TILDE_TOKEN)
    .replace(/~-/g, HYPHEN_TOKEN)
    .replace(/[-_]+/g, ' ')
    .replace(new RegExp(HYPHEN_TOKEN, 'g'), '-')
    .replace(new RegExp(TILDE_TOKEN, 'g'), '~');

  return sanitizeGuestName(unslugged);
}

/**
 * Supports both signatures:
 * - buildGuestInviteUrl(guestName, origin, routePrefix = '/invite') [E3]
 * - buildGuestInviteUrl(origin, guestName) [E1 legacy]
 */
export function buildGuestInviteUrl(arg1 = '', arg2 = '', routePrefix = '/invite') {
  const firstIsOrigin = /^https?:\/\//i.test(String(arg1 || '').trim());
  const origin = firstIsOrigin ? arg1 : arg2;
  const guestName = firstIsOrigin ? arg2 : arg1;
  const cleanOrigin = String(origin || '').trim().replace(/\/+$/, '');
  const prefix = '/' + String(routePrefix || '/invite').trim().replace(/^\/+|\/+$/g, '');
  const slug = encodeGuestSlug(guestName);
  if (!slug) return `${cleanOrigin}/`;
  return `${cleanOrigin}${prefix}/${slug}`;
}

/**
 * Supports both options object (E3) and positional `(couple, guestName, url)` (E1 legacy).
 */
export function buildKhmerGreeting(arg1 = {}, arg2, arg3) {
  if (arg1 && typeof arg1 === 'object' && arg1.groom && arg1.bride) {
    const pair = `${arg1.groom.khmer} និង ${arg1.bride.khmer}`;
    const trimmed = sanitizeGuestName(arg2);
    const url = arg3 || '';
    if (trimmed) {
      return `សិរីមង្គលអាពាហ៍ពិពាហ៍ · ${pair} 💍\n\nយើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ${trimmed} ចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ នៅថ្ងៃសៅរ៍ ទី២០ ខែកុម្ភៈ ឆ្នាំ២០២៧ នៅមជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ។ វត្តមានរបស់ភ្ញៀវគ្រប់រូប ជាកិត្តិយសរបស់គ្រួសារយើងខ្ញុំទាំងមូល។\n\nសូមចុចបើកធៀបអញ្ជើញខាងក្រោម:\n${url}`;
    }
    return `សិរីមង្គលអាពាហ៍ពិពាហ៍ · ${pair} 💍\n\nយើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ នៅថ្ងៃសៅរ៍ ទី២០ ខែកុម្ភៈ ឆ្នាំ២០២៧ នៅមជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ។\n\nសូមចុចបើកធៀបអញ្ជើញខាងក្រោម:\n${url}`;
  }

  const {
    guestName = '',
    groomNameKh = '',
    brideNameKh = '',
    dateKh = '',
    timeKh = '',
    venueKh = '',
    inviteUrl = '',
  } = arg1 || {};

  const honored = sanitizeGuestName(guestName) || 'ភ្ញៀវកិត្តិយស';
  const coupleText = groomNameKh && brideNameKh ? ` (${groomNameKh} និង ${brideNameKh})` : '';
  const scheduleParts = [
    dateKh ? `នៅ${dateKh}` : '',
    timeKh ? `វេលាម៉ោង ${timeKh}` : '',
    venueKh ? `នៅ${venueKh}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const lines = [
    `សូមគោរពអញ្ជើញ ${honored} ✨`,
    '',
    `យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ${honored} អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំទាំងពីរ${coupleText}${scheduleParts ? ` ដែលនឹងប្រព្រឹត្តទៅ${scheduleParts}` : ''}។`,
  ];

  if (inviteUrl) {
    lines.push('', 'សូមចុចតំណភ្ជាប់ខាងក្រោមដើម្បីបើកធៀបអញ្ជើញឌីជីថល៖', inviteUrl);
  }

  lines.push(
    '',
    'វត្តមានរបស់ភ្ញៀវគ្រប់រូប ជាកិត្តិយសរបស់គ្រួសារយើងខ្ញុំទាំងមូល។ សូមអរគុណ! 🙏'
  );

  return lines.join('\n');
}

export function buildKhmerOgDescription({
  guestName = '',
  groomNameKh = '',
  brideNameKh = '',
  dateKh = '',
  timeKh = '',
  venueKh = '',
} = {}) {
  const honored = sanitizeGuestName(guestName);
  const coupleLabel =
    groomNameKh && brideNameKh ? `${groomNameKh} និង ${brideNameKh}` : 'គូស្វាមីភរិយាថ្មី';
  const details = [dateKh, timeKh ? `ម៉ោង ${timeKh}` : '', venueKh].filter(Boolean).join(' · ');

  if (honored) {
    return `សូមគោរពអញ្ជើញ ${honored} ចូលរួមជាភ្ញៀវកិត្តិយសក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍ ${coupleLabel}${details ? ` — ${details}` : ''}។`;
  }
  return `សូមគោរពអញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយសក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍ ${coupleLabel}${details ? ` — ${details}` : ''}។`;
}

export function parseInviteRoute(pathname = '/', search = '') {
  const cleanPath = String(pathname || '/').trim() || '/';
  const normalizedPath = cleanPath.replace(/\/+$/, '') || '/';

  if (/^\/(dashboard|admin)$/i.test(normalizedPath)) {
    return { mode: 'dashboard', view: 'dashboard', guestName: '', rawSlug: '' };
  }

  const inviteMatch = normalizedPath.match(/^\/(?:invite|to)\/(.+)$/i);
  if (inviteMatch && inviteMatch[1]) {
    const rawSlug = inviteMatch[1];
    return {
      mode: 'invite',
      view: 'invitation',
      guestName: decodeGuestSlug(rawSlug),
      rawSlug,
    };
  }

  const rawSearch = String(search || '');
  if (rawSearch) {
    const params = new URLSearchParams(rawSearch.startsWith('?') ? rawSearch : `?${rawSearch}`);
    const toParam = params.get('to') || params.get('invite');
    if (toParam) {
      return {
        mode: 'invite',
        view: 'invitation',
        guestName: decodeGuestSlug(toParam),
        rawSlug: toParam,
      };
    }
    const legacyGuests = [params.get('guest'), params.get('guest2')]
      .map((val) => sanitizeGuestName(val))
      .filter(Boolean);
    if (legacyGuests.length > 0) {
      return {
        mode: 'invite',
        view: 'invitation',
        guestName: sanitizeGuestName(legacyGuests.join(' និង ')),
        rawSlug: '',
      };
    }
  }

  return { mode: 'invite', view: 'invitation', guestName: '', rawSlug: '' };
}