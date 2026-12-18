/**
 * Always returns root-relative `/images/...` WebP URLs so nested `/invite/:guestSlug`
 * and `/to/:guestSlug` routes never 404.
 */
export function getPortraitSources(baseName) {
  const clean = String(baseName || 'couple-hero').replace(/^\/+|\/+$/g, '');
  const src480 = `/images/${clean}-480.webp`;
  const src800 = `/images/${clean}-800.webp`;
  return {
    src: src800,
    src480,
    src800,
    srcSet: `${src480} 480w, ${src800} 800w`,
  };
}