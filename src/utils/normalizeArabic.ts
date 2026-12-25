/**
 * Normalizes Arabic and Latin text for forgiving client-side search.
 * Preserves semantic matching across diacritics, Alef variants, Ya/Alef Maqsura,
 * Tatweel, and optionally Ta Marbuta / Ha.
 */
export function normalizeArabic(input: string, foldTaMarbuta = true): string {
  if (!input) return '';
  let out = input
    .toLocaleLowerCase('ar')
    .normalize('NFD')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // diacritics + tatweel
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();

  if (foldTaMarbuta) {
    out = out.replace(/ة/g, 'ه');
  }
  return out;
}

/**
 * Returns a short snippet around the first matched term.
 */
export function buildSnippet(text: string, query: string, radius = 58): string {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  const qNorm = normalizeArabic(query);
  if (!qNorm) return clean.length > radius * 2 ? clean.slice(0, radius * 2) + '…' : clean;

  const hNorm = normalizeArabic(clean);
  const idx = hNorm.indexOf(qNorm);
  if (idx === -1) return clean.length > radius * 2 ? clean.slice(0, radius * 2) + '…' : clean;

  // Approximate character window on original string
  const start = Math.max(0, idx - radius);
  const end = Math.min(clean.length, idx + qNorm.length + radius);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < clean.length ? '…' : '';
  return prefix + clean.slice(start, end).trim() + suffix;
}
