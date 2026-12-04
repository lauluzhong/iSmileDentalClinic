import React from 'react';

/**
 * Shared icon set for the treatment pages.
 * Style B, "Soft badge" (owner's pick, 4 Dec 2026): a rounded pale-blue tile
 * with a deep-teal line glyph and a few solid details. No faces, no text.
 *
 * Every icon shows the tooth. The master tooth is the outline of the "dental"
 * icon from Tabler Icons v3.55.0 (https://tabler.io/icons), licence MIT,
 * Copyright (c) 2020-2026 Pawel Kuna. All icons here are derived from it:
 * the same path, placed, scaled or turned, with small geometric details
 * (straight lines, circle arcs, dots) added on Tabler's 24-unit grid. The
 * chipped and worn teeth are the same path cut with straight lines. The
 * shield, calendar and heart outlines are also Tabler's (same licence).
 *
 * Rules for new icons: build from <Tooth>, use only straight lines and true
 * arcs on the grid, keep the one stroke weight (SW), and keep the single
 * tooth at the standard scale (0.85) so the set stays the same optical size.
 *
 * Geometry: the 24-unit grid sits centred in a 36-unit tile (viewBox
 * -6 -6 36 36, corner radius 10). `size` is the size of the whole tile.
 *
 *   <ServiceIcon name="tooth-gap" size={60} />
 */

const DEEP = 'var(--color-primary-deep, #006E8C)';
const TILE = 'var(--color-tint-blue, #D8EEF5)';
const SW = 1.5;                                    // one stroke weight for the whole set
const S = { fill: DEEP, stroke: 'none' };          // solid detail
const COVER = { fill: TILE, stroke: 'none' };      // hides what sits behind a detail
const FRONT = { fill: TILE };                      // an outlined shape that sits in front of a line

// Tabler "dental" outline (MIT). Occupies x 4..20, y 4..20, centred on (12, 12).
const MASTER = 'M12 5.5c-1.074 -.586 -2.583 -1.5 -4 -1.5c-2.1 0 -4 1.247 -4 5c0 4.899 1.056 8.41 2.671 10.537c.573 .756 1.97 .521 2.567 -.236c.398 -.505 .819 -1.439 1.262 -2.801c.292 -.771 .892 -1.504 1.5 -1.5c.602 0 1.21 .737 1.5 1.5c.443 1.362 .864 2.295 1.262 2.8c.597 .759 2 .993 2.567 .237c1.615 -2.127 2.671 -5.637 2.671 -10.537c0 -3.74 -1.908 -5 -4 -5c-1.423 0 -2.92 .911 -4 1.5';
const CREASE = 'M12 5.5l3 1.5';
// The master with its top cut flat at y 7.6 (worn) and with the top-right corner cut away (chip).
const WORN = 'M4.102 7.6C4.035 8.022 4 8.488 4 9C4 13.899 5.056 17.41 6.671 19.537C7.244 20.293 8.641 20.058 9.238 19.301C9.636 18.796 10.057 17.862 10.5 16.5C10.792 15.729 11.392 14.996 12 15C12.602 15 13.21 15.737 13.5 16.5C13.943 17.862 14.364 18.795 14.762 19.3C15.359 20.059 16.762 20.293 17.329 19.537C18.944 17.41 20 13.9 20 9C20 8.488 19.964 8.022 19.897 7.6Z';
const CHIP = 'M12 5.5C10.926 4.914 9.417 4 8 4C5.9 4 4 5.247 4 9C4 13.899 5.056 17.41 6.671 19.537C7.244 20.293 8.641 20.058 9.238 19.301C9.636 18.796 10.057 17.862 10.5 16.5C10.792 15.729 11.392 14.996 12 15C12.602 15 13.21 15.737 13.5 16.5C13.943 17.862 14.364 18.795 14.762 19.3C15.359 20.059 16.762 20.293 17.329 19.537C18.944 17.41 20 13.9 20 9L17.2 8.6L16.5 6.2L13.871 4.529C13.184 4.83 12.54 5.205 12 5.5';
// Tabler "shield", "calendar" and "heart" outlines (MIT).
const SHIELD = 'M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3';
const CALENDAR = 'M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12M16 3v4M8 3v4M4 11h16';
const HEART = 'M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572';

// Anything drawn on the 24 grid, scaled about its centre (12, 12) and moved to
// (cx, cy), with the stroke divided by the scale so the line weight never changes.
const Place = ({ cx = 12, cy = 12, s = 1, r = 0, children }) => (
    <g transform={`translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(-12 -12)`} strokeWidth={SW / s}>{children}</g>
);
// The master tooth. Standard single-tooth scale is 0.85; the crease is only
// drawn at that size, because it clogs on small teeth.
const Tooth = ({ s = 0.85, d = MASTER, crease = s >= 0.8, front = false, ...rest }) => (
    <Place s={s} {...rest}><path d={d} {...(front ? FRONT : {})} />{crease && <path d={CREASE} />}</Place>
);
// A small badge at the bottom right, with a cover ring so the tooth never touches it.
const BX = 18.6;
const BY = 18.6;
const Badge = ({ children }) => (<><circle cx={BX} cy={BY} r="5.6" {...COVER} /><circle cx={BX} cy={BY} r="3.9" />{children}</>);
const BadgeTooth = () => <Tooth cx={10.6} cy={10.8} />;

const ICONS = {
    // Two teeth leaning into each other.
    crooked: (<><Tooth s={0.6} cx={7.4} cy={12.6} r={-14} /><Tooth s={0.6} cx={16.6} cy={11.4} r={14} front /></>),
    // The tooth with a clear tray over the crown.
    aligner: (<><Tooth cy={13.2} /><path d="M2.8 14.4V10a6.2 6.2 0 0 1 6.2 -6.2h6a6.2 6.2 0 0 1 6.2 6.2v4.4" /></>),
    // The tooth with a corner missing, and the piece.
    chip: (<><Tooth d={CHIP} crease={false} /><path d="M19.2 3l2.6 1.3l-1.9 1.9Z" fill={DEEP} /></>),
    // The tooth with a flat top, and a dotted line where the top used to be.
    worn: (<><Tooth d={WORN} crease={false} cy={12.6} /><path d="M7 5.2h10" strokeDasharray="0.01 3.33" /></>),
    // The tooth with a sparkle.
    smile: (<><Tooth cx={10.6} cy={13.2} /><path d="M19.4 1.8c.3 1.9 1.1 2.7 3 3c-1.9 .3 -2.7 1.1 -3 3c-.3 -1.9 -1.1 -2.7 -3 -3c1.9 -.3 2.7 -1.1 3 -3Z" fill={DEEP} strokeWidth="1" /></>),
    // The tooth with three lines of air beside it.
    breathing: (<><Tooth cx={8.8} /><path d="M17.8 8.4h4.7M17.8 12h3M17.8 15.6h4.7" /></>),
    // An open mouth: top teeth and a solid tongue.
    tongue: (<><ellipse cx="12" cy="12" rx="9.5" ry="7" /><path d="M3.3 9.2h17.4M8 5.65v3.55M12 5v4.2M16 5.65v3.55" /><path d="M6.6 17.76a5.4 5 0 0 1 10.8 0A9.5 7 0 0 1 6.6 17.76Z" fill={DEEP} /></>),
    // A small tooth with a star.
    'first-visit': (<><Tooth s={0.65} cx={10.4} cy={13.8} /><path d="M0 -3L0.764 -1.052L2.853 -0.927L1.236 0.402L1.763 2.427L0 1.3L-1.763 2.427L-1.236 0.402L-2.853 -0.927L-0.764 -1.052Z" transform="translate(18.8 5.4)" fill={DEEP} strokeWidth="1" /></>),
    // The tooth inside a shield.
    shield: (<><Place s={1.12}><path d={SHIELD} /></Place><Tooth s={0.52} cy={11.4} /></>),
    // The tooth with short pain lines on both sides.
    ache: (<><Tooth /><path d="M3.6 7.6L2 6.7M3.2 12H1.4M3.6 16.4L2 17.3M20.4 7.6L22 6.7M20.8 12H22.6M20.4 16.4L22 17.3" /></>),
    // The tooth on a gum line with a solid bump beside it.
    swelling: (<><path d="M1.5 15.5h21" /><Tooth cx={9} front /><path d="M16.8 15.5a2.8 2.8 0 0 1 5.6 0Z" fill={DEEP} /></>),
    // The tooth with speckles.
    stain: (<><Tooth /><circle cx="9.4" cy="10.2" r="0.9" {...S} /><circle cx="13.9" cy="11.8" r="0.9" {...S} /><circle cx="10.9" cy="13.9" r="0.9" {...S} /></>),
    // A calendar page with a tooth on it.
    calendar: (<><Place s={1.1}><path d={CALENDAR} /></Place><Tooth s={0.5} cy={16.2} /></>),
    // The tooth tilted 30 degrees under a straight gum line.
    stuck: (<><path d="M2.5 2.8h19" /><Tooth cy={13.7} r={30} /></>),
    // The tooth standing in a gum line, with a drop.
    gums: (<><path d="M1.3 14.6a24 24 0 0 1 19 0" /><Tooth cx={10.8} front /><path d="M20.8 16.4c.9 1.1 1.3 1.7 1.3 2.3a1.3 1.3 0 0 1 -2.6 0c0 -.6 .4 -1.2 1.3 -2.3Z" fill={DEEP} strokeWidth="1" /></>),
    // An upper and a lower tooth that do not line up.
    bite: (<><Tooth s={0.6} cx={10.2} cy={6.7} r={180} /><Tooth s={0.6} cx={13.8} cy={17.3} /></>),
    // The tooth with a wire and a solid bracket.
    braces: (<><Tooth crease={false} /><path d="M1.8 10.6h20.4" /><rect x="9.9" y="8.5" width="4.2" height="4.2" rx="1.1" fill={DEEP} /></>),
    // The tooth with a solid decay spot.
    cavity: (<><Tooth /><circle cx="10.2" cy="11.4" r="1.9" {...S} /></>),
    // A row of teeth set in a base.
    denture: (<><Tooth s={0.45} cx={5} cy={9.6} /><Tooth s={0.45} cx={12} cy={9.6} /><Tooth s={0.45} cx={19} cy={9.6} /><rect x="1.6" y="11.6" width="20.8" height="6.4" rx="3.2" fill={TILE} /></>),
    // Two teeth with an empty, dotted space between them.
    'tooth-gap': (<><Tooth s={0.5} cx={5.3} /><Tooth s={0.5} cx={18.7} /><path d="M10 15.6h4" strokeDasharray="0.01 2" /></>),
    // The same row of teeth, tipped, with two movement marks.
    'loose-denture': (<><g transform="rotate(-10 12 12)"><Tooth s={0.45} cx={5} cy={9.6} /><Tooth s={0.45} cx={12} cy={9.6} /><Tooth s={0.45} cx={19} cy={9.6} /><rect x="1.6" y="11.6" width="20.8" height="6.4" rx="3.2" fill={TILE} /></g><path d="M20.4 2.2a4 4 0 0 1 2.4 2.6M3.6 21.8a4 4 0 0 1 -2.4 -2.6" /></>),
    // The tooth with an arrow lifting it out.
    extraction: (<><Tooth cy={15.2} /><path d="M12 5.4V1.4M9.7 3.7L12 1.4l2.3 2.3" /></>),
    // The tooth with a small clock.
    time: (<><BadgeTooth /><Badge><path d={`M${BX} ${BY - 2}v2.1l1.3 1.1`} strokeWidth="1.4" /></Badge></>),
    // The tooth with a small heart.
    comfort: (<><BadgeTooth /><Place s={0.5} cx={BX} cy={BY}><path d={HEART} fill={TILE} stroke={TILE} strokeWidth="7" /><path d={HEART} fill={DEEP} strokeWidth="2" /></Place></>),
    // The tooth with a small tick.
    assessment: (<><BadgeTooth /><Badge><path d={`M${BX - 1.7} ${BY + 0.1}l1.2 1.2l2.3 -2.5`} strokeWidth="1.4" /></Badge></>),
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
            strokeWidth={SW}
            strokeLinecap="round"
            strokeLinejoin="round"
            role={title ? 'img' : undefined}
            aria-hidden={title ? undefined : true}
            aria-label={title}
        >
            <rect x="-6" y="-6" width="36" height="36" rx="10" fill={TILE} stroke="none" />
            {body}
        </svg>
    );
}
