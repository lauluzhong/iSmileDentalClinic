/**
 * Brand strip on the service pages (round 16).
 *
 * ONLY brands with purchase invoices on file (see
 * Website-audit-2026-12-03/brands-carried.md). Logos come from each brand's
 * own website, unaltered (sources listed in the same file). Do not add a
 * brand here without invoice evidence.
 *
 * `h` is the drawn height in px, tuned so the marks look the same weight.
 */
const INVISALIGN = { name: 'Invisalign', src: '/images/brands/invisalign.svg', w: 171, h0: 41, h: 30 };
const TITAN = { name: 'Titan Digital Solutions', src: '/images/brands/titan-digital-solutions.png', w: 800, h0: 226, h: 36 };
const DR_CLEAR = { name: 'Dr Clear Aligners', src: '/images/brands/dr-clear-aligners.png', w: 666, h0: 170, h: 34 };
const OSSTEM = { name: 'Osstem Implant', src: '/images/brands/osstem.png', w: 321, h0: 120, h: 40 };

const ALIGNERS = [INVISALIGN, TITAN, DR_CLEAR];

export const PAGE_BRANDS = {
    'services/straighten': ALIGNERS,
    'services/straighten/clear-aligners': ALIGNERS,
    'services/replace': [OSSTEM],
    'services/replace/dental-implants': [OSSTEM],
    // Braces: the slot exists, but Damon stays out until a Damon (Ormco)
    // purchase is confirmed. Add it here once confirmed.
    'services/straighten/braces': [],
};

export const brandsFor = (pathKey) => PAGE_BRANDS[pathKey] || [];
