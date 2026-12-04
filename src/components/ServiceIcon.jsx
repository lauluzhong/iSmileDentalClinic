import React from 'react';

/**
 * Shared icon set for the treatment pages.
 * Style B, "Soft badge" (owner's pick, 4 Dec 2026): a rounded pale-blue tile
 * with a deep-teal outline glyph. No faces, no text.
 *
 * Glyphs: every icon is an unmodified outline icon from ONE family, Tabler
 * Icons v3.55.0 (https://tabler.io/icons), so the 24-unit grid, round caps
 * and stroke weight are identical across the set. Nothing here is hand-drawn.
 * Licence: MIT, Copyright (c) 2020-2026 Pawel Kuna. The source icon name is
 * recorded beside each entry. Healthicons (CC0) was the first choice but has
 * only six dental glyphs, drawn as filled shapes of uneven weight, so it could
 * not cover the set in one consistent style.
 *
 * Where Tabler has no direct picture of a concept, the nearest clean metaphor
 * from the same family is used. To add an icon, copy the path data of a Tabler
 * outline icon; do not draw one.
 *
 * Geometry: the glyph's 24-unit grid sits centred in a 36-unit tile
 * (viewBox -6 -6 36 36, corner radius 10), so the drawn glyph fills about
 * 55% of the tile. `size` is the size of the whole tile.
 *
 *   <ServiceIcon name="tooth-gap" size={60} />
 */

const DEEP = 'var(--color-primary-deep, #006E8C)';
const TILE = 'var(--color-tint-blue, #D8EEF5)';

// name: path data, one string per path of the source icon.
const ICONS = {
    // Tabler "dental" (MIT): teeth in general: a plain tooth.
    crooked: ['M12 5.5c-1.074 -.586 -2.583 -1.5 -4 -1.5c-2.1 0 -4 1.247 -4 5c0 4.899 1.056 8.41 2.671 10.537c.573 .756 1.97 .521 2.567 -.236c.398 -.505 .819 -1.439 1.262 -2.801c.292 -.771 .892 -1.504 1.5 -1.5c.602 0 1.21 .737 1.5 1.5c.443 1.362 .864 2.295 1.262 2.8c.597 .759 2 .993 2.567 .237c1.615 -2.127 2.671 -5.637 2.671 -10.537c0 -3.74 -1.908 -5 -4 -5c-1.423 0 -2.92 .911 -4 1.5', 'M12 5.5l3 1.5'],
    // Tabler "eye-off" (MIT): discreet, hard to see.
    aligner: ['M10.585 10.587a2 2 0 0 0 2.829 2.828', 'M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87', 'M3 3l18 18'],
    // Tabler "dental-broken" (MIT): a cracked tooth.
    chip: ['M12 5.5c-1.074 -.586 -2.583 -1.5 -4 -1.5c-2.1 0 -4 1.247 -4 5c0 4.899 1.056 8.41 2.671 10.537c.573 .756 1.97 .521 2.567 -.236c.398 -.505 .819 -1.439 1.262 -2.801c.292 -.771 .892 -1.504 1.5 -1.5c.602 0 1.21 .737 1.5 1.5c.443 1.362 .864 2.295 1.262 2.8c.597 .759 2 .993 2.567 .237c1.615 -2.127 2.671 -5.637 2.671 -10.537c0 -3.74 -1.908 -5 -4 -5c-1.423 0 -2.92 .911 -4 1.5', 'M12 5.5l1 2.5l-2 2l2 2'],
    // Tabler "arrow-bar-to-down" (MIT): worn down to a lower line.
    worn: ['M4 20l16 0', 'M12 14l0 -10', 'M12 14l4 -4', 'M12 14l-4 -4'],
    // Tabler "sparkles" (MIT): a fresh, bright smile.
    smile: ['M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6'],
    // Tabler "wind" (MIT): breath, air flow.
    breathing: ['M5 8h8.5a2.5 2.5 0 1 0 -2.34 -3.24', 'M3 12h15.5a2.5 2.5 0 1 1 -2.34 3.24', 'M4 16h5.5a2.5 2.5 0 1 1 -2.34 3.24'],
    // Tabler "repeat" (MIT): a habit that repeats.
    tongue: ['M4 12v-3a3 3 0 0 1 3 -3h13m-3 -3l3 3l-3 3', 'M20 12v3a3 3 0 0 1 -3 3h-13m3 3l-3 -3l3 -3'],
    // Tabler "baby-carriage" (MIT): a very young child.
    'first-visit': ['M6 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M16 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M2 5h2.5l1.632 4.897a6 6 0 0 0 5.693 4.103h2.675a5.5 5.5 0 0 0 0 -11h-.5v6', 'M6 9h14', 'M9 17l1 -3', 'M16 14l1 3'],
    // Tabler "shield-check" (MIT): protection.
    shield: ['M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06', 'M15 19l2 2l4 -4'],
    // Tabler "bolt" (MIT): sharp pain.
    ache: ['M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11'],
    // Tabler "flame" (MIT): inflammation.
    swelling: ['M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.294 -2.333 5.588c0 3.704 3.134 6.706 7 6.706c3.866 0 7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235'],
    // Tabler "coffee" (MIT): coffee and tea stains.
    stain: ['M3 14c.83 .642 2.077 1.017 3.5 1c1.423 .017 2.67 -.358 3.5 -1c.83 -.642 2.077 -1.017 3.5 -1c1.423 -.017 2.67 .358 3.5 1', 'M8 3a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2', 'M12 3a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2', 'M3 10h14v5a6 6 0 0 1 -6 6h-2a6 6 0 0 1 -6 -6v-5', 'M16.746 16.726a3 3 0 1 0 .252 -5.555'],
    // Tabler "calendar-event" (MIT): a date.
    calendar: ['M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12', 'M16 3l0 4', 'M8 3l0 4', 'M4 11l16 0', 'M8 15h2v2h-2l0 -2'],
    // Tabler "arrow-bar-to-up" (MIT): pushing up against a barrier.
    stuck: ['M12 10l0 10', 'M12 10l4 4', 'M12 10l-4 4', 'M4 4l16 0'],
    // Tabler "droplet" (MIT): a drop: bleeding gums.
    gums: ['M7.502 19.423c2.602 2.105 6.395 2.105 8.996 0c2.602 -2.105 3.262 -5.708 1.566 -8.546l-4.89 -7.26c-.42 -.625 -1.287 -.803 -1.936 -.397a1.376 1.376 0 0 0 -.41 .397l-4.893 7.26c-1.695 2.838 -1.035 6.441 1.567 8.546'],
    // Tabler "arrows-diff" (MIT): two rows that do not meet.
    bite: ['M11 16h10', 'M11 16l4 4', 'M11 16l4 -4', 'M13 8h-10', 'M13 8l-4 4', 'M13 8l-4 -4'],
    // Tabler "lock" (MIT): fixed in place.
    braces: ['M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6', 'M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0', 'M8 11v-4a4 4 0 1 1 8 0v4'],
    // Tabler "circle-dot" (MIT): a small hole.
    cavity: ['M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0'],
    // Tabler "replace" (MIT): a replacement set.
    denture: ['M3 4a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4', 'M15 16a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4', 'M21 11v-3a2 2 0 0 0 -2 -2h-6l3 3m0 -6l-3 3', 'M3 13v3a2 2 0 0 0 2 2h6l-3 -3m0 6l3 -3'],
    // Tabler "spacing-horizontal" (MIT): a space between two things.
    'tooth-gap': ['M20 20h-2a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h2', 'M4 20h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2', 'M12 8v8'],
    // Tabler "lock-open" (MIT): no longer held in place.
    'loose-denture': ['M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -6', 'M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M8 11v-5a4 4 0 0 1 8 0'],
    // Tabler "arrow-bar-up" (MIT): lifted out.
    extraction: ['M12 4l0 10', 'M12 4l4 4', 'M12 4l-4 4', 'M4 20l16 0'],
    // Tabler "clock" (MIT): time.
    time: ['M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0', 'M12 7v5l3 3'],
    // Tabler "feather" (MIT): gentle.
    comfort: ['M4 20l10 -10m0 -5v5h5m-9 -1v5h5m-9 -1v5h5m-5 -5l4 -4l4 -4', 'M19 10c.638 -.636 1 -1.515 1 -2.486a3.515 3.515 0 0 0 -3.517 -3.514c-.97 0 -1.847 .367 -2.483 1m-3 13l4 -4l4 -4'],
    // Tabler "clipboard-check" (MIT): checked and agreed at the assessment.
    assessment: ['M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2', 'M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2', 'M9 14l2 2l4 -4'],
};

export const SERVICE_ICON_NAMES = Object.keys(ICONS);

export default function ServiceIcon({ name, size = 60, className = '', title }) {
    const body = ICONS[name];
    if (!body) return null;
    return (
        <svg
            viewBox="-6 -6 36 36"
            width={size}
            height={size}
            className={`service-icon ${className}`}
            fill="none"
            stroke={DEEP}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            role={title ? 'img' : undefined}
            aria-hidden={title ? undefined : true}
            aria-label={title}
        >
            <rect x="-6" y="-6" width="36" height="36" rx="10" fill={TILE} stroke="none" />
            {body.map((d, i) => <path key={i} d={d} />)}
        </svg>
    );
}
