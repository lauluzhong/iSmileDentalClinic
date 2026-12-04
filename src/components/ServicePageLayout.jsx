import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import Button from './Button';
import FaqAccordion from './FaqAccordion';
import { HERO_SIZES, heroSrcSet, heroFallback } from '../data/heroImages';
import heroPlaceholders from '../data/hero-placeholders.json';
import { brandsFor } from '../data/brands';
import RelatedReading from './RelatedReading';
import Style from './Style';
import { wholeReview } from './reviewText';
import reviewData from '../data/google-reviews.json';
import LoopVideo from './LoopVideo';
import ServiceIcon from './ServiceIcon';
import { TrustSection } from './TrustNumbers';
import useReveal, { REVEAL_CSS, useHeroEntrance } from './useReveal';

/**
 * PILOT treatment-page template (audit 3 Dec 2026, section 3), first used on
 * Dental Implants. Round 3 (4 Dec): speaks the homepage's language: Outfit
 * headings with one Georgia-italic accent, hairlines instead of boxes,
 * slate body text, teal only for small marks. Interactivity stays (tabs,
 * stepper, phone carousels); the mascot video is the only playful element.
 */
const firstName = (a) => a.split(' ')[0].replace(/^./, (c) => c.toUpperCase());
const pad = (n) => String(n).padStart(2, '0');

/** Wrap one existing phrase of a heading in <em> (homepage serif italic). */
const accent = (text, phrase) => {
    const i = phrase ? text.indexOf(phrase) : -1;
    if (i === -1) return text;
    return <>{text.slice(0, i)}<em>{phrase}</em>{text.slice(i + phrase.length)}</>;
};

/** Implant situations as cards: a row on desktop, a snap rail with dots on phone. */
function FitCards({ items }) {
    const rail = useRef(null);
    const [n, setN] = useState(0);
    const onScroll = () => {
        const el = rail.current;
        if (!el || !el.firstElementChild) return;
        const w = el.firstElementChild.getBoundingClientRect().width + 14;
        setN(Math.min(items.length - 1, Math.round(el.scrollLeft / w)));
    };
    const goTo = (k) => {
        const el = rail.current;
        const card = el && el.children[k];
        if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 16, behavior: 'smooth' });
    };
    return (
        <>
            <div className="spx-rail spx-fit-rail" ref={rail} onScroll={onScroll} data-reveal-group>
                {items.map((it, k) => (
                    <article className="spx-fit-card" key={it.h}>
                        <ServiceIcon name={it.icon} size={68} className="spx-fit-icon" />
                        <div className="spx-fit-body">
                            <h3>{it.h}</h3>
                            <p>{it.p}</p>
                        </div>
                    </article>
                ))}
            </div>
            <div className="spx-dots" role="tablist" aria-label="Cards">
                {items.map((it, k) => (
                    <button key={it.h} type="button" role="tab" aria-selected={k === n} aria-label={it.h} className={k === n ? 'is-active' : ''} onClick={() => goTo(k)}><span /></button>
                ))}
            </div>
        </>
    );
}

/**
 * Reviews in the homepage's own proof treatment (Home.jsx .proof-quotes):
 * hairline columns on desktop, snap carousel on phone, real Google profile
 * photo as a 36px round avatar. Styles copied verbatim below, not restyled.
 */
const titleName = (a) => a.replace(/\b\w/g, (c) => c.toUpperCase());
function ReviewText({ text }) {
    const ref = useRef(null);
    const [open, setOpen] = useState(false);
    const [long, setLong] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (el) setLong(el.scrollHeight > el.clientHeight + 2);
    }, [text]);
    return (
        <blockquote>
            <p ref={ref} className={open ? 'is-open' : ''}>“{text}”</p>
            {(long || open) && (
                <button type="button" className="spx-more" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
                    {open ? 'Show less' : 'Read more'}
                </button>
            )}
        </blockquote>
    );
}

export function ReviewCards({ authors }) {
    const picks = authors.map((item) => {
        const r = wholeReview(typeof item === 'string' ? item : item.author);
        if (!r) return null;
        const src = reviewData.reviews.find((x) => x.author === r.author);
        return { ...r, avatar: src && src.avatar };
    }).filter(Boolean).slice(0, 3);
    if (!picks.length) return null;
    return (
        <section className="spx-reviews" aria-label="Google reviews">
            <div className="container">
                <h2 className="section-title" data-reveal>What our patients <em>say</em></h2>
                <div className="spx-rail spx-review-rail" data-reveal-group>
                    {picks.map((q) => (
                        <figure key={q.author} className="spx-review">
                            <ReviewText text={q.text} />
                            <figcaption>
                                {q.avatar
                                    ? <img src={q.avatar} alt="" aria-hidden="true" loading="eager" width="36" height="36" />
                                    : <span className="spx-mono" aria-hidden="true">{q.author[0].toUpperCase()}</span>}
                                <span>{firstName(q.author)} · Google review</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
                <Link to="/reviews" className="spx-compare-link spx-all-reviews" data-reveal>Read all reviews <ArrowRight size={16} /></Link>
            </div>
        </section>
    );
}

/** A tiny blurred copy of the hero photo (32px, inline) painted behind it, so
 *  the hero is never an empty box while the photo arrives. */
export function heroPlaceholderStyle(base, position) {
    const data = base && heroPlaceholders[base];
    if (!data) return undefined;
    return { backgroundImage: `url(${data})`, backgroundSize: 'cover', backgroundPosition: position || '50% 50%' };
}

/** Quiet row of the brands we use on this page: grey marks, colour on hover
 *  (desktop only). Renders nothing when the page has no brands. */
export function BrandStrip({ brands }) {
    if (!brands || !brands.length) return null;
    return (
        <section className="spx-brands" aria-label="Brands we use">
            <div className="container">
                <p className="spx-brands-label">Brands we use</p>
                <ul className="spx-brands-row">
                    {brands.map((b) => (
                        <li key={b.name}>
                            <img src={b.src} alt={b.name} width={Math.round(b.w * b.h / b.h0)} height={b.h} style={{ '--bh': `${b.h}px` }} loading="eager" decoding="async" />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

/** The template's styles, shared with the hub pages (Services.jsx). */
export function SpxStyle() {
    return <Style>{SPX_CSS + REVEAL_CSS}</Style>;
}

const SPX_CSS = `
                .spx { --ease: cubic-bezier(0.16,1,0.3,1); --hl: rgba(16,42,51,0.12); }
                .spx .section-title {
                    margin: 0; font-family: var(--font-heading); font-size: var(--fs-h2); font-weight: 700;
                    line-height: 1.12; letter-spacing: -0.03em; color: var(--color-text-charcoal); text-wrap: balance;
                }
                .spx-sec { padding: var(--space-section-lg) 0 0; }
                .spx-intro, .spx-note {
                    font-size: var(--fs-body); line-height: 1.65; color: var(--color-text-slate);
                    max-width: var(--measure); margin: 14px 0 0;
                }
                .spx-note { margin-top: 32px; color: var(--color-text-grey); }

                /* ---------- reviews: homepage proof styles, verbatim from Home.jsx ---------- */
                .spx .proof-quotes { display: grid; grid-template-columns: repeat(var(--cols, 3), 1fr); border-top: 1px solid rgba(16,42,51,0.14); }
                .spx .proof-quote { margin: 0; padding: 44px 40px 44px 0; border-right: 1px solid rgba(16,42,51,0.14); }
                .spx .proof-quote:last-child { border-right: none; }
                .spx .proof-quote:not(:first-child) { padding-left: 40px; }
                .spx .proof-quote p { font-size: 1.05rem; line-height: 1.65; color: var(--color-text-slate); margin: 0 0 26px; }
                .spx .proof-author { display: flex; align-items: center; gap: 12px; font-size: 0.85rem; letter-spacing: 0.04em; color: var(--color-text-grey); }
                .spx .proof-author img { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; flex: none; }
                .spx .spx-reviews.proof-section { padding: 48px 0 24px; overflow: visible; }
                /* phone: only two quotes, so stack them; no carousel (owner, 4 Dec) */
                @media (max-width: 768px) {
                    .spx .proof-quotes { display: block; }
                    .spx .proof-quote, .spx .proof-quote:not(:first-child) { padding: 24px 0; border-right: none; border-bottom: 1px solid rgba(16,42,51,0.14); }
                    .spx .proof-quote:last-child { border-bottom: none; }
                    .spx .proof-quote p { font-size: 0.98rem; margin-bottom: 16px; }
                }
                .spx-reviews { padding: 32px 0 0; }
                .spx-rail { display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); }
                .spx-review-rail { gap: 20px; }
                .spx-review {
                    margin: 0; padding: 32px 32px 26px; border-radius: 20px;
                    background: #FCFDFD; border: 1px solid var(--hl);
                    display: flex; flex-direction: column; justify-content: space-between; gap: 22px;
                }
                .spx-review blockquote { margin: 0; }
                .spx-review p {
                    margin: 0; font-family: var(--font-accent); font-style: italic; font-weight: 400;
                    font-size: 1.2rem; line-height: 1.5; color: var(--color-text-charcoal);
                }
                .spx-review figcaption {
                    display: flex; align-items: center; gap: 12px;
                    font-size: 0.85rem; letter-spacing: 0.04em; color: var(--color-text-grey);
                }
                .spx-mono {
                    width: 32px; height: 32px; border-radius: 50%; flex: none; display: grid; place-items: center;
                    border: 1px solid var(--hl); font-family: var(--font-accent); font-style: italic;
                    font-size: 0.95rem; letter-spacing: 0; color: var(--color-text-slate);
                }

                /* ---------- Kommons-style hero: full-bleed photo, rounded bottom ---------- */
                .spx-hero { position: relative; margin-top: -100px; }
                .spx-hero-media {
                    position: relative; height: min(88vh, 820px); min-height: 560px;
                    border-radius: 0 0 40px 40px; overflow: hidden; background: #DDE9EE;
                }
                .spx-hero-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
                .spx-hero-scrim {
                    position: absolute; inset: 0;
                    background: linear-gradient(90deg, rgba(247,250,252,0.94) 0%, rgba(247,250,252,0.78) 34%, rgba(247,250,252,0) 62%);
                }
                .spx-hero-copy { position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-38%); }
                .spx-hero-copy .svc-hero-title { max-width: 14ch; }
                .spx-hero-copy .svc-hero-lead { max-width: 40ch; }

                /* ---------- bands: alternate white and the homepage's faint tint ---------- */
                .spx-reviews { background: #fff; padding-bottom: 32px; }
                .spx-band-white { background: #fff; }
                .spx-band-tint { background: var(--color-tint-faint); }
                .spx-sec { padding: var(--space-section-lg) 0; }
                .spx-mid { padding: var(--space-section) 0; }
                .spx .section-title em { font-family: var(--font-accent); font-style: italic; font-weight: 500; letter-spacing: -0.01em; color: var(--color-primary-deep); }

                /* ---------- is this for you: cards ---------- */
                .spx-fit-rail { gap: 20px; margin-top: 40px; }
                .spx-fit-card {
                    margin: 0; border-radius: 20px; overflow: hidden; background: #FCFDFD;
                    border: 1px solid var(--hl); display: flex; flex-direction: column;
                }
                .spx-fit-icon { flex: none; margin: 26px 26px 0; }
                .spx-fit-card { background: #fff; box-shadow: 0 1px 2px rgba(16,42,51,0.04); }
                .spx-fit-body { padding: 18px 26px 28px; }
                .spx-fit-body h3 {
                    font-family: var(--font-accent); font-style: italic; font-weight: 500; letter-spacing: -0.01em;
                    font-size: 1.5rem; line-height: 1.2; color: var(--color-text-charcoal); margin: 0 0 10px;
                }
                .spx-fit-body p { font-size: var(--fs-body); line-height: 1.6; color: var(--color-text-slate); margin: 0; }
                .spx-dots { display: none; }

                /* ---------- compare line ---------- */
                .spx-compare { font-size: var(--fs-body); color: var(--color-text-slate); margin: 0 auto 56px; padding-bottom: 40px; border-bottom: 1px solid var(--hl); max-width: 560px; line-height: 1.7; }
                .spx-compare-link { display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-heading); font-weight: 600; color: var(--color-primary-deep); white-space: nowrap; transition: gap 250ms var(--ease); }
                .spx-compare-link:hover { gap: 10px; color: var(--color-primary-teal); }

                /* ---------- tabs on a hairline ---------- */
                .spx-tabs { display: flex; gap: 36px; margin-top: 40px; border-bottom: 1px solid var(--hl); overflow-x: auto; scrollbar-width: none; }
                .spx-tabs::-webkit-scrollbar { display: none; }
                .spx-tab {
                    position: relative; appearance: none; background: none; border: 0; padding: 0 0 14px; min-height: 44px;
                    font-family: var(--font-heading); font-weight: 600; font-size: 1.05rem; white-space: nowrap;
                    color: var(--color-text-grey); cursor: pointer; transition: color 200ms var(--ease);
                }
                .spx-tab::after {
                    content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px;
                    background: var(--color-primary-teal); transform: scaleX(0); transform-origin: left;
                    transition: transform 220ms var(--ease);
                }
                .spx-tab:hover { color: var(--color-text-charcoal); }
                .spx-tab.is-active { color: var(--color-text-charcoal); }
                .spx-tab.is-active::after { transform: scaleX(1); }
                .spx-panel { padding-top: 36px; min-height: 180px; animation: spx-fade 200ms var(--ease); }
                @keyframes spx-fade { from { opacity: 0; } to { opacity: 1; } }
                .spx-panel-title {
                    font-family: var(--font-accent); font-style: italic; font-weight: 500; letter-spacing: -0.01em;
                    font-size: clamp(1.6rem, 1.2rem + 1.4vw, 2.3rem); line-height: 1.15;
                    color: var(--color-text-charcoal); margin: 0 0 14px;
                }
                .spx-panel-text { font-size: var(--fs-lead); line-height: 1.65; color: var(--color-text-slate); max-width: 56ch; margin: 0; }
                .spx-facts { margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
                .spx-facts > div { padding: 0 32px; border-left: 1px solid var(--hl); }
                .spx-facts > div:first-child { padding-left: 0; border-left: 0; }
                .spx-facts dt {
                    font-family: var(--font-heading); font-weight: 700; font-size: 0.8rem; letter-spacing: 0.04em;
                    color: var(--color-primary-deep); margin-bottom: 10px;
                }
                .spx-facts dd { margin: 0; font-size: var(--fs-body); line-height: 1.65; color: var(--color-text-slate); }

                /* ---------- video + stepper ---------- */
                .loop-video { border-radius: 26px; overflow: hidden; background: #EAF3F6; width: 100%; }
                .loop-video video, .loop-video img { width: 100%; height: 100%; object-fit: cover; display: block; }
                .spx-how-grid { margin-top: 40px; }
                .spx-stepline {
                    list-style: none; margin: 28px 0 0; padding: 0; display: flex; flex-wrap: wrap; row-gap: 10px;
                    font-size: var(--fs-small); color: var(--color-text-slate);
                }
                .spx-stepline li { display: inline-flex; align-items: baseline; gap: 8px; padding: 0 18px; border-left: 1px solid var(--hl); }
                .spx-stepline li:first-child { padding-left: 0; border-left: 0; }
                .spx-stepline-num { font-family: var(--font-accent); font-style: italic; font-size: 1.05rem; color: var(--color-primary-deep); }
                .spx-how--dark .spx-stepline { color: rgba(255,255,255,0.78); }
                .spx-how--dark .spx-stepline-num { color: #8FD3E6; }
                .spx-track { position: relative; display: flex; justify-content: space-between; padding-bottom: 10px; }
                .spx-track-line { position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--hl); }
                .spx-track-line span {
                    position: absolute; left: 0; right: 0; top: -0.5px; height: 2px; background: var(--color-primary-teal);
                    transform-origin: left; transition: transform 320ms var(--ease);
                }
                .spx-node {
                    appearance: none; background: none; border: 0; padding: 0; min-width: 44px; min-height: 44px; cursor: pointer;
                    font-family: var(--font-accent); font-style: italic; font-size: 1.35rem; color: rgba(16,42,51,0.32);
                    transition: color 200ms var(--ease); text-align: left;
                }
                .spx-node:last-child { text-align: right; }
                .spx-node.is-done { color: var(--color-text-grey); }
                .spx-node.is-active, .spx-node:hover { color: var(--color-text-charcoal); }
                .spx-step { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 24px; align-items: start; margin-top: 32px; min-height: 150px; animation: spx-fade 200ms var(--ease); }
                .spx-step-num {
                    font-family: var(--font-accent); font-style: italic; font-weight: 400; font-size: 4.2rem; line-height: 0.9;
                    color: var(--color-primary-deep);
                }
                .spx-step-title {
                    font-family: var(--font-heading); font-weight: 700; font-size: clamp(1.3rem, 1.1rem + 0.7vw, 1.7rem);
                    line-height: 1.2; letter-spacing: -0.02em; color: var(--color-text-charcoal); margin: 4px 0 0;
                }
                .spx-step-note { font-size: var(--fs-body); line-height: 1.6; color: var(--color-text-slate); margin: 10px 0 0; }
                .spx-step-nav { display: flex; justify-content: space-between; margin-top: 18px; border-top: 1px solid var(--hl); padding-top: 6px; }
                .spx-link {
                    appearance: none; background: none; border: 0; cursor: pointer; min-height: 44px; padding: 0;
                    display: inline-flex; align-items: center; gap: 8px;
                    font-family: var(--font-heading); font-weight: 600; font-size: 1rem; color: var(--color-primary-deep);
                    transition: gap 250ms var(--ease), color 200ms var(--ease);
                }
                .spx-link:hover:not(:disabled) { gap: 12px; color: var(--color-primary-teal); }
                .spx-link:disabled { color: rgba(16,42,51,0.25); cursor: default; }

                .spx-how--dark { background: #0E3A4A; }
                .spx-how--dark { --hl: rgba(255,255,255,0.18); }
                .spx-how--dark .section-title, .spx-how--dark .spx-step-title, .spx-how--dark .spx-node.is-active { color: #fff; }
                .spx-how--dark .spx-intro, .spx-how--dark .spx-step-note, .spx-how--dark .spx-node.is-done { color: rgba(255,255,255,0.72); }
                .spx-how--dark .spx-node { color: rgba(255,255,255,0.35); }
                .spx-how--dark .spx-step-num, .spx-how--dark .spx-link { color: #8FD3E6; }
                .spx-how--dark .spx-link:disabled { color: rgba(255,255,255,0.25); }
                .spx-how--dark .spx-track-line span { background: #8FD3E6; }
                .spx-how--dark .loop-video { background: #0B2F3C; }

                /* ---------- what to expect: hairline columns ---------- */
                .spx-expect { margin-top: 40px; border-top: 1px solid var(--hl); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
                .spx-expect-col { padding: 36px 36px 8px; border-left: 1px solid var(--hl); }
                .spx-expect-col:first-child { padding-left: 0; border-left: 0; }
                .spx-expect-icon { margin-bottom: 18px; display: block; }
                .spx-expect-col h3 {
                    font-family: var(--font-accent); font-style: italic; font-weight: 500; font-size: 1.6rem;
                    letter-spacing: -0.01em; color: var(--color-text-charcoal); margin: 0 0 10px;
                }
                .spx-expect-col p { font-size: var(--fs-body); line-height: 1.65; color: var(--color-text-slate); margin: 0; }

                /* ---------- mid, FAQ, closing ---------- */
                .spx-mid { text-align: center; }
                .spx-mid p {
                    font-family: var(--font-heading); font-weight: 600; font-size: var(--fs-lead);
                    color: var(--color-text-charcoal); margin: 0 auto 24px; max-width: 30ch; line-height: 1.5;
                }
                /* ---------- FAQ: two columns on desktop (hubs and treatment pages share this) ---------- */
                .hub-faq { padding: var(--space-section-lg) 0; }
                .hub-faq-grid {
                    display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
                    gap: 72px; align-items: start;
                }
                .hub-faq-head { position: sticky; top: 120px; }
                .hub-faq-intro {
                    margin: 18px 0 0; max-width: 34ch;
                    font-size: var(--fs-body); line-height: 1.65; color: var(--color-text-slate);
                }
                .hub-faq .faq-accordion { margin: 0; max-width: none; }
                .hub-faq .faq-accordion-trigger { font-size: 1.25rem; font-weight: 600; line-height: 1.35; padding: 24px 4px; }
                .hub-faq .faq-accordion-panel-inner p { max-width: 64ch; }
                @media (max-width: 1024px) {
                    .hub-faq { padding: 56px 0; }
                    .hub-faq-grid { grid-template-columns: 1fr; gap: 24px; }
                    .hub-faq-head { position: static; }
                    .hub-faq-intro { margin-top: 10px; max-width: none; }
                    .hub-faq .faq-accordion-trigger { font-size: 1rem; padding: 16px 2px; }
                }
                .sp-cta { padding: var(--space-section-lg) 0; text-align: center; }
                .sp-cta .statement { margin-bottom: 18px; }
                .sp-cta-text { font-size: var(--fs-lead); line-height: 1.65; color: var(--color-text-slate); max-width: 460px; margin: 0 auto 32px; }


                /* ---------- round 6 (4 Dec): reviews as cards ---------- */
                .spx-reviews { padding: var(--space-section-lg) 0 var(--space-section) !important; }
                .spx-review-rail { margin-top: 40px; }
                .spx-review { background: #fff; box-shadow: 0 1px 2px rgba(16,42,51,0.04); }
                .spx-review figcaption img { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; flex: none; }
                .spx-all-reviews { margin-top: 28px; min-height: 44px; }

                /* ---------- Kommons hero: words sit on the photo ---------- */
                .spx-hero-scrim { background: linear-gradient(180deg, rgba(8,28,36,0.28) 0%, rgba(8,28,36,0) 22%, rgba(8,28,36,0) 42%, rgba(8,28,36,0.72) 100%) !important; display: block !important; }
                .spx-hero-copy { top: auto !important; bottom: 56px; transform: none !important; }
                .spx-hero-copy .svc-hero-title, .spx-hero-copy .svc-hero-title em { color: #fff !important; }
                .spx-hero-copy .svc-hero-lead { color: rgba(255,255,255,0.9) !important; }

                /* ---------- rails: horizontal only, snap one card at a time ---------- */
                .spx-rail { overflow-y: hidden; overscroll-behavior-x: contain; }
                .spx-rail > * { scroll-snap-stop: always; }

                /* ---------- steps without a video: numbered hairline rows ---------- */
                .spx-steprows { list-style: none; margin: 40px 0 0; padding: 0; border-top: 1px solid var(--hl); }
                .spx-steprows li { display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 16px; padding: 22px 0; border-bottom: 1px solid var(--hl); }
                .spx-steprows-num { font-family: var(--font-accent); font-style: italic; font-size: 1.6rem; line-height: 1.1; color: var(--color-primary-deep); }
                .spx-steprows h3 { font-family: var(--font-heading); font-weight: 700; font-size: 1.15rem; letter-spacing: -0.01em; color: var(--color-text-charcoal); margin: 2px 0 0; }
                .spx-steprows p { font-size: var(--fs-body); line-height: 1.6; color: var(--color-text-slate); margin: 6px 0 0; max-width: 60ch; }
                @media (max-width: 768px) { .spx-steprows { margin-top: 24px; } .spx-steprows li { grid-template-columns: 44px minmax(0, 1fr); gap: 10px; padding: 18px 0; } }

                /* ---------- round 7: whole reviews, clamped on phone ---------- */
                .spx-review p { font-size: 1.05rem !important; line-height: 1.6 !important; }
                .spx-more {
                    appearance: none; background: none; border: 0; padding: 0; min-height: 44px; cursor: pointer;
                    font-family: var(--font-heading); font-weight: 600; font-size: 0.95rem; color: var(--color-primary-deep);
                }
                @media (min-width: 769px) { .spx-more { display: none; } }
                @media (max-width: 768px) {
                    .spx-review p:not(.is-open) { display: -webkit-box; -webkit-line-clamp: 6; -webkit-box-orient: vertical; overflow: hidden; }
                    .spx-review { justify-content: flex-start !important; }
                    .spx-review figcaption { margin-top: auto; }
                    .spx-review-rail { align-items: stretch; }
                }
                @media (max-width: 900px) {
                    .spx-how-grid { margin-top: 24px; }
                }
                @media (max-width: 768px) {
                    .spx-sec, .spx-mid { padding: 56px 0; }
                    .spx-fit-rail { margin-top: 40px; gap: 14px; }
                    .spx-fit-icon { margin: 22px 20px 0; width: 60px; height: 60px; }
                    .spx-fit-body { padding: 18px 20px 22px; }
                    .spx-fit-body h3 { font-size: 1.3rem; }
                    .spx-dots { display: flex; justify-content: center; gap: 4px; margin-top: 10px; }
                    .spx-dots button { appearance: none; border: 0; background: none; width: 28px; height: 44px; padding: 0; display: grid; place-items: center; cursor: pointer; }
                    .spx-dots span { width: 6px; height: 6px; border-radius: 3px; background: rgba(16,42,51,0.22); transition: width 220ms var(--ease), background-color 220ms var(--ease); }
                    .spx-dots .is-active span { width: 18px; background: var(--color-primary-deep); }
                    .spx-compare { margin-bottom: 40px; padding-bottom: 32px; }
                    .sp-cta { padding: 56px 0 64px; }
                    .spx-reviews { padding-top: 20px; }
                    .spx-rail {
                        display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
                        margin: 0 -16px; padding: 0 16px 8px; scroll-padding-left: 16px;
                    }
                    .spx-rail::-webkit-scrollbar { display: none; }
                    .spx-rail > * { flex: 0 0 80%; scroll-snap-align: start; }
                    .spx-hero { margin-top: 0; }
                    .spx-hero-media { height: 62vh; min-height: 380px; border-radius: 0 0 28px 28px; }
                    .spx-hero-scrim { display: none; }
                    .spx-hero-copy { position: static; transform: none; padding-top: 28px; }
                    .spx-expect { display: block; border-top: 0; margin-top: 20px; }
                    .spx-expect-col { display: grid; grid-template-columns: 48px 1fr; column-gap: 16px; padding: 18px 0; border-left: 0; border-top: 1px solid var(--hl); }
                    .spx-expect-col:first-child { padding-left: 0; }
                    .spx-expect-icon { grid-row: span 2; margin: 2px 0 0; width: 48px; height: 48px; }
                    .spx-expect-col h3 { margin-bottom: 4px; }
                    .spx-review-rail { gap: 14px; }
                    .spx-review { padding: 22px 22px 18px; gap: 16px; }
                    .spx-review p { font-size: 1.08rem; }
                    .spx-tabs { gap: 22px; margin-top: 24px; }
                    .spx-tab { font-size: 0.98rem; }
                    .spx-panel { padding-top: 24px; min-height: 0; }
                    .spx-panel-text { font-size: var(--fs-body); }
                    .spx-facts { grid-template-columns: 1fr; gap: 18px; }
                    .spx-facts > div { padding: 0; border-left: 0; }
                    .spx-facts dt { margin-bottom: 4px; }
                    .spx-step { gap: 16px; margin-top: 20px; min-height: 120px; }
                    .spx-step-num { font-size: 3.2rem; }
                    .spx-track-line span { height: 3px; top: -1px; }
                    .loop-video { border-radius: 20px; }
                    .spx-stepline { margin-top: 18px; }
                    .spx-stepline li { padding: 0 12px; }
                .spx-expect-col h3 { font-size: 1.4rem; }
                }
            
                @media (max-width: 768px) {
                    .spx-hero-media { height: 86svh !important; min-height: 560px; }
                    .spx-hero-copy { position: absolute !important; bottom: 32px; padding-top: 0 !important; }
                    .spx-review-rail { margin-top: 40px; }
                    .spx-rail > * { flex-basis: 86%; }
                }

                /* ---------- Round 16: numbers in the first screen, brand strip, tighter rhythm ---------- */
                @media (min-width: 1025px) {
                    /* The hero leaves room for the number strip on the same
                       screen (1440x900: hero 664px, numbers end near 850px). */
                    /* Hero keeps its original height (owner, 4 Dec). */
                    .spx .tn-strip-wrap { padding: 72px 0 40px; }
                }
                .spx .tn-section { padding: 0 !important; }
                .spx-brands { padding: 36px 0 0; background: #fff; text-align: center; }
                .spx-brands-label {
                    margin: 0 0 18px; font-size: 0.8125rem; letter-spacing: 0.02em; color: var(--color-text-grey);
                }
                .spx-brands-row {
                    list-style: none; margin: 0; padding: 0;
                    display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 28px 56px;
                }
                .spx-brands-row li { display: flex; align-items: center; }
                .spx-brands-row img {
                    display: block; height: var(--bh, 32px); width: auto; max-width: 100%;
                    filter: grayscale(1); opacity: 0.55;
                    transition: filter 250ms var(--ease), opacity 250ms var(--ease);
                }
                @media (hover: hover) {
                    .spx-brands-row li:hover img { filter: none; opacity: 1; }
                }
                /* One section gap above the reviews, a smaller one below, and the
                   next section does not add a second full gap on top of it. */
                .spx .spx-reviews { padding: 72px 0 56px !important; }
                .spx .spx-brands + .spx-reviews { padding-top: 56px !important; }
                .spx .spx-reviews + section { padding-top: var(--space-section) !important; }
                @media (max-width: 768px) {
                    .spx-brands { padding-top: 28px; }
                    .spx-brands-row { gap: 20px 32px; }
                    .spx-brands-row img { height: calc(var(--bh, 32px) * 0.8); }
                    .spx .spx-reviews { padding: 48px 0 40px !important; }
                    .spx .spx-brands + .spx-reviews { padding-top: 40px !important; }
                    .spx .spx-reviews + section { padding-top: 56px !important; }
                }
`;

export default function ServicePageLayout({
    helmet, title, titleAccent, lead, image, heroImage, imageAlt, imagePosition, reviews = [],
    fitTitle, fitAccent, fit = [],
    howTitle, howAccent, howIntro, video, explainer, steps = [], expectTitle, expectAccent, expect = [],
    faqTitle = 'Common questions', faqAccent = 'questions', compareText, compareLink, compareHref,
    midText, faqs = [], faqIdPrefix, faqAnalyticsLabel,
    ctaTitle, ctaText, ctaButtonLabel, bookingLabel, bookingSource, relatedKey,
}) {
    const { openBooking } = useBooking();
    const { search } = useLocation();
    const dark = new URLSearchParams(search).get('video') === 'dark';
    // Video slot: prefer the captioned explainer if its file exists, then the
    // dark loop (dark mode only), then the light loop. Probed client-side;
    // the SPA rewrite answers 200 HTML for missing files, so check the type.
    const [clip, setClip] = useState({ src: video && video.src, explainer: false });
    useEffect(() => {
        if (!video) return undefined;
        let live = true;
        const mode = dark ? 'dark' : 'light';
        const tries = [
            ...(explainer ? [{ src: `${explainer}-${mode}.mp4`, poster: `${explainer}-${mode}-poster.png`, explainer: true }] : []),
            ...(dark ? [{ src: video.src.replace(/\.mp4$/, '-dark.mp4'), poster: video.poster.replace(/\.png$/, '-dark.png'), explainer: false }] : []),
        ];
        (async () => {
            for (const t of tries) {
                try {
                    const r = await fetch(t.src, { method: 'HEAD' });
                    if (r.ok && (r.headers.get('content-type') || '').startsWith('video')) {
                        if (live) setClip(t);
                        return;
                    }
                } catch (e) { /* fall through */ }
            }
            if (live) setClip({ src: video.src, explainer: false });
        })();
        return () => { live = false; };
    }, [dark, video && video.src]);
    // Hero photo: the page's own hero (four widths, see data/heroImages.js),
    // else the page image.
    const fallback = image ? `${image.replace(/\.(png|jpe?g)$/i, '')}-1024w.jpg` : '';

    // Kommons-style fade-in, inside the /ui-ux limits: 20px rise + slight
    // blur clearing, 400ms ease-out, ≤80ms stagger, once. Content is visible
    // without JS (the hiding class is only added here) and under reduced
    // motion nothing is hidden. Anything already on screen is marked in first.
    const rootRef = useReveal();
    const heroEnter = useHeroEntrance();
    const book = (where) => openBooking(bookingLabel, `${bookingSource}-${where}`);
    const i = titleAccent ? title.indexOf(titleAccent) : -1;
    const h1 = i === -1 ? title : <>{title.slice(0, i)}<em>{titleAccent}</em>{title.slice(i + titleAccent.length)}</>;

    return (
        <div className={`specialty-page spx${heroEnter}`} ref={rootRef}>
            {helmet}
            <section className="spx-hero">
                <div className="spx-hero-media" style={heroPlaceholderStyle(heroImage, imagePosition)}>
                    {heroImage ? (
                        <picture>
                            <source type="image/webp" srcSet={heroSrcSet(heroImage, 'webp')} sizes={HERO_SIZES} />
                            <img
                                src={heroFallback(heroImage)}
                                srcSet={heroSrcSet(heroImage, 'jpg')}
                                sizes={HERO_SIZES}
                                alt={imageAlt || title}
                                width="3072"
                                height="2048"
                                style={{ objectPosition: imagePosition }}
                                loading="eager"
                                fetchpriority="high"
                            />
                        </picture>
                    ) : (
                        <img
                            src={fallback}
                            alt={imageAlt || title}
                            style={{ objectPosition: imagePosition }}
                            loading="eager"
                            fetchpriority="high"
                        />
                    )}
                    <div className="spx-hero-scrim" aria-hidden="true" />
                </div>
                <div className="container spx-hero-copy">
                    <h1 className="svc-hero-title">{h1}</h1>
                    <p className="svc-hero-lead">{lead}</p>
                    <div className="svc-hero-action">
                        <Button onClick={() => book('hero')}>{ctaButtonLabel}</Button>
                    </div>
                </div>
            </section>

            {/* Round 16 order: hero, numbers (same first screen on desktop),
                brands where there are any, then what patients say. */}
            {relatedKey && <TrustSection slug={relatedKey.split('/').pop()} />}

            <BrandStrip brands={brandsFor(relatedKey)} />

            <ReviewCards authors={reviews} />

            <section className="spx-sec spx-band-tint">
                <div className="container">
                    <h2 className="section-title" data-reveal>{accent(fitTitle, fitAccent)}</h2>
                    <FitCards items={fit} />
                </div>
            </section>

            <section className={`spx-sec spx-band-white spx-how${dark ? ' spx-how--dark' : ''}`}>
                <div className="container">
                    <h2 className="section-title" data-reveal>{accent(howTitle, howAccent)}</h2>
                    {howIntro && <p className="spx-intro" data-reveal>{howIntro}</p>}
                    {video ? (
                        <>
                            <div className="spx-how-grid" data-reveal>
                                <LoopVideo
                                    {...video}
                                    key={clip.src}
                                    src={clip.src}
                                    poster={clip.poster || video.poster}
                                    explainer={clip.explainer}
                                />
                            </div>
                            <ol className="spx-stepline" data-reveal-group>
                                {steps.map((st, k) => (
                                    <li key={st.short}><span className="spx-stepline-num">{pad(k + 1)}</span>{st.short}</li>
                                ))}
                            </ol>
                        </>
                    ) : (
                        <ol className="spx-steprows" data-reveal-group>
                            {steps.map((st, k) => (
                                <li key={st.short}>
                                    <span className="spx-steprows-num">{pad(k + 1)}</span>
                                    <div>
                                        <h3>{st.short}</h3>
                                        {st.note && <p>{st.note}</p>}
                                    </div>
                                </li>
                            ))}
                        </ol>
                    )}
                </div>
            </section>

            <section className="spx-sec spx-band-tint">
                <div className="container">
                    <h2 className="section-title" data-reveal>{accent(expectTitle, expectAccent)}</h2>
                    <div className="spx-expect" data-reveal-group>
                        {expect.map((e) => (
                            <div className="spx-expect-col" key={e.h}>
                                <ServiceIcon name={e.icon} size={52} className="spx-expect-icon" />
                                <h3>{e.h}</h3>
                                <p>{e.p}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {midText && <section className="spx-mid spx-band-white">
                <div className="container" data-reveal-group>
                    <p>{midText}</p>
                    <Button onClick={() => book('mid')}>{ctaButtonLabel}</Button>
                </div>
            </section>}

            {/* FAQ: heading on the left (sticky on desktop), questions on the right, same as the hubs */}
            <section className="sp-faq hub-faq spx-band-tint">
                <div className="container hub-faq-grid">
                    <div className="hub-faq-head">
                        <h2 className="section-title" data-reveal>{accent(faqTitle, faqAccent)}</h2>
                        <p className="hub-faq-intro" data-reveal>What patients ask us most. Tap a question to open it.</p>
                    </div>
                    <FaqAccordion items={faqs} idPrefix={faqIdPrefix} analyticsLabel={faqAnalyticsLabel} reveal />
                </div>
            </section>

            <section className="sp-cta spx-band-white">
                <div className="container" data-reveal-group>
                    {compareText && (
                        <p className="spx-compare">
                            {compareText}{' '}
                            <Link to={compareHref} className="spx-compare-link">{compareLink} <ArrowRight size={16} /></Link>
                        </p>
                    )}
                    <h2 className="statement">{ctaTitle}</h2>
                    <p className="sp-cta-text">{ctaText}</p>
                    <Button onClick={() => book('closing')}>{ctaButtonLabel}</Button>
                </div>
            </section>

            <RelatedReading pathKey={relatedKey} />

            <SpxStyle />
        </div>
    );
}
