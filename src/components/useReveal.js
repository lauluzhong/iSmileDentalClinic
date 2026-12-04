import { useEffect, useLayoutEffect, useRef } from 'react';

/**
 * The one scroll-reveal for the service pages (hubs and treatment pages):
 * fade + rise + blur clearing, the homepage's motion.
 *
 * Markup:
 *   data-reveal         this element fades in on its own (a heading)
 *   data-reveal-group   each child of this element fades in, 90ms apart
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
 * - A group finishes within about 0.8s: the stagger stops growing at 360ms.
 */
const STEP = 90;
const MAX_DELAY = 360;
const DURATION = 500;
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
            let k = 0;
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                const enough = e.intersectionRatio >= 0.25 || e.intersectionRect.height >= vh() * 0.25;
                if (!enough) return;
                const it = byEl.get(e.target);
                const batch = [e.target];
                if (it && it.group) {
                    pending.forEach((o) => {
                        if (o.group !== it.group || o.el === e.target) return;
                        const r = o.el.getBoundingClientRect();
                        if (r.top < vh() - 40 && r.bottom > 0) batch.push(o.el);
                    });
                }
                batch.forEach((el) => {
                    if (el.classList.contains('rv-in') || !el.hasAttribute('data-rv')) return;
                    show(el, Math.min(k * STEP, MAX_DELAY));
                    k += 1;
                    io.unobserve(el);
                });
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

/** Styles for useReveal and the service-page hero load-in. */
export const REVEAL_CSS = `
    .rv-on [data-rv] { opacity: 0; transform: translateY(18px); filter: blur(5px); }
    .rv-on [data-rv].rv-in {
        opacity: 1; transform: none; filter: blur(0);
        transition: opacity ${DURATION}ms cubic-bezier(0.16,1,0.3,1), transform ${DURATION}ms cubic-bezier(0.16,1,0.3,1), filter ${DURATION}ms cubic-bezier(0.16,1,0.3,1);
        transition-delay: var(--rv-d, 0ms);
    }
    /* Hero on load: the homepage's stagger, in CSS only (no JS, no flash). */
    @media (prefers-reduced-motion: no-preference) {
        @keyframes spx-hero-in {
            from { opacity: 0; transform: translateY(18px); filter: blur(5px); }
            to { opacity: 1; transform: none; filter: none; }
        }
        @keyframes spx-photo-in { from { opacity: 0; } to { opacity: 1; } }
        .spx-hero-copy > * {
            /* backwards, not both: once landed, no filter is left on the text. */
            animation: spx-hero-in 650ms cubic-bezier(0.16,1,0.3,1) backwards;
            animation-delay: calc(var(--hi, 0) * 120ms);
        }
        .spx-hero-copy > :nth-child(2) { --hi: 1; }
        .spx-hero-copy > :nth-child(3) { --hi: 2; }
        .spx-hero-media img { animation: spx-photo-in 900ms ease-out backwards; }
    }
`;
