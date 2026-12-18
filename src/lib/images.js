const BASE = `${import.meta.env.BASE_URL}images/`

/** Responsive attributes for a generated couple photo (see scripts/optimize-images.mjs). */
export const photo = (name, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw') => ({
  src: `${BASE}${name}-800.webp`,
  srcSet: `${BASE}${name}-480.webp 480w, ${BASE}${name}-800.webp 800w`,
  sizes,
})

/** URL of a decorative asset (frames, textures, backdrops). */
export const decor = (name) => `${BASE}${name}.webp`