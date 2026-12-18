export const KHMER_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];

const khmerSegmenter =
  typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('km', { granularity: 'grapheme' })
    : null;

const graphemeCache = new Map();

/**
 * Converts a number or numeric string into Khmer numerals (០-៩) with zero-padding.
 */
export function toKhmerDigits(value, minLength = 1) {
  const numStr = String(Math.max(0, Math.floor(Number(value) || 0))).padStart(minLength, '0');
  return numStr.replace(/\d/g, (d) => KHMER_DIGITS[Number(d)]);
}

/**
 * Converts any ASCII digits inside a mixed string into Khmer digits.
 */
export function replaceAsciiWithKhmerDigits(str) {
  return String(str ?? '').replace(/\d/g, (d) => KHMER_DIGITS[Number(d)]);
}

/**
 * Splits Khmer text into intact grapheme clusters so Coeng subscripts (្) and
 * dependent vowels never tear apart during character-by-character animations.
 */
export function segmentKhmerGraphemes(text) {
  const normalized = String(text ?? '').normalize('NFC');
  if (!normalized) return [];
  if (graphemeCache.has(normalized)) {
    return graphemeCache.get(normalized);
  }

  let segments;
  if (khmerSegmenter) {
    segments = Array.from(khmerSegmenter.segment(normalized), (item) => item.segment);
  } else {
    segments = Array.from(normalized);
  }

  if (graphemeCache.size < 200) {
    graphemeCache.set(normalized, segments);
  }
  return segments;
}