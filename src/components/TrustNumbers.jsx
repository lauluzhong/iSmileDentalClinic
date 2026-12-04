import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Star } from 'lucide-react';
import Style from './Style';
import reviewStats from '../data/review-stats.json';
import reviewData from '../data/google-reviews.json';
import siteNumbers from '../data/site-numbers.json';

/**
 * Kommons-style trust block + stats strip (owner, 4-5 Dec 2026).
 * Exact figures from src/data/site-numbers.json (monthly refresh job
 * overwrites that file). Wording is "cared for", never "trust us".
 *
 * Roll-in: overrides the 21 Oct "no count-up" ruling site-wide (owner,
 * 5 Dec). SSR and first paint show the final exact number. A figure only
 * counts up if it was below the fold at mount, once, at 25% visible,
 * 900ms, ease-out; reduced motion = static. Tabular digits + locked width
 * so nothing shifts.
 */

export const pageNumbers = (slug) => siteNumbers.pages[slug] || null;
export const homeNumbers = siteNumbers.homepage;

const DURATION = 900;
const ease = (t) => 1 - Math.pow(1 - t, 3); // close to cubic-bezier(0.16,1,0.3,1)
const fmt = (n) => Math.round(n).toLocaleString('en-US');

function useRunOnView(threshold = 0.25) {
    const ref = useRef(null);
    const [run, setRun] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el || !('IntersectionObserver' in window)) return undefined;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        let io;
        // Decide after the page's own scroll-to-top has run (parent effects run
        // after children's). Only a strip that is in view on an unscrolled
        // first paint stays static; anything below the fold counts up.
        const t = setTimeout(() => {
            if (window.scrollY < 4 && el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
            io = new IntersectionObserver((es) => {
                if (es.some((e) => e.isIntersecting)) { setRun(true); io.disconnect(); }
            }, { threshold });
            io.observe(el);
        }, 120);
        return () => { clearTimeout(t); if (io) io.disconnect(); };
    }, [threshold]);
    return [ref, run];
}

export function CountUp({ value, run }) {
    const [shown, setShown] = useState(value);
    const [w, setW] = useState(null);
    const span = useRef(null);
    const done = useRef(false);
    useEffect(() => {
        if (!run || done.current) return undefined;
        done.current = true;
        if (span.current) setW(Math.ceil(span.current.getBoundingClientRect().width));
        let f;
        const t0 = performance.now();
        const tick = (now) => {
            const t = Math.min(1, (now - t0) / DURATION);
            setShown(value * ease(t));
            if (t < 1) f = requestAnimationFrame(tick);
        };
        setShown(0);
        f = requestAnimationFrame(tick);
        // Safety net: if frames are throttled (background tab), land on the exact value.
        const safety = setTimeout(() => setShown(value), DURATION + 400);
        return () => { cancelAnimationFrame(f); clearTimeout(safety); };
    }, [run, value]);
    return <span ref={span} className="tn-num" style={w ? { width: w } : undefined}>{fmt(shown)}</span>;
}

const AVATARS = reviewData.reviews.filter((r) => r.avatar).slice(0, 3).map((r) => r.avatar);

/** Left column: "9,716 families cared for." + avatars + rating pills. */
export function TrustHeadline({ families, as: H = 'h2' }) {
    const [ref, run] = useRunOnView();
    return (
        <div className="tn-head" ref={ref}>
            <H className="tn-title"><CountUp value={families} run={run} /> families<br />cared for.</H>
            <Link to="/reviews" className="tn-proof" aria-label={`Read our ${reviewStats.count} Google reviews`}>
                <span className="tn-faces" aria-hidden="true">
                    {AVATARS.map((a) => <img key={a} src={a} alt="" width="40" height="40" loading="lazy" />)}
                    <span className="tn-plus"><Plus size={18} /></span>
                </span>
                <span className="tn-pills">
                    <span className="tn-pill">{reviewStats.rating} <Star size={13} fill="currentColor" /></span>
                    <span className="tn-pill">{reviewStats.count} reviews</span>
                </span>
            </Link>
        </div>
    );
}

const asOfLabel = () => {
    const d = new Date(`${siteNumbers.asOf}T00:00:00`);
    return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
};

/** Full-width strip of 2-3 exact figures. */
export function StatsStrip({ items, asOf = true }) {
    const [ref, run] = useRunOnView();
    return (
        <div className="tn-strip-wrap" ref={ref}>
            <dl className="tn-strip" data-n={items.length} style={{ '--n': items.length }}>
                {items.map((it) => (
                    <div key={it.label} className="tn-item">
                        <dt><CountUp value={it.value} run={run} /></dt>
                        <dd>{it.label}</dd>
                    </div>
                ))}
            </dl>
            {asOf && <p className="tn-asof">Clinic records, as of {asOfLabel()}</p>}
        </div>
    );
}

/** Treatment-page strip: families cared for first, then outcomes. */
export function TrustSection({ slug }) {
    const n = pageNumbers(slug);
    if (!n) return null;
    return (
        <section className="tn-section" aria-label="iSmile in numbers">
            <div className="container" data-reveal><StatsStrip items={n.strip} asOf={false} /></div>
            <TrustStyle />
        </section>
    );
}

export function TrustStyle() {
    return (
        <Style>{`
            .tn-section { padding: 8px 0 56px; background: #fff; }
            .tn-section .tn-strip-wrap { margin-top: 0; }
            .tn-title {
                margin: 0; font-family: var(--font-heading); font-weight: 600; letter-spacing: -0.03em;
                font-size: clamp(28px, 1.6vw + 18px, 44px); line-height: 1.08; color: var(--color-text-charcoal);
            }
            .tn-num { display: inline-block; font-variant-numeric: tabular-nums; text-align: left; }
            .tn-proof { display: inline-flex; flex-direction: column; gap: 12px; margin-top: 28px; text-decoration: none; }
            .tn-faces { display: flex; }
            .tn-faces img, .tn-plus {
                width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 2px solid #fff; margin-left: -10px; flex: none;
            }
            .tn-faces > :first-child { margin-left: 0; }
            .tn-plus { display: grid; place-items: center; background: var(--color-primary-deep); color: #fff; }
            .tn-pills { display: flex; gap: 8px; }
            .tn-pill {
                display: inline-flex; align-items: center; gap: 5px; padding: 6px 14px; border-radius: 10px;
                background: rgba(16,42,51,0.06); color: var(--color-text-slate); font-size: 0.95rem;
                transition: background-color 180ms cubic-bezier(0.16,1,0.3,1);
            }
            .tn-pill svg { color: #E0A500; }
            .tn-proof:hover .tn-pill { background: rgba(16,42,51,0.1); }
            .tn-strip-wrap {
                margin-top: 56px; padding: 44px 0 40px; position: relative;
                background: linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(16,42,51,0.035) 100%);
                box-shadow: 0 1px 0 rgba(16,42,51,0.10);
            }
            .tn-strip { margin: 0; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); }
            .tn-item { text-align: center; padding: 0 12px; }
            .tn-item dt {
                font-family: var(--font-heading); font-weight: 600; letter-spacing: -0.03em; line-height: 1;
                font-size: clamp(28px, 2.6vw + 14px, 64px); color: var(--color-primary-deep);
            }
            .tn-item dd { margin: 10px 0 0; font-size: var(--fs-body, 16px); color: var(--color-text-grey); }
            .tn-asof { margin: 24px 0 0; text-align: center; font-size: 0.8rem; color: var(--color-text-grey); }
            @media (max-width: 768px) {
                .tn-strip-wrap { margin-top: 32px; padding: 28px 0 26px; }
                .tn-section { padding-bottom: 40px; }
                .tn-item { padding: 0 4px; }
                .tn-strip[data-n="4"] { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 24px; }
                .tn-item dd { font-size: 0.82rem; line-height: 1.3; }
            }
        `}</Style>
    );
}
