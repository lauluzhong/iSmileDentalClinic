import React from 'react';

/**
 * Shared thin-line icon set for the treatment pages (owner, 4 Dec 2026).
 * Homepage style: 1.75 stroke, round caps, currentColor (teal or charcoal),
 * no fills, no faces. Not clinically exact by design. Add new icons to
 * ICONS by name; every icon draws inside a 48 x 48 box.
 *
 *   <ServiceIcon name="tooth-gap" size={48} />
 */

// One tooth, about 18 wide x 26 tall, top-left at (0,0). Reused by name.
const TOOTH = 'M5 0C1.6 0 0 3.2.8 7.6c.7 3.8 1.5 8.4 2.4 12.2.6 2.5 2.6 2.3 3-.3l.9-5.2c.3-1.5 2.3-1.5 2.6 0l.9 5.2c.4 2.6 2.4 2.8 3 .3.9-3.8 1.7-8.4 2.4-12.2C16.8 3.2 15.2 0 11.8 0c-1.6 0-2.4.8-3.4.8S6.6 0 5 0Z';
const Tooth = ({ x, y, s = 1, ...rest }) => <path d={TOOTH} transform={`translate(${x} ${y}) scale(${s})`} vectorEffect="non-scaling-stroke" {...rest} />;

const ICONS = {
    // Three teeth at uneven angles.
    crooked: (<><g transform="rotate(-12 9 20)"><Tooth x={4} y={12} s={0.6} /></g><Tooth x={18.5} y={14} s={0.6} /><Tooth x={33} y={11} s={0.6} /><path d="M3 36c7 2 13 2 21 0s14-2 21 0" /></>),
    // A clear tray: a soft U shape with an inner line.
    aligner: (<><path d="M8 16c0 14 7 22 16 22s16-8 16-22" /><path d="M14 16c0 10 4 16 10 16s10-6 10-16" /><path d="M8 16h6M34 16h6" /></>),
    // A tooth with a chipped corner.
    chip: (<><path d="M17 9c-4 0-6 3-5.2 8 .8 4.5 1.8 10 2.9 14.5.7 3 3.1 2.8 3.6-.3l1-6c.4-1.8 2.8-1.8 3.2 0l1 6c.5 3.1 2.9 3.3 3.6.3 1.1-4.5 2.1-10 2.9-14.5.4-2.6 0-4.6-1.2-6l-3.3 3-2.5-3.5c-1.2.5-2 .9-3.3.9-1.4 0-2.2-.8-3.7-.8Z" /><path d="M35 6l3-3M37 10h4" /></>),
    // A flat-topped worn tooth.
    worn: (<><path d="M13 14h22c1 6-.4 12-2 18-.7 3-3.1 2.8-3.6-.3l-1-5c-.4-1.8-2.8-1.8-3.2 0l-1 5c-.5 3.1-2.9 3.3-3.6.3-1.6-6-3-12-1.6-18Z" /><path d="M12 9h24" strokeDasharray="2 3" /></>),
    // A simple smile arc with teeth line.
    smile: (<><path d="M8 20c4 10 10 14 16 14s12-4 16-14" /><path d="M8 20c10 3 22 3 32 0" /><path d="M18 21.5v4M24 22v5M30 21.5v4" /></>),
    // A nose with breath lines.
    breathing: (<><path d="M22 6c-1 8-6 16-6 22 0 3 2 5 5 5 1.5 0 2.5-1 3-2 .5 1 1.5 2 3 2" /><path d="M10 38c3-1.5 6-1.5 9 0M29 38c3-1.5 6-1.5 9 0M14 43c3-1.5 6-1.5 9 0" /></>),
    // A tongue shape resting under an arch.
    tongue: (<><path d="M6 16c6-6 30-6 36 0" /><path d="M14 22c0 10 4 18 10 18s10-8 10-18c-6-2-14-2-20 0Z" /><path d="M24 24v10" /></>),
    // A small tooth with a star.
    'first-visit': (<><Tooth x={12} y={14} s={0.85} /><path d="M37 6l1.5 3 3.3.5-2.4 2.3.6 3.2-3-1.5-3 1.5.6-3.2-2.4-2.3 3.3-.5Z" /></>),
    // A shield.
    shield: (<><path d="M24 5 9 11v11c0 9 6 16 15 20 9-4 15-11 15-20V11Z" /><path d="m17 24 5 5 9-10" /></>),
    // A tooth with ache lines.
    ache: (<><Tooth x={15} y={12} s={1} /><path d="M7 10l4 3M5 20h5M41 10l-4 3M43 20h-5" /></>),
    // A swollen cheek curve beside a tooth.
    swelling: (<><Tooth x={8} y={14} s={0.8} /><path d="M30 8c8 4 12 10 12 16s-4 12-12 16" /><path d="M30 16c4 2 6 5 6 8s-2 6-6 8" /></>),
    // A tooth with a few stain dots.
    stain: (<><Tooth x={15} y={10} s={1} /><path d="M21 16h.01M26 19h.01M22 22h.01" strokeWidth="3" /></>),
    // A calendar.
    calendar: (<><rect x="8" y="11" width="32" height="28" rx="4" /><path d="M8 19h32M16 7v8M32 7v8M17 27h4M27 27h4M17 33h4" /></>),
    // A tooth lying sideways under a gum line.
    stuck: (<><path d="M4 18c7 2 13 2 20 0s13-2 20 0" /><g transform="rotate(-70 21 32)"><Tooth x={14} y={22} s={0.75} /></g></>),
    // Gum line with a drop.
    gums: (<><Tooth x={8} y={8} s={0.7} /><Tooth x={26} y={8} s={0.7} /><path d="M4 30c7-3 13-3 20 0s13 3 20 0" /><path d="M24 34c-2 3-3 4.5-3 6a3 3 0 0 0 6 0c0-1.5-1-3-3-6Z" /></>),
    // Upper and lower teeth not meeting.
    bite: (<><path d="M8 12h32v6c-4 2-8 2-11 0-3 2-7 2-10 0-4 2-8 2-11 0Z" /><path d="M12 36h32v-6c-4-2-8-2-11 0-3-2-7-2-10 0-4-2-8-2-11 0Z" /></>),
    // Teeth with a wire and brackets.
    braces: (<><Tooth x={4} y={12} s={0.6} /><Tooth x={18.5} y={12} s={0.6} /><Tooth x={33} y={12} s={0.6} /><path d="M3 19h42" /><rect x="7.5" y="16.5" width="4" height="5" rx="1" /><rect x="22" y="16.5" width="4" height="5" rx="1" /><rect x="36.5" y="16.5" width="4" height="5" rx="1" /></>),
    // A tooth with a small hole.
    cavity: (<><Tooth x={15} y={10} s={1} /><circle cx="24" cy="17" r="2.5" /></>),
    // A full denture arch.
    denture: (<><path d="M6 30c0-10 8-18 18-18s18 8 18 18" /><path d="M6 30c4 4 10 6 18 6s14-2 18-6" /><path d="M13 21l2 4M19 17l1 4M24 16v4M29 17l-1 4M35 21l-2 4" /></>),

    // A row of teeth with one missing: two teeth, a dashed space, a gum line.
    'tooth-gap': (
        <>
            <Tooth x={3} y={12} s={0.72} />
            <Tooth x={32} y={12} s={0.72} />
            <path d="M18.5 15.5h11M18.5 15.5v9M29.5 15.5v9" strokeDasharray="2 3" />
            <path d="M2 34.5c7 2 13 2 22 0s15-2 22 0" />
        </>
    ),
    // A denture plate with three teeth, tipped off its ridge, two wobble marks.
    'loose-denture': (
        <>
            <g transform="rotate(-8 24 24)">
                <path d="M8 26h32a3 3 0 0 1 0 6H8a3 3 0 0 1 0-6Z" />
                <Tooth x={10.5} y={12} s={0.5} />
                <Tooth x={19.6} y={12} s={0.5} />
                <Tooth x={28.7} y={12} s={0.5} />
            </g>
            <path d="M5 38.5c4 1.6 7 1.6 11 0M32 40.5c4 1.6 7 1.6 11 0" />
        </>
    ),
    // One tooth lifted from the gum, with an upward arrow above it.
    extraction: (
        <>
            <Tooth x={15} y={16} s={1} />
            <path d="M24 3v8M20.5 6.5 24 3l3.5 3.5" />
            <path d="M6 41.5c6-2 12-2 18 0s12 2 18 0" />
        </>
    ),
    // A plain clock.
    time: (
        <>
            <circle cx="24" cy="24" r="17" />
            <path d="M24 14v10l7 4" />
        </>
    ),
    // A cupped hand under a small tooth: care, comfort.
    comfort: (
        <>
            <Tooth x={17.5} y={8} s={0.72} />
            <path d="M6 30c3 0 5 1 7 3l4 3h11c2 0 3-2 1-3l-6-2" />
            <path d="M13 33 9 41M17 36h12c3 0 6-2 9-5l3-3c1.4-1.4-.2-3.4-2-2.4L33 29" />
        </>
    ),
    // A clipboard with a tick: decided at the assessment.
    assessment: (
        <>
            <rect x="11" y="8" width="26" height="33" rx="3" />
            <path d="M19 8V5.5h10V8" />
            <path d="M17.5 25l4.5 4.5 8.5-9" />
        </>
    ),
};

export const SERVICE_ICON_NAMES = Object.keys(ICONS);

export default function ServiceIcon({ name, size = 48, className = '', title }) {
    const body = ICONS[name];
    if (!body) return null;
    return (
        <svg
            viewBox="0 0 48 48"
            width={size}
            height={size}
            className={`service-icon ${className}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            role={title ? 'img' : undefined}
            aria-hidden={title ? undefined : true}
            aria-label={title}
        >
            {body}
        </svg>
    );
}
