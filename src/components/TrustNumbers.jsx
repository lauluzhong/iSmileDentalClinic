import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Star } from 'lucide-react';
import Style from './Style';
import reviewStats from '../data/review-stats.json';
import reviewData from '../data/google-reviews.json';
import siteNumbers from '../data/site-numbers.json';

/**
 * Kommons-style trust block + stats strip (owner, 4-5 Dec 2026).
 * Exact figures from src/data/site-numbers.json. Wording is "cared for",
 * never "trust us"; no outcome claims ("saved").
 *
 * Motion (round 10, studied from kommonsrealty.com's .stats-stagger):
 * each figure fades up out of a light blur WHILE it counts from zero,
 * one after another. Theirs is 2s per item, 200ms apart and replays; ours
 * is 700ms rise + 900ms count, 90ms apart (whole strip under 1.2s), once.
 * SSR, no-JS, reduced motion and anything in view on first paint show the
 * final exact number, static. Only a strip that starts below the fold is
 * armed (hidden) and plays when 25% of it is on screen.
 */

export const pageNumbers = (slug) => siteNumbers.pages[slug] || null;
export const homeNumbers = siteNumbers.homepage;
/** Hub strip: figures copied from the hub's treatment pages (no hub totals). */
export const hubNumbers = (cat) => (siteNumbers.hubs && siteNumbers.hubs[cat] ? siteNumbers.hubs[cat].strip : null);

const DURATION = 900;
const STAGGER = 90;
const ease = (t) => 1 - Math.pow(1 - t, 3); // close to cubic-bezier(0.16,1,0.3,1)
const fmt = (n) => Math.round(n).toLocaleString('en-US');
// Width of a formatted figure in digit widths (a comma is about half a digit).
const chars = (n) => { const t = fmt(n); const c = (t.match(/,/g) || []).length; return t.length - c * 0.55; };

/** phase: 'rest' (static) -> 'armed' (below the fold, waiting) -> 'run'. */
function useRunOnView(threshold = 0.25) {
    const ref = useRef(null);
    const [phase, setPhase] = useState('rest');
    useEffect(() => {
        const el = ref.current;
        if (!el || !('IntersectionObserver' in window)) return undefined;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        let io;
        // Decide after the page's own scroll-to-top has run (parent effects run
        // after children's). A strip that is in view on an unscrolled first
        // paint stays static; anything below the fold is armed.
        const t = setTimeout(() => {
            setPhase('armed');
            // In view on first paint: play once the hero has settled.
            if (window.scrollY < 4 && el.getBoundingClientRect().top < window.innerHeight * 0.9) {
                setTimeout(() => setPhase('run'), 450);
                return;
            }
            io = new IntersectionObserver((es) => {
                if (es.some((e) => e.isIntersecting)) { setPhase('run'); io.disconnect(); }
            }, { threshold });
            io.observe(el);
        }, 120);
        return () => { clearTimeout(t); if (io) io.disconnect(); };
    }, [threshold]);
    return [ref, phase];
}

export function CountUp({ value, run, delay = 0 }) {
    const [shown, setShown] = useState(value);
    const [w, setW] = useState(null);
    const span = useRef(null);
    const done = useRef(false);
    useEffect(() => {
        if (!run || done.current) return undefined;
        done.current = true;
        if (span.current) setW(Math.ceil(span.current.getBoundingClientRect().width));
        let f;
        let t0;
        const tick = (now) => {
            const t = Math.min(1, (now - t0) / DURATION);
            setShown(value * ease(t));
            if (t < 1) f = requestAnimationFrame(tick);
            else { setShown(value); setW(null); }
        };
        setShown(0);
        const start = setTimeout(() => { t0 = performance.now(); f = requestAnimationFrame(tick); }, delay);
        // Safety net: if frames are throttled (background tab), land on the exact value.
        const safety = setTimeout(() => { setShown(value); setW(null); }, delay + DURATION + 400);
        return () => { clearTimeout(start); cancelAnimationFrame(f); clearTimeout(safety); };
    }, [run, value, delay]);
    return <span ref={span} className="tn-num" style={w ? { width: w } : undefined}>{fmt(shown)}</span>;
}

const AVATARS = reviewData.reviews.filter((r) => r.avatar).slice(0, 3).map((r) => r.avatar);

/** Left column: "9,716 families have trusted us for 20 years." + avatars +
 *  rating pills + "Petaling Jaya, since 2006". The owner chose "trusted us"
 *  for this one line (4 Dec 2026); every other label stays "cared for". */
export function TrustHeadline({ families, as: H = 'h2' }) {
    // The figure is static here (owner, round 14): it arrives with the line's
    // own fade-in. Only the number strips count up.
    return (
        <div className="tn-head">
            <H className="tn-title"><span className="tn-num">{fmt(families)}</span> families have trusted us for 20 years.</H>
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
            <p className="tn-since">Petaling Jaya, since 2006</p>
        </div>
    );
}

/** Full-width strip of 3-4 exact figures. */
export function StatsStrip({ items }) {
    const [ref, phase] = useRunOnView();
    const ch = Math.max(...items.map((it) => chars(it.value)));
    return (
        <div className={`tn-strip-wrap tn-${phase}`} ref={ref}>
            <dl className="tn-strip" data-n={items.length} style={{ '--n': items.length, '--ch': ch.toFixed(2) }}>
                {items.map((it, i) => (
                    <div key={it.label} className="tn-item" style={{ '--i': i }}>
                        <dt><CountUp value={it.value} run={phase === 'run'} delay={i * STAGGER} /></dt>
                        <dd>{it.label}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

/** Full-bleed band (fade + hairline edge to edge); figures stay in the container. */
export function StatsBand({ items }) {
    return (
        <div className="tn-band"><div className="container"><StatsStrip items={items} /></div></div>
    );
}

/** Treatment-page strip: families cared for first, then outcomes. */
export function TrustSection({ slug }) {
    const n = pageNumbers(slug);
    if (!n) return null;
    return (
        <section className="tn-section" aria-label="iSmile in numbers">
            <StatsBand items={n.strip} />
            <TrustStyle />
        </section>
    );
}

export function TrustStyle() {
    return (
        <Style>{`
            .tn-section { padding: 8px 0 56px; background: #fff; }
                        .tn-title {
                margin: 0; font-family: var(--font-heading); font-weight: 600; letter-spacing: -0.03em;
                font-size: clamp(28px, 1.6vw + 18px, 44px); line-height: 1.08; color: var(--color-text-charcoal);
            }
            .tn-title { text-wrap: balance; max-width: 15em; }
            .tn-since { margin: 14px 0 0; font-size: 0.875rem; line-height: 1.5; color: var(--color-text-grey); }
            .tn-num { display: inline-block; font-variant-numeric: tabular-nums; text-align: left; }
            .tn-item .tn-num { text-align: center; }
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
            /* The band runs edge to edge: fade and hairline are on .tn-band,
               the figures sit in the container inside it. */
            .tn-band {
                margin-top: 56px;
                background: linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(16,42,51,0.035) 100%);
                box-shadow: 0 1px 0 rgba(16,42,51,0.10);
            }
            .tn-section .tn-band { margin-top: 0; }
            .tn-strip-wrap { padding: 48px 0 44px; position: relative; container-type: inline-size; }
            .tn-strip { --cols: var(--n); margin: 0; display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); }
            .tn-item { text-align: center; padding: 0 12px; }
            /* The second declaration also fits the longest figure of the strip
               to its column (cqw), so 119,823 never wraps or spills; browsers
               without container units keep the first. */
            .tn-item dt {
                font-family: var(--font-heading); font-weight: 600; letter-spacing: -0.04em; line-height: 1;
                white-space: nowrap; color: var(--color-primary-deep);
                font-size: clamp(34px, 4.2vw, 60px);
                font-size: clamp(34px, min(4.4vw, (100cqw / var(--cols) - 28px) / (var(--ch) * 0.6)), 64px);
            }
            .tn-item dd { margin: 12px 0 0; font-size: 1rem; line-height: 1.35; color: var(--color-text-grey); }
            @media (max-width: 768px) {
                /* Phones (Kommons): one small row, three across; a 4th or 5th
                   figure sits centred on a second row. Hairline above, fade
                   behind the lower part. */
                .tn-band { margin-top: 32px; box-shadow: 0 -1px 0 rgba(16,42,51,0.10), 0 1px 0 rgba(16,42,51,0.10); }
                .tn-strip-wrap { padding: 26px 0 24px; }
                .tn-section { padding-bottom: 40px; }
                .tn-strip { --cols: 3; display: flex; flex-wrap: wrap; justify-content: center; row-gap: 22px; }
                .tn-item { flex: 0 0 33.333%; box-sizing: border-box; padding: 0 4px; }
                .tn-item dt {
                    font-size: clamp(24px, 7.4vw, 30px);
                    font-size: clamp(20px, min(7.6vw, (100cqw / 3 - 8px) / (var(--ch) * 0.6)), 30px);
                }
                .tn-item dd { margin-top: 6px; font-size: 0.72rem; line-height: 1.3; }
            }
            /* Roll-in: fade up out of a light blur while the figure counts. */
            @keyframes tn-rise {
                from { opacity: 0; transform: translateY(18px); filter: blur(5px); }
                to { opacity: 1; transform: none; filter: blur(0); }
            }
            .tn-armed .tn-item, .tn-armed .tn-title .tn-num { opacity: 0; }
            .tn-run .tn-item, .tn-run .tn-title .tn-num {
                animation: tn-rise 700ms cubic-bezier(0.16,1,0.3,1) both;
                animation-delay: calc(var(--i, 0) * 90ms);
            }
            @media (prefers-reduced-motion: reduce) {
                .tn-armed .tn-item, .tn-armed .tn-title .tn-num { opacity: 1; }
                .tn-run .tn-item, .tn-run .tn-title .tn-num { animation: none; }
            }
        `}</Style>
    );
}
