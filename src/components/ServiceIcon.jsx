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
