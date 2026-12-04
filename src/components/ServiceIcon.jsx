import React from 'react';

/**
 * Shared icon set for the treatment pages.
 * Style B, "Soft badge" (owner's pick, 4 Dec 2026): every icon sits in a
 * rounded pale-blue tile, drawn with 2-unit round line strokes in deep teal,
 * white-filled teeth and shapes, and solid deep-teal details. No faces, no
 * text. Not clinically exact by design.
 *
 * Each icon draws inside a 48 x 48 box; the tile adds 8 units of padding on
 * every side (viewBox -8 -8 64 64, corner radius 18). `size` is the size of
 * the whole tile, so the tile and its radius stay in proportion everywhere.
 * Colours come from src/index.css.
 *
 *   <ServiceIcon name="tooth-gap" size={60} />
 */

const DEEP = 'var(--color-primary-deep, #006E8C)';
const TILE = 'var(--color-tint-blue, #D8EEF5)';
const W = { fill: '#fff' };   // white-filled shape with a teal outline
const S = { fill: DEEP };     // solid teal detail

// One tooth, about 18 wide x 26 tall, top-left at (0,0). Reused by name.
// The stroke is divided by the scale so every tooth keeps a 2-unit line.
const TOOTH = 'M5 0C1.6 0 0 3.2.8 7.6c.7 3.8 1.5 8.4 2.4 12.2.6 2.5 2.6 2.3 3-.3l.9-5.2c.3-1.5 2.3-1.5 2.6 0l.9 5.2c.4 2.6 2.4 2.8 3 .3.9-3.8 1.7-8.4 2.4-12.2C16.8 3.2 15.2 0 11.8 0c-1.6 0-2.4.8-3.4.8S6.6 0 5 0Z';
const Tooth = ({ x, y, s = 1, ...rest }) => <path d={TOOTH} transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s} {...W} {...rest} />;
// Four-point sparkle centred on (cx, cy).
const Spark = ({ cx, cy, r = 4 }) => {
    const k = r * 0.28;
    return <path d={`M${cx} ${cy - r}l${k} ${r - k} ${r - k} ${k} ${k - r} ${k} ${-k} ${r - k} ${-k} ${k - r} ${k - r} ${-k} ${r - k} ${-k}Z`} {...S} />;
};
const STAR = 'M37.5 5l1.8 3.6 4 .6-2.9 2.8.7 3.9-3.6-1.9-3.6 1.9.7-3.9-2.9-2.8 4-.6Z';

const ICONS = {
    // Three teeth at uneven angles over a gum line.
    crooked: (<><path d="M3 37c7 2 13 2 21 0s14-2 21 0" /><g transform="rotate(-13 9 20)"><Tooth x={3.5} y={12} s={0.62} /></g><Tooth x={18.4} y={15} s={0.62} /><g transform="rotate(11 39 20)"><Tooth x={33.3} y={11} s={0.62} /></g></>),
    // A clear tray: a soft white U shape.
    aligner: (<><path d="M7 14c0 15 7 24 17 24s17-9 17-24h-7c0 11-4 17-10 17s-10-6-10-17Z" {...W} /><Spark cx={24} cy={12} r={5} /></>),
    // A tooth with a chipped corner and the broken piece.
    chip: (<><path d="M17 9c-4 0-6 3-5.2 8 .8 4.5 1.8 10 2.9 14.5.7 3 3.1 2.8 3.6-.3l1-6c.4-1.8 2.8-1.8 3.2 0l1 6c.5 3.1 2.9 3.3 3.6.3 1.1-4.5 2.1-10 2.9-14.5.4-2.6 0-4.6-1.2-6l-3.3 3-2.5-3.5c-1.2.5-2 .9-3.3.9-1.4 0-2.2-.8-3.7-.8Z" transform="translate(0 3)" {...W} /><path d="M34.5 8.5l6-3-1.5 6.5Z" {...S} /></>),
    // A flat-topped worn tooth, with the height it has lost.
    worn: (<><path d="M13 16h22c1 6-.4 12-2 18-.7 3-3.1 2.8-3.6-.3l-1-5c-.4-1.8-2.8-1.8-3.2 0l-1 5c-.5 3.1-2.9 3.3-3.6.3-1.6-6-3-12-1.6-18Z" {...W} /><path d="M13 9.5h22" strokeDasharray="0.1 4.2" strokeWidth="2.6" /></>),
    // A smile with a teeth line and a sparkle.
    smile: (<><path d="M6 20c11 3.4 25 3.4 36 0-4 11-10.5 16-18 16S10 31 6 20Z" {...W} /><path d="M17 23v5M24 23.6v6M31 23v5" /><Spark cx={39} cy={9} r={5} /></>),
    // A nose with breath lines.
    breathing: (<><path d="M22 5c-1 8-7 16-7 22 0 3.4 2.4 5.6 5.6 5.6 1.6 0 2.8-1 3.4-2.2.6 1.2 1.8 2.2 3.4 2.2 3.2 0 5.2-2.4 4.6-5.6C31 21 26 13 26 5Z" {...W} /><path d="M9 39c3-1.6 6-1.6 9 0M30 39c3-1.6 6-1.6 9 0M19.5 44c3-1.6 6-1.6 9 0" /></>),
    // Closed lips with a solid tongue below.
    tongue: (<><path d="M15.5 21v9c0 6.5 3.5 11.5 8.5 11.5s8.5-5 8.5-11.5v-9Z" {...S} /><path d="M24 26v8" stroke="#fff" /><path d="M5 17c5-5 9.5-6.5 13.5-4.5 2.2 1.1 3.5 1.7 5.5 1.7s3.3-.6 5.5-1.7C33.5 10.5 38 12 43 17c-4.5 4-10.5 5.5-19 5.5S9.5 21 5 17Z" {...W} /><path d="M11 17.5c8 1.4 18 1.4 26 0" /></>),
    // A small tooth with a star.
    'first-visit': (<><path d="M17 14c-4 0-6.5 3.5-5.5 8.5.6 3.2 1.4 6.5 2.3 9.5.8 2.6 3.3 2.4 3.8-.3l.6-3c.4-1.8 2.9-1.8 3.3 0l.6 3c.5 2.7 3 2.9 3.8.3.9-3 1.7-6.3 2.3-9.5 1-5-1.5-8.5-5.5-8.5-1.9 0-2.6.9-3.9.9s-2-.9-3.8-.9Z" {...W} /><path d={STAR} {...S} /></>),
    // A shield with a tick.
    shield: (<><path d="M24 4 8 10.5V22c0 9.5 6.5 16.5 16 21 9.5-4.5 16-11.5 16-21V10.5Z" {...W} /><path d="m16.5 23.5 5.5 5.5 9.5-10.5" strokeWidth="2.6" /></>),
    // A tooth with ache lines on both sides.
    ache: (<><Tooth x={14.6} y={11} s={1.05} /><path d="M6 9l4.5 3.5M3.5 20H9M42 9l-4.5 3.5M44.5 20H39" /><path d="M24 2.5v4" /></>),
    // A tooth beside a solid swollen bump on the gum.
    swelling: (<><Tooth x={4} y={8} s={0.95} /><path d="M26 35c0-7.5 3.8-12.5 8.5-12.5S43 27.5 43 35Z" {...S} /><path d="M3 35h42" strokeWidth="2.6" /></>),
    // A tooth with a few stain spots.
    stain: (<><Tooth x={13.6} y={9} s={1.15} /><circle cx="20.5" cy="16.5" r="1.9" {...S} /><circle cx="27.5" cy="19" r="1.5" {...S} /><circle cx="22.5" cy="23.5" r="1.2" {...S} /></>),
    // A calendar with a solid header.
    calendar: (<><rect x="7" y="10" width="34" height="31" rx="5" {...W} /><path d="M7 20v-5a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v5Z" {...S} /><path d="M16 5.5v6M32 5.5v6" strokeWidth="2.6" /><path d="M15.5 27.5h4M26 27.5h4M15.5 34h4" strokeWidth="2.6" /></>),
    // A tooth lying sideways under a gum line.
    stuck: (<><g transform="rotate(-78 24 31)"><Tooth x={15} y={18} s={1} /></g><path d="M3 12c7 2.4 13 2.4 21 0s14-2.4 21 0" strokeWidth="2.6" /></>),
    // Two teeth, a gum line and a drop.
    gums: (<><Tooth x={7} y={5} s={0.8} /><Tooth x={26.6} y={5} s={0.8} /><path d="M3 29c7-3 13-3 21 0s14 3 21 0" /><path d="M24 33.5c-2.4 3.4-3.6 5.2-3.6 7a3.6 3.6 0 0 0 7.2 0c0-1.8-1.2-3.6-3.6-7Z" {...S} /></>),
    // Upper and lower teeth not meeting.
    bite: (<><path d="M5 9h32v8c-4 2.4-8 2.4-10.7 0-2.6 2.4-6.6 2.4-10.6 0-2.7 2.4-6.7 2.4-10.7 0Z" {...W} /><path d="M11 39h32v-8c-4-2.4-8-2.4-10.7 0-2.6-2.4-6.6-2.4-10.6 0-2.7-2.4-6.7-2.4-10.7 0Z" {...W} /><path d="M15.7 9v4M26.3 9v4M21.7 39v-4M32.3 39v-4" /></>),
    // Teeth with a wire and solid brackets.
    braces: (<><Tooth x={2.5} y={12} s={0.72} /><Tooth x={17.5} y={12} s={0.72} /><Tooth x={32.5} y={12} s={0.72} /><path d="M2 20.5h44" /><rect x="7" y="18" width="4" height="5" rx="1.2" {...S} /><rect x="22" y="18" width="4" height="5" rx="1.2" {...S} /><rect x="37" y="18" width="4" height="5" rx="1.2" {...S} /><path d="M9 38c7 2.6 23 2.6 30 0" /></>),
    // A tooth with a small solid hole.
    cavity: (<><Tooth x={13.6} y={9} s={1.15} /><path d="M20 16.5c1.6-1.6 6.2-1.2 7.6.6.8 2.6-1.2 4.8-3.8 4.8s-4.6-2.6-3.8-5.4Z" {...S} /></>),
    // A full denture arch.
    denture: (<><path d="M5 31c0-11 8.5-20 19-20s19 9 19 20c-4 4.5-10.5 6.5-19 6.5S9 35.5 5 31Z" {...W} /><path d="M12 21l2.2 4.5M18.5 16.5l1.2 4.8M24 15v5M29.5 16.5l-1.2 4.8M36 21l-2.2 4.5" /><path d="M11 30.5c4 2 8 2.8 13 2.8s9-.8 13-2.8" /></>),

    // A row of teeth with one missing: two teeth, a dashed space, a gum line.
    'tooth-gap': (
        <>
            <Tooth x={2} y={11} s={0.78} />
            <Tooth x={32} y={11} s={0.78} />
            <path d="M19.5 14.5h9M19.5 14.5v10M28.5 14.5v10" strokeDasharray="2 3.4" />
            <path d="M2 36c7 2 13 2 22 0s15-2 22 0" />
        </>
    ),
    // A solid denture plate with three teeth, tipped off its ridge, two wobble marks.
    'loose-denture': (
        <>
            <g transform="rotate(-8 24 24)">
                <path d="M8 25h32a3.5 3.5 0 0 1 0 7H8a3.5 3.5 0 0 1 0-7Z" {...S} />
                <Tooth x={9.5} y={10} s={0.56} />
                <Tooth x={19} y={10} s={0.56} />
                <Tooth x={28.5} y={10} s={0.56} />
            </g>
            <path d="M5 39.5c4 1.6 7 1.6 11 0M32 41.5c4 1.6 7 1.6 11 0" />
        </>
    ),
    // One tooth lifted from the gum, with a solid upward arrow above it.
    extraction: (
        <>
            <Tooth x={15} y={16} s={1} />
            <path d="M24 12V6" strokeWidth="2.6" />
            <path d="M19 7.5 24 1.5l5 6Z" {...S} />
            <path d="M5 42.5c6-2 13-2 19 0s13 2 19 0" />
        </>
    ),
    // A plain clock.
    time: (
        <>
            <circle cx="24" cy="24" r="18" {...W} />
            <path d="M24 13v11l7.5 4.5" strokeWidth="2.6" />
            <circle cx="24" cy="24" r="1.6" {...S} />
        </>
    ),
    // A cupped hand under a small tooth: care, comfort.
    comfort: (
        <>
            <Tooth x={17} y={4} s={0.8} />
            <path d="M5 31c3 0 5 1 7 3l4 3h11c2 0 3-2 1-3l-6-2" />
            <path d="M12 34 8 42M16 37h12c3 0 6-2 9-5l3-3c1.4-1.4-.2-3.4-2-2.4L32 30" />
        </>
    ),
    // A clipboard with a solid clip and a tick: decided at the assessment.
    assessment: (
        <>
            <rect x="10" y="8" width="28" height="35" rx="4" {...W} />
            <rect x="18" y="3.5" width="12" height="7" rx="2" {...S} />
            <path d="M17 26.5l4.8 4.8 9.2-9.8" strokeWidth="2.6" />
        </>
    ),
};

export const SERVICE_ICON_NAMES = Object.keys(ICONS);

export default function ServiceIcon({ name, size = 60, className = '', title }) {
    const body = ICONS[name];
    if (!body) return null;
    return (
        <svg
            viewBox="-8 -8 64 64"
            width={size}
            height={size}
            className={`service-icon ${className}`}
            fill="none"
            stroke={DEEP}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            role={title ? 'img' : undefined}
            aria-hidden={title ? undefined : true}
            aria-label={title}
        >
            <rect x="-8" y="-8" width="64" height="64" rx="18" fill={TILE} stroke="none" />
            {body}
        </svg>
    );
}
