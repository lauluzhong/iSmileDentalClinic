import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { isFirstPaint } from '../lib/firstPaint';

/**
 * The one scroll-reveal for the service pages (hubs and treatment pages):
 * fade + rise + blur clearing, the homepage's motion.
 *
 * Markup:
 *   data-reveal         this element fades in on its own (a heading)
 *   data-reveal-group   each child of this element fades in, 160ms apart
 *
 * Rules it keeps:
 * - Nothing is hidden by CSS alone. The hiding class is added here, before
 *   paint, so without JS (or if this fails) everything stays visible.
 * - Anything already on screen at load is left alone (the hero has its own
 *   CSS keyframes).
 * - Plays once. Off under prefers-reduced-motion.
 * - Nothing can stay hidden: an item flicked past unseen is shown at once.
 * - An item shows when 25% of it is visible, or, for an item taller than the
 *   screen, when it fills a quarter of the screen.
 * - When one item of a group shows, its siblings on the same screen show with
 *   it (side-scrolling rails would otherwise leave the next card faded).
 * - Order is by position on screen: top first, then down (left to right on
 *   one row). Each item takes about a second; the stagger stops growing at
 *   640ms so a long list never waits.
 */
// Round 15 (owner): slower and strictly top to bottom.
const STEP = 160;
const MAX_DELAY = 640;
const DURATION = 1050;
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function useReveal() {
    const rootRef = useRef(null);
    useIsoLayoutEffect(() => {
        const root = rootRef.current;
        if (!root || !('IntersectionObserver' in window)) return undefined;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const vh = () => window.innerHeight;
        const items = [];
        root.querySelectorAll('[data-reveal]').forEach((el) => items.push({ el, group: null }));
        root.querySelectorAll('[data-reveal-group]').forEach((g) => {
            [...g.children].forEach((el) => items.push({ el, group: g }));
        });
        // Only what is below the first screen gets hidden.
        const pending = items.filter(({ el }) => el.getBoundingClientRect().top >= vh());
        if (!pending.length) return undefined;
        pending.forEach(({ el }) => el.setAttribute('data-rv', ''));
        root.classList.add('rv-on');

        const timers = [];
        const show = (el, delay) => {
            if (!el.hasAttribute('data-rv') || el.classList.contains('rv-in')) return;
            el.style.setProperty('--rv-d', `${delay}ms`);
            el.classList.add('rv-in');
            // Hand the element back to its own styles once it has landed.
            timers.push(setTimeout(() => {
                el.removeAttribute('data-rv');
                el.classList.remove('rv-in');
                el.style.removeProperty('--rv-d');
            }, delay + DURATION + 80));
        };
        const byEl = new Map(pending.map((it) => [it.el, it]));
        const io = new IntersectionObserver((entries) => {
            const batch = new Set();
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                const enough = e.intersectionRatio >= 0.25 || e.intersectionRect.height >= vh() * 0.25;
                if (!enough) return;
                batch.add(e.target);
                const it = byEl.get(e.target);
                if (it && it.group) {
                    pending.forEach((o) => {
                        if (o.group !== it.group || o.el === e.target) return;
                        const r = o.el.getBoundingClientRect();
                        if (r.top < vh() - 40 && r.bottom > 0) batch.add(o.el);
                    });
                }
            });
            // Top of the screen first, then down; left to right on one row.
            const ordered = [...batch]
                .filter((el) => el.hasAttribute('data-rv') && !el.classList.contains('rv-in'))
                .map((el) => ({ el, r: el.getBoundingClientRect() }))
                .sort((a, b) => (Math.abs(a.r.top - b.r.top) > 8 ? a.r.top - b.r.top : a.r.left - b.r.left));
            ordered.forEach(({ el }, k) => {
                show(el, Math.min(k * STEP, MAX_DELAY));
                io.unobserve(el);
            });
        }, { threshold: [0, 0.25, 0.5] });
        pending.forEach(({ el }) => io.observe(el));

        // A fast flick can carry an item past the screen between two frames,
        // so the observer never sees it. Anything now above the screen is
        // simply shown.
        let raf = 0;
        const sweep = () => {
            raf = 0;
            pending.forEach(({ el }) => {
                if (el.hasAttribute('data-rv') && !el.classList.contains('rv-in') && el.getBoundingClientRect().bottom < 0) {
                    show(el, 0);
                    io.unobserve(el);
                }
            });
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(sweep); };
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            io.disconnect();
            window.removeEventListener('scroll', onScroll);
            if (raf) cancelAnimationFrame(raf);
            timers.forEach(clearTimeout);
            root.classList.remove('rv-on');
            pending.forEach(({ el }) => { el.removeAttribute('data-rv'); el.classList.remove('rv-in'); });
        };
    }, []);
    return rootRef;
}

/**
 * Class for the page root that turns on the hero's load-in animation.
 *
 * First-paint rule: a page that arrived pre-rendered (scripts/prerender-home.js)
 * has its hero on screen before any JS runs, so it must not be hidden and
 * faded back in. Arriving by a link inside the site, the hero is a fresh
 * client render and plays its entrance as before. Frozen per mount.
 */
export function useHeroEntrance() {
    const [enter] = useState(() => !isFirstPaint());
    return enter ? ' spx-enter' : '';
}

/** Styles for useReveal and the service-page hero load-in. */
export const REVEAL_CSS = `
    .rv-on [data-rv] { opacity: 0; transform: translateY(20px); filter: blur(5px); }
    .rv-on [data-rv].rv-in {
        opacity: 1; transform: none; filter: blur(0);
        transition: opacity ${DURATION}ms cubic-bezier(0.16,1,0.3,1), transform ${DURATION}ms cubic-bezier(0.16,1,0.3,1), filter ${DURATION}ms cubic-bezier(0.16,1,0.3,1);
        transition-delay: var(--rv-d, 0ms);
    }
    /* Hero on arrival: the homepage's stagger, in CSS only (no JS, no flash).
       Only under .spx-enter (see useHeroEntrance): a pre-rendered hero is
       already on screen and must stay there. */
    @media (prefers-reduced-motion: no-preference) {
        @keyframes spx-hero-in {
            from { opacity: 0; transform: translateY(20px); filter: blur(5px); }
            to { opacity: 1; transform: none; filter: none; }
        }
        .spx-enter .spx-hero-copy > * {
            /* backwards, not both: once landed, no filter is left on the text. */
            animation: spx-hero-in 1050ms cubic-bezier(0.16,1,0.3,1) backwards;
            animation-delay: calc(var(--hi, 0) * 160ms);
        }
        .spx-hero-copy > :nth-child(2) { --hi: 1; }
        .spx-hero-copy > :nth-child(3) { --hi: 2; }
        /* The photo does not animate (round 16): it shows as soon as it
           arrives, over its blurred placeholder. */
    }
`;
