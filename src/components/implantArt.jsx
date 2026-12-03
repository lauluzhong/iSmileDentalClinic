import React from 'react';

/**
 * Small inline SVG scenes for the implants pilot. iSmile colours only.
 * Motion lives in CSS (.ia-* classes) and only plays when the parent
 * carries .is-active, so nothing moves by itself.
 */
const TEAL = '#4FA3C2';
const DEEP = '#006E8C';
const GUM = '#F3C9D0';
const BONE = '#F4ECDD';
const LINE = '#B9D7E2';

const ToothPath = 'M8 2C3 2 1 8 2.5 15c1 5 2.5 13 4.5 18 1 3 3.5 2.5 4-1l1.5-8c.5-2 2.5-2 3 0l1.5 8c.5 3.5 3 4 4 1 2-5 3.5-13 4.5-18C26.5 8 24.5 2 19.5 2c-2.5 0-4 1.5-5.75 1.5S10.5 2 8 2Z';

const Tooth = ({ x, y, s = 1, className = '', fill = '#fff' }) => (
    <g className={className}><g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d={ToothPath} fill={fill} stroke={LINE} strokeWidth="1.2" />
    </g></g>
);

const Crown = ({ x, y, className = '' }) => (
    <g className={className}><path transform={`translate(${x} ${y})`} d="M4 0C0 0-1 6 1 12h24c2-6 1-12-3-12-2.5 0-4 1.5-6 1.5S6.5 0 4 0Z" fill="#fff" stroke={LINE} strokeWidth="1.2" /></g>
);

const Screw = ({ x, y, className = '' }) => (
    <g className={className}><g transform={`translate(${x} ${y})`}>
        <rect x="0" y="0" width="12" height="26" rx="3" fill="#9FB4BD" />
        {[4, 9, 14, 19].map((t) => <rect key={t} x="-1.5" y={t} width="15" height="2.4" rx="1.2" fill="#7F959E" />)}
    </g></g>
);

const Jaw = () => (
    <>
        <rect x="6" y="52" width="108" height="34" rx="10" fill={BONE} />
        <path d="M6 52h108v10c-12 3-24-3-36 0s-24 3-36 0-24-3-36 0Z" fill={GUM} />
    </>
);

const Frame = ({ children, label }) => (
    <svg viewBox="0 0 120 90" role="img" aria-label={label} className="ia-svg">{children}</svg>
);

/* ---------- "Is this for you?" ---------- */
export const ArtMissing = () => (
    <Frame label="A gap where a tooth is missing">
        <Jaw />
        <Tooth x={14} y={24} />
        <Tooth x={78} y={24} />
        <path className="ia-ghost" d="M48 26c-5 0-7 6-5.5 13s3 12 4.5 14h20c1.5-2 3-7 4.5-14S73 26 68 26c-2.5 0-4 1.5-5.75 1.5S50.5 26 48 26Z" fill="none" stroke={TEAL} strokeWidth="1.6" strokeDasharray="3 3" />
    </Frame>
);

export const ArtDenture = () => (
    <Frame label="A loose denture">
        <rect x="6" y="66" width="108" height="20" rx="10" fill={BONE} />
        <g className="ia-settle">
            <path d="M14 52h92c4 0 6 4 4 8l-2 4H12l-2-4c-2-4 0-8 4-8Z" fill={GUM} />
            <Crown x={20} y={40} />
            <Crown x={47} y={40} />
            <Crown x={74} y={40} />
        </g>
    </Frame>
);

export const ArtExtract = () => (
    <Frame label="A tooth that needs to come out">
        <Jaw />
        <Tooth x={14} y={24} />
        <g className="ia-lift">
            <Tooth x={46} y={24} />
            <path d="M60 28l-3 7 4 4-3 7" fill="none" stroke={DEEP} strokeWidth="1.4" strokeLinecap="round" />
        </g>
        <Tooth x={78} y={24} />
    </Frame>
);

/* ---------- options ---------- */
export const ArtImplant = () => (
    <Frame label="An implant with a crown">
        <Jaw />
        <Screw x={54} y={50} className="ia-rise" />
        <rect x="56" y="42" width="8" height="9" rx="2" fill="#B8C9D0" />
        <Crown x={47} y={30} className="ia-drop" />
    </Frame>
);

export const ArtBridge = () => (
    <Frame label="A bridge joined to the teeth either side">
        <Jaw />
        <Tooth x={14} y={30} />
        <Tooth x={78} y={30} />
        <g className="ia-drop">
            <rect x="16" y="28" width="88" height="14" rx="7" fill="#fff" stroke={TEAL} strokeWidth="1.4" />
            <Crown x={47} y={30} />
        </g>
    </Frame>
);

export const ArtDentureOpt = ArtDenture;

/* ---------- steps ---------- */
export const ArtScan = () => (
    <Frame label="A 3D scan of the jaw">
        <Jaw />
        <Tooth x={14} y={24} />
        <Tooth x={78} y={24} />
        <rect className="ia-scan" x="6" y="20" width="108" height="3" rx="1.5" fill={TEAL} opacity=".7" />
    </Frame>
);
export const ArtPrep = ArtExtract;
export const ArtPlace = () => (
    <Frame label="The implant is placed">
        <Jaw />
        <Tooth x={14} y={24} />
        <Tooth x={78} y={24} />
        <Screw x={54} y={50} className="ia-rise" />
    </Frame>
);
export const ArtBond = () => (
    <Frame label="The bone bonds with the implant">
        <Jaw />
        <Tooth x={14} y={24} />
        <Tooth x={78} y={24} />
        <Screw x={54} y={50} />
        <g className="ia-dots" fill={DEEP}>
            {[[48, 62], [70, 66], [50, 76], [69, 78], [46, 70], [72, 72]].map(([cx, cy]) => <circle key={cx + '-' + cy} cx={cx} cy={cy} r="1.8" />)}
        </g>
    </Frame>
);
export const ArtFitted = ArtImplant;
