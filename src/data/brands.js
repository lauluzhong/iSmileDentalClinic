/**
 * Brand strip on the service pages (round 16).
 *
 * ONLY brands confirmed by the clinic manager (4 Dec 2026) or by purchase
 * invoices on file (see Website-audit-2026-12-03/brands-carried.md). Logos
 * come from each brand's own website, unaltered (sources listed in the same
 * file). Do not add a brand here without that confirmation.
 *
 * `h` is the drawn height in px, tuned so the marks look the same weight.
 */
const INVISALIGN = { name: 'Invisalign', src: '/images/brands/invisalign.svg', w: 171, h0: 41, h: 30 };
const DR_CLEAR = { name: 'Dr Clear Aligners', src: '/images/brands/dr-clear-aligners.png', w: 666, h0: 170, h: 34 };
const ANGEL = { name: 'Angel Aligner', src: '/images/brands/angel-aligner.png', w: 1275, h0: 405, h: 46 };
const CLEARSMILE = { name: 'ClearSmile', src: '/images/brands/clearsmile.png', w: 139, h0: 81, h: 40 };
const SMARTEE = { name: 'Smartee', src: '/images/brands/smartee.webp', w: 142, h0: 29, h: 21 };
const DAMON = { name: 'Damon System (Ormco)', src: '/images/brands/damon-braces.svg', w: 280, h0: 50, h: 32 };
// LM Activator: the mark in the header of lm-activator.com (LM-Instruments / LM-Dental, Finland).
const LM_ACTIVATOR = { name: 'LM Activator (LM-Dental)', src: '/images/brands/lm-activator.svg', w: 238, h0: 119, h: 40 };
const MYO_MUNCHEE = { name: 'Myo Munchee', src: '/images/brands/myo-munchee.svg', w: 262, h0: 25, h: 17 };
const OSSTEM = { name: 'Osstem Implant', src: '/images/brands/osstem.png', w: 321, h0: 120, h: 40 };

// Titan removed: a supplier, not an aligner brand (owner, 4 Dec).
const ALIGNERS = [INVISALIGN, ANGEL, CLEARSMILE, SMARTEE, DR_CLEAR];
// Myobrace deliberately absent: no longer used (clinic manager, 4 Dec 2026).
const ACTIVATORS = [LM_ACTIVATOR, MYO_MUNCHEE];

export const PAGE_BRANDS = {
    'services/straighten': ALIGNERS,
    'services/straighten/clear-aligners': ALIGNERS,
    'services/replace': [OSSTEM],
    'services/replace/dental-implants': [OSSTEM],
    'services/straighten/braces': [DAMON],
    'services/children': ACTIVATORS,
    'services/children/myofunctional': ACTIVATORS,
};

export const brandsFor = (pathKey) => PAGE_BRANDS[pathKey] || [];
