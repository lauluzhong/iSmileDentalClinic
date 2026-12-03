import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import Button from './Button';
import FaqAccordion from './FaqAccordion';
import RelatedReading from './RelatedReading';
import Style from './Style';
import HeroPhoto from './HeroPhoto';
import { resolve as resolveReview } from './ReviewQuotes';
import LoopVideo from './LoopVideo';

/**
 * PILOT treatment-page template (audit 3 Dec 2026, section 3), first used on
 * Dental Implants. Order: hero, proof, is this for you, options, how it
 * works (loop + steps), what to expect, mid button, FAQ, closing.
 * Only one solid button sits in each screenful.
 */
const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

const GMark = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8Z" />
        <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" />
        <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1Z" />
        <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
    </svg>
);

const firstName = (a) => a.split(' ')[0].replace(/^./, (c) => c.toUpperCase());

function ReviewCards({ authors }) {
    const picks = authors.map(resolveReview).filter(Boolean).slice(0, 3);
    if (!picks.length) return null;
    return (
        <section className="spx-reviews" aria-label="Google reviews">
            <div className="container">
                <div className="spx-card-rail">
                    {picks.map((r) => (
                        <figure className="spx-review" key={r.author}>
                            <blockquote><p>“{r.text}”</p></blockquote>
                            <figcaption>
                                <span className="spx-avatar" aria-hidden="true">{firstName(r.author)[0]}</span>
                                <span className="spx-who">{firstName(r.author)}</span>
                                <span className="spx-src"><GMark /> Google review</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

/** Three tiles with a picture each; the chosen one shows its detail below. */
function Chooser({ items, idPrefix, children }) {
    const [a, setA] = useState(0);
    const cur = items[a];
    return (
        <div className="spx-chooser">
            <div className="spx-tiles" role="tablist">
                {items.map((it, i) => {
                    const Art = it.art;
                    return (
                        <button
                            key={it.label}
                            type="button"
                            role="tab"
                            id={`${idPrefix}-tab-${i}`}
                            aria-selected={i === a}
                            aria-controls={`${idPrefix}-panel`}
                            className={`spx-tile${i === a ? ' is-active' : ''}`}
                            onClick={() => setA(i)}
                            onMouseEnter={() => canHover() && setA(i)}
                        >
                            <span className="spx-art"><Art /></span>
                            <span className="spx-tile-label">{it.label}</span>
                        </button>
                    );
                })}
            </div>
            <div className="spx-panel" role="tabpanel" id={`${idPrefix}-panel`} aria-labelledby={`${idPrefix}-tab-${a}`} key={a}>
                {children(cur)}
            </div>
        </div>
    );
}

/** One step at a time on a 5-node track; Next/Back, swipe, and video sync. */
function Stepper({ steps, onStep }) {
    const [i, setI] = useState(0);
    const touch = useRef(null);
    const go = (n) => {
        const k = Math.max(0, Math.min(steps.length - 1, n));
        setI(k);
        if (onStep) onStep(steps[k]);
    };
    const s = steps[i];
    const Art = s.art;
    return (
        <div
            className="spx-stepper"
            onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
                if (touch.current == null) return;
                const dx = e.changedTouches[0].clientX - touch.current;
                touch.current = null;
                if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
            }}
        >
            <div className="spx-track" role="tablist" aria-label="Steps">
                <span className="spx-track-line" aria-hidden="true">
                    <span style={{ transform: `scaleX(${i / (steps.length - 1)})` }} />
                </span>
                {steps.map((_, k) => (
                    <button
                        key={k}
                        type="button"
                        role="tab"
                        aria-selected={k === i}
                        aria-label={`Step ${k + 1}`}
                        className={`spx-node${k <= i ? ' is-done' : ''}${k === i ? ' is-active' : ''}`}
                        onClick={() => go(k)}
                    >
                        <span>{k + 1}</span>
                    </button>
                ))}
            </div>
            <div className="spx-step is-active" key={i} role="tabpanel" aria-live="polite">
                <div className="spx-step-art"><Art /></div>
                <div className="spx-step-copy">
                    <span className="spx-step-count">Step {i + 1} of {steps.length}</span>
                    <p className="spx-step-title">{s.text}</p>
                    {s.note && <p className="spx-step-note">{s.note}</p>}
                </div>
            </div>
            <div className="spx-step-nav">
                <button type="button" className="spx-back" onClick={() => go(i - 1)} disabled={i === 0}>Back</button>
                <button type="button" className="btn btn-outline spx-next" onClick={() => go(i + 1)} disabled={i === steps.length - 1}>Next</button>
            </div>
        </div>
    );
}

export default function ServicePageLayout({
    helmet, title, titleAccent, lead, image, imageAlt, imagePosition, reviews = [],
    fitTitle, fit = [], optionsTitle, options = [], optionsNote,
    howTitle, howIntro, video, steps = [], expectTitle, expect = [],
    midText, faqs = [], faqIdPrefix, faqAnalyticsLabel,
    ctaTitle, ctaText, ctaButtonLabel, bookingLabel, bookingSource, relatedKey,
}) {
    const { openBooking } = useBooking();
    const { search } = useLocation();
    const dark = new URLSearchParams(search).get('video') === 'dark';
    const videoRef = useRef(null);
    // Video slot: prefer the captioned explainer if its file exists, then the
    // dark loop (dark mode only), then the light loop. Probed client-side;
    // the SPA rewrite answers 200 HTML for missing files, so check the type.
    const [clip, setClip] = useState({ src: video && video.src, explainer: false });
    useEffect(() => {
        if (!video) return undefined;
        let live = true;
        const mode = dark ? 'dark' : 'light';
        const tries = [
            { src: `/videos/implant-explainer-${mode}.mp4`, explainer: true },
            ...(dark ? [{ src: video.src.replace(/\.mp4$/, '-dark.mp4'), explainer: false }] : []),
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
    const syncVideo = (step) => {
        const v = videoRef.current;
        if (!clip.explainer && v && typeof step.t === 'number' && v.readyState > 0) v.currentTime = step.t;
    };
    const book = (where) => openBooking(bookingLabel, `${bookingSource}-${where}`);
    const i = titleAccent ? title.indexOf(titleAccent) : -1;
    const h1 = i === -1 ? title : <>{title.slice(0, i)}<em>{titleAccent}</em>{title.slice(i + titleAccent.length)}</>;

    return (
        <div className="specialty-page spx">
            {helmet}
            <section className="svc-hero sp-hero">
                <div className="container svc-hero-grid">
                    <div className="svc-hero-copy">
                        <h1 className="svc-hero-title">{h1}</h1>
                        <p className="svc-hero-lead">{lead}</p>
                        <div className="svc-hero-action">
                            <Button onClick={() => book('hero')}>{ctaButtonLabel}</Button>
                        </div>
                    </div>
                    {image && <HeroPhoto src={image} alt={imageAlt || title} position={imagePosition} />}
                </div>
            </section>

            <ReviewCards authors={reviews} />

            <section className="spx-sec">
                <div className="container">
                    <h2 className="system-title">{fitTitle}</h2>
                    <Chooser items={fit} idPrefix="spx-fit">
                        {(it) => (
                            <>
                                <h3 className="spx-panel-title">{it.h}</h3>
                                <p className="spx-panel-text">{it.p}</p>
                            </>
                        )}
                    </Chooser>
                </div>
            </section>

            <section className="spx-sec">
                <div className="container">
                    <h2 className="system-title">{optionsTitle}</h2>
                    <Chooser items={options} idPrefix="spx-opt">
                        {(it) => (
                            <dl className="spx-facts">
                                {it.rows.map((r) => (
                                    <div key={r.k}>
                                        <dt>{r.k}</dt>
                                        <dd>{r.v}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                    </Chooser>
                    {optionsNote && <p className="spx-note">{optionsNote}</p>}
                </div>
            </section>

            <section className={`spx-sec spx-how${dark ? ' spx-how--dark' : ''}`}>
                <div className="container">
                    <h2 className="system-title">{howTitle}</h2>
                    {howIntro && <p className="spx-intro">{howIntro}</p>}
                    <div className="spx-how-grid">
                        {video && (
                            <LoopVideo
                                {...video}
                                key={clip.src}
                                src={clip.src}
                                explainer={clip.explainer}
                                videoRef={videoRef}
                            />
                        )}
                        <Stepper steps={steps} onStep={syncVideo} />
                    </div>
                </div>
            </section>

            <section className="spx-sec">
                <div className="container">
                    <h2 className="system-title">{expectTitle}</h2>
                    <div className="spx-card-rail spx-expect">
                        {expect.map((e) => {
                            const Icon = e.icon;
                            return (
                                <div className="spx-expect-tile" key={e.h}>
                                    <span className="spx-expect-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>
                                    <h3>{e.h}</h3>
                                    <p>{e.p}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="spx-mid">
                <div className="container">
                    <p>{midText}</p>
                    <Button onClick={() => book('mid')}>{ctaButtonLabel}</Button>
                </div>
            </section>

            <section className="sp-faq">
                <div className="container">
                    <h2 className="system-title">Common questions</h2>
                    <FaqAccordion items={faqs} idPrefix={faqIdPrefix} analyticsLabel={faqAnalyticsLabel} />
                </div>
            </section>

            <section className="sp-cta">
                <div className="container">
                    <h2 className="statement">{ctaTitle}</h2>
                    <p className="sp-cta-text">{ctaText}</p>
                    <Button onClick={() => book('closing')}>{ctaButtonLabel}</Button>
                </div>
            </section>

            <RelatedReading pathKey={relatedKey} />

            <Style>{`
                .spx-sec { padding: var(--space-section) 0 0; }
                .spx-intro, .spx-note {
                    font-size: var(--fs-body); line-height: 1.65; color: var(--color-text-slate);
                    max-width: var(--measure); margin: 14px 0 0;
                }
                .spx-note { margin-top: 24px; }
                /* ---------- review cards (owner ruling 3 Dec: cards, not rows) ---------- */
                .spx-reviews { padding: 24px 0 0; }
                .spx-card-rail { display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); gap: 20px; margin-top: 28px; }
                .spx-reviews .spx-card-rail { margin-top: 0; }
                .spx-review {
                    margin: 0; padding: 26px 26px 22px; border-radius: 20px; background: #fff;
                    border: 1px solid var(--hairline); box-shadow: 0 10px 30px rgba(16, 42, 51, 0.06);
                    display: flex; flex-direction: column; justify-content: space-between; gap: 18px;
                }
                .spx-review blockquote { margin: 0; }
                .spx-review p {
                    margin: 0; font-family: var(--font-accent); font-style: italic; font-size: var(--fs-lead);
                    line-height: 1.45; color: var(--color-text-charcoal);
                }
                .spx-review figcaption { display: flex; align-items: center; gap: 10px; font-size: var(--fs-small); color: var(--color-text-slate); }
                .spx-avatar {
                    width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; flex: none;
                    background: var(--color-tint-blue); color: var(--color-primary-deep);
                    font-family: var(--font-heading); font-weight: 700;
                }
                .spx-who { font-weight: 600; color: var(--color-text-charcoal); }
                .spx-src { display: inline-flex; align-items: center; gap: 6px; margin-left: auto; }

                /* ---------- chooser: three picture tiles + detail ---------- */
                .spx-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 28px; }
                .spx-tile {
                    appearance: none; cursor: pointer; text-align: center; font: inherit;
                    display: flex; flex-direction: column; align-items: center; gap: 10px;
                    padding: 18px 12px 16px; min-height: 44px; border-radius: 20px;
                    background: #fff; border: 1.5px solid var(--hairline); color: var(--color-text-charcoal);
                    transition: border-color 180ms cubic-bezier(0.16,1,0.3,1), background-color 180ms cubic-bezier(0.16,1,0.3,1);
                }
                .spx-tile:active { transform: scale(.97); }
                .spx-tile.is-active { border-color: var(--color-primary-teal); background: #F3FAFC; }
                .spx-art { display: block; width: 100%; max-width: 220px; }
                .ia-svg { display: block; width: 100%; height: auto; }
                .spx-tile-label { font-family: var(--font-heading); font-weight: 700; font-size: var(--fs-body); }
                .spx-tile.is-active .spx-tile-label { color: var(--color-primary-deep); }
                .spx-panel { margin-top: 22px; max-width: var(--measure); animation: spx-in 320ms cubic-bezier(0.16,1,0.3,1); }
                .spx-panel-title {
                    font-family: var(--font-heading); font-weight: 700; font-size: var(--fs-h3);
                    color: var(--color-text-charcoal); margin: 0 0 6px;
                }
                .spx-panel-text, .spx-facts dd { font-size: var(--fs-body); line-height: 1.6; color: var(--color-text-slate); margin: 0; }
                .spx-facts { margin: 0; display: grid; gap: 14px; }
                .spx-facts dt {
                    font-family: var(--font-heading); font-weight: 700; font-size: var(--fs-small);
                    color: var(--color-primary-deep); margin-bottom: 2px;
                }
                @keyframes spx-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

                /* art motion: only on the active tile/step, once, ≤400ms */
                .ia-ghost, .ia-settle, .ia-lift, .ia-rise, .ia-drop, .ia-dots, .ia-scan {
                    transition: transform 400ms cubic-bezier(0.16,1,0.3,1), opacity 400ms cubic-bezier(0.16,1,0.3,1);
                    transform-box: fill-box;
                }
                .ia-ghost { opacity: .35; }
                .is-active .ia-ghost { opacity: 1; }
                .ia-settle { transform: translateY(-6px) rotate(-3deg); }
                .is-active .ia-settle { transform: none; }
                .is-active .ia-lift { transform: translateY(-8px); }
                .ia-drop { transform: translateY(-6px); opacity: .6; }
                .is-active .ia-drop { transform: none; opacity: 1; }
                .is-active .ia-dots { opacity: 1; }
                .ia-dots { opacity: .3; }
                .is-active .ia-scan { transform: translateY(40px); }

                /* ---------- how it works: video + stepper ---------- */
                .spx-how-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 40px; align-items: center; margin-top: 28px; }
                .spx-how-grid .loop-video { margin-top: 0; }
                .spx-how--dark { background: linear-gradient(160deg, #0B3A4C 0%, #0F4C63 100%); padding-bottom: var(--space-section); margin-top: var(--space-section); }
                .spx-how--dark .system-title, .spx-how--dark .spx-step-title { color: #fff; }
                .spx-how--dark .spx-intro, .spx-how--dark .spx-step-note, .spx-how--dark .spx-back { color: rgba(255,255,255,.78); }
                .spx-how--dark .spx-step-art { background: rgba(255,255,255,.92); }
                .spx-how--dark .spx-next { color: #fff; border-color: #fff; background: transparent; }
                .spx-track { position: relative; display: flex; justify-content: space-between; align-items: center; }
                .spx-track-line {
                    position: absolute; left: 22px; right: 22px; top: 50%; height: 3px; margin-top: -1.5px;
                    background: var(--hairline); border-radius: 2px; overflow: hidden;
                }
                .spx-track-line span {
                    position: absolute; inset: 0; background: var(--color-primary-teal); transform-origin: left;
                    transition: transform 320ms cubic-bezier(0.16,1,0.3,1);
                }
                .spx-node {
                    position: relative; appearance: none; border: 0; background: none; padding: 0; cursor: pointer;
                    width: 44px; height: 44px; display: grid; place-items: center;
                }
                .spx-node span {
                    width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center;
                    font-family: var(--font-heading); font-weight: 700; font-size: 14px;
                    background: #fff; border: 1.5px solid var(--hairline); color: var(--color-text-slate);
                    transition: background-color 180ms cubic-bezier(0.16,1,0.3,1), border-color 180ms cubic-bezier(0.16,1,0.3,1), color 180ms;
                }
                .spx-node.is-done span { border-color: var(--color-primary-teal); color: var(--color-primary-deep); }
                .spx-node.is-active span { background: var(--color-primary-teal); color: #fff; }
                .spx-step { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 20px; align-items: center; margin-top: 22px; min-height: 120px; animation: spx-in 320ms cubic-bezier(0.16,1,0.3,1); }
                .spx-step-art { background: #fff; border-radius: 16px; border: 1px solid var(--hairline); padding: 8px; }
                .spx-step-count { font-family: var(--font-heading); font-weight: 600; font-size: var(--fs-small); color: var(--color-primary-teal); }
                .spx-step-title {
                    font-family: var(--font-heading); font-weight: 600; font-size: var(--fs-lead);
                    line-height: 1.4; color: var(--color-text-charcoal); margin: 4px 0 0;
                }
                .spx-step-note { font-size: var(--fs-small); line-height: 1.55; color: var(--color-text-slate); margin: 6px 0 0; }
                .spx-step-nav { display: flex; justify-content: space-between; align-items: center; margin-top: 18px; }
                .spx-back {
                    appearance: none; background: none; border: 0; font: inherit; font-weight: 600; cursor: pointer;
                    min-height: 44px; padding: 0 8px; color: var(--color-text-slate);
                }
                .spx-back:disabled, .spx-next:disabled { opacity: .35; cursor: default; }
                .spx-next { padding: 10px 28px; min-height: 44px; background: transparent; }

                /* ---------- what to expect tiles ---------- */
                .spx-expect-tile { padding: 24px; border-radius: 20px; background: #fff; border: 1px solid var(--hairline); }
                .spx-expect-icon {
                    width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center;
                    background: var(--color-tint-blue); color: var(--color-primary-deep); margin-bottom: 14px;
                }
                .spx-expect-tile h3 { font-family: var(--font-heading); font-weight: 700; font-size: var(--fs-h3); margin: 0 0 6px; color: var(--color-text-charcoal); }
                .spx-expect-tile p { font-size: var(--fs-body); line-height: 1.55; color: var(--color-text-slate); margin: 0; }

                .loop-video {
                    margin-top: 28px; border-radius: 22px; overflow: hidden; background: #0b1a22;
                    width: 100%; max-width: 880px;
                }
                .loop-video video, .loop-video img { width: 100%; height: 100%; object-fit: cover; display: block; }
                .spx-mid { padding: var(--space-section) 0 0; text-align: center; }
                .spx-mid p {
                    font-family: var(--font-heading); font-weight: 600; font-size: var(--fs-lead);
                    color: var(--color-text-charcoal); margin: 0 auto 22px; max-width: 30ch;
                }
                .sp-faq { padding: var(--space-section) 0 0; }
                .sp-faq .system-title { margin-bottom: 28px; }
                .sp-cta { padding: var(--space-section) 0; text-align: center; }
                .sp-cta .statement { margin-bottom: 18px; }
                .sp-cta-text {
                    font-size: var(--fs-body); line-height: 1.6; color: var(--color-text-slate);
                    max-width: 560px; margin: 0 auto 30px;
                }
                @media (max-width: 900px) {
                    .spx-how-grid { grid-template-columns: 1fr; gap: 20px; margin-top: 20px; }
                }
                @media (max-width: 768px) {
                    .spx-card-rail {
                        display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 14px;
                        margin-left: calc(-1 * 16px); margin-right: calc(-1 * 16px);
                        padding: 4px 16px 8px; scroll-padding-left: 16px;
                        scrollbar-width: none;
                    }
                    .spx-card-rail::-webkit-scrollbar { display: none; }
                    .spx-card-rail > * { flex: none; width: 80%; scroll-snap-align: start; }
                    .spx-review { padding: 20px; }
                    .spx-tiles { gap: 8px; margin-top: 20px; }
                    .spx-tile { padding: 10px 6px 10px; border-radius: 16px; gap: 6px; }
                    .spx-tile-label { font-size: var(--fs-small); }
                    .spx-panel { margin-top: 16px; }
                    .spx-step { grid-template-columns: 96px minmax(0, 1fr); gap: 14px; min-height: 110px; margin-top: 14px; }
                    .spx-step-title { font-size: var(--fs-body); }
                    .loop-video { border-radius: 16px; }
                    .spx-expect-tile { padding: 20px; }
                }
            `}</Style>
        </div>
    );
}
