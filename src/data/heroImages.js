/**
 * Service hero photos (round 15): each photo is served at four widths so a
 * full-bleed hero is sharp on a retina screen (1440 CSS px x 2 = 2880 device
 * px) without sending the big file to small screens.
 *
 * Files: `${base}-${width}.webp` and `.jpg`, e.g.
 * /images/services/implants-hero-v4-3072.webp. `base` ends in the version
 * (-v4): bump it when a photo changes, images are cached for 30 days.
 *
 * Plain JS, no JSX: the build plugin imports this for the <link rel=preload>.
 */
export const HERO_WIDTHS = [1024, 1536, 2048, 3072];

/* On phones the hero is a tall crop, so the photo is drawn much wider than the
   screen (about 2.8x). 200vw picks the 2048 file on a 2x phone and the 3072
   file on a 3x phone: about 94% of full sharpness, 100 to 165 KB. */
export const HERO_SIZES = '(max-width: 768px) 200vw, 100vw';

export const heroSrcSet = (base, ext) => HERO_WIDTHS.map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');
export const heroFallback = (base) => `${base}-1536.jpg`;
export const hubHero = (category) => `/images/services/hubs/${category}-hero-v4`;
export const IMPLANTS_HERO = '/images/services/implants-hero-v4';
