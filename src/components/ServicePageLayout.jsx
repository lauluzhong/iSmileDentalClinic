import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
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
 * Dental Implants. Round 3 (4 Dec): speaks the homepage's language: Outfit
 * headings with one Georgia-italic accent, hairlines instead of boxes,
 * slate body text, teal only for small marks. Interactivity stays (tabs,
 * stepper, phone carousels); the mascot video is the only playful element.
 */
const firstName = (a) => a.split(' ')[0].replace(/^./, (c) => c.toUpperCase());
const pad = (n) => String(n).padStart(2, '0');

function ReviewCards({ authors }) {
    const picks = authors.map(resolveReview).filter(Boolean).slice(0, 3);
    if (!picks.length) return null;
    return (
        <section className="spx-reviews" aria-label="Google reviews">
            <div className="container">
                <div className="spx-rail spx-review-rail">
                    {picks.map((r) => (
                        <figure className="spx-review" key={r.author}>
                            <blockquote><p>“{r.text}”</p></blockquote>
                            <figcaption>
                                <span className="spx-mono" aria-hidden="true">{firstName(r.author)[0]}</span>
                                <span>{firstName(r.author)} · Google review</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

/** Text tabs on a hairline with an underline indicator; panel cross-fades. */
function Tabs({ items, idPrefix, children }) {
    const [a, setA] = useState(0);
    const onKey = (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            const n = (a + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
            setA(n);
            document.getElementById(`${idPrefix}-tab-${n}`)?.focus();
        }
    };
    return (
        <div className="spx-tabs-wrap">
            <div className="spx-tabs" role="tablist" onKeyDown={onKey}>
                {items.map((it, i) => (
                    <button
                        key={it.label}
                        type="button"
                        role="tab"
                        id={`${idPrefix}-tab-${i}`}
                        aria-selected={i === a}
                        aria-controls={`${idPrefix}-panel`}
                        tabIndex={i === a ? 0 : -1}
                        className={`spx-tab${i === a ? ' is-active' : ''}`}
                        onClick={() => setA(i)}
                    >
                        {it.label}
                    </button>
                ))}
            </div>
            <div className="spx-panel" role="tabpanel" id={`${idPrefix}-panel`} aria-labelledby={`${idPrefix}-tab-${a}`} key={a}>
                {children(items[a])}
            </div>
        </div>
    );
}

/** Serif numerals on a thin progress line; one step at a time. */
function Stepper({ steps, onStep }) {
    const [i, setI] = useState(0);
    const touch = useRef(null);
    const go = (n) => {
        const k = Math.max(0, Math.min(steps.length - 1, n));
        setI(k);
        if (onStep) onStep(steps[k]);
    };
    const s = steps[i];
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
                    <span style={{ transform: `scaleX(${(i + 1) / steps.length})` }} />
                </span>
                {steps.map((_, k) => (
                    <button
                        key={k}
                        type="button"
                        role="tab"
                        aria-selected={k === i}
                        aria-label={`Step ${k + 1}`}
                        className={`spx-node${k === i ? ' is-active' : ''}${k < i ? ' is-done' : ''}`}
                        onClick={() => go(k)}
                    >
                        {pad(k + 1)}
                    </button>
                ))}
            </div>
            <div className="spx-step" key={i} role="tabpanel" aria-live="polite">
                <span className="spx-step-num" aria-hidden="true">{pad(i + 1)}</span>
                <div>
                    <p className="spx-step-title">{s.text}</p>
                    {s.note && <p className="spx-step-note">{s.note}</p>}
                </div>
            </div>
            <div className="spx-step-nav">
                <button type="button" className="spx-link" onClick={() => go(i - 1)} disabled={i === 0}><ArrowLeft size={16} /> Back</button>
                <button type="button" className="spx-link" onClick={() => go(i + 1)} disabled={i === steps.length - 1}>Next <ArrowRight size={16} /></button>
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
            { src: `/videos/implant-explainer-${mode}.mp4`, poster: `/videos/implant-explainer-${mode}-poster.png`, explainer: true },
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
                    <h2 className="section-title">{fitTitle}</h2>
                    <Tabs items={fit} idPrefix="spx-fit">
                        {(it) => (
                            <>
                                <h3 className="spx-panel-title">{it.h}</h3>
                                <p className="spx-panel-text">{it.p}</p>
                            </>
                        )}
                    </Tabs>
                </div>
            </section>

            <section className="spx-sec">
                <div className="container">
                    <h2 className="section-title">{optionsTitle}</h2>
                    <Tabs items={options} idPrefix="spx-opt">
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
                    </Tabs>
                    {optionsNote && <p className="spx-note">{optionsNote}</p>}
                </div>
            </section>

            <section className={`spx-sec spx-how${dark ? ' spx-how--dark' : ''}`}>
                <div className="container">
                    <h2 className="section-title">{howTitle}</h2>
                    {howIntro && <p className="spx-intro">{howIntro}</p>}
                    <div className="spx-how-grid">
                        {video && (
                            <LoopVideo
                                {...video}
                                key={clip.src}
                                src={clip.src}
                                poster={clip.poster || video.poster}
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
                    <h2 className="section-title">{expectTitle}</h2>
                    <div className="spx-rail spx-expect">
                        {expect.map((e) => (
                            <div className="spx-expect-col" key={e.h}>
                                <h3>{e.h}</h3>
                                <p>{e.p}</p>
                            </div>
                        ))}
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
                    <h2 className="section-title">Common questions</h2>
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

                /* ---------- reviews: quiet cards, serif italic quote ---------- */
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
                .spx-how-grid { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 56px; align-items: center; margin-top: 40px; }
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

                .spx-how--dark { background: #0E3A4A; padding-bottom: var(--space-section-lg); margin-top: var(--space-section-lg); padding-top: var(--space-section); }
                .spx-how--dark { --hl: rgba(255,255,255,0.18); }
                .spx-how--dark .section-title, .spx-how--dark .spx-step-title, .spx-how--dark .spx-node.is-active { color: #fff; }
                .spx-how--dark .spx-intro, .spx-how--dark .spx-step-note, .spx-how--dark .spx-node.is-done { color: rgba(255,255,255,0.72); }
                .spx-how--dark .spx-node { color: rgba(255,255,255,0.35); }
                .spx-how--dark .spx-step-num, .spx-how--dark .spx-link { color: #8FD3E6; }
                .spx-how--dark .spx-link:disabled { color: rgba(255,255,255,0.25); }
                .spx-how--dark .spx-track-line span { background: #8FD3E6; }
                .spx-how--dark .loop-video { background: #0B2F3C; }

                /* ---------- what to expect: hairline columns ---------- */
                .spx-expect { margin-top: 40px; border-top: 1px solid var(--hl); }
                .spx-expect-col { padding: 36px 36px 8px; border-left: 1px solid var(--hl); }
                .spx-expect-col:first-child { padding-left: 0; border-left: 0; }
                .spx-expect-col h3 {
                    font-family: var(--font-accent); font-style: italic; font-weight: 500; font-size: 1.6rem;
                    letter-spacing: -0.01em; color: var(--color-text-charcoal); margin: 0 0 10px;
                }
                .spx-expect-col p { font-size: var(--fs-body); line-height: 1.65; color: var(--color-text-slate); margin: 0; }

                /* ---------- mid, FAQ, closing ---------- */
                .spx-mid { padding: var(--space-section-lg) 0 0; text-align: center; }
                .spx-mid p {
                    font-family: var(--font-heading); font-weight: 600; font-size: var(--fs-lead);
                    color: var(--color-text-charcoal); margin: 0 auto 24px; max-width: 30ch; line-height: 1.5;
                }
                .sp-faq { padding: var(--space-section-lg) 0 0; }
                .sp-faq .section-title { margin-bottom: 32px; }
                .sp-cta { padding: var(--space-section-lg) 0; text-align: center; }
                .sp-cta .statement { margin-bottom: 18px; }
                .sp-cta-text { font-size: var(--fs-lead); line-height: 1.65; color: var(--color-text-slate); max-width: 460px; margin: 0 auto 32px; }

                @media (max-width: 900px) {
                    .spx-how-grid { grid-template-columns: 1fr; gap: 24px; margin-top: 24px; }
                }
                @media (max-width: 768px) {
                    .spx-sec, .spx-mid, .sp-faq { padding-top: 56px; }
                    .sp-cta { padding: 56px 0 64px; }
                    .spx-reviews { padding-top: 20px; }
                    .spx-rail {
                        display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
                        margin: 0 -16px; padding: 0 16px 8px; scroll-padding-left: 16px;
                    }
                    .spx-rail::-webkit-scrollbar { display: none; }
                    .spx-rail > * { flex: 0 0 82%; scroll-snap-align: start; }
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
                    .spx-expect { margin-top: 24px; border-top: 0; gap: 14px; }
                    .spx-expect-col { padding: 22px 0 0; border-left: 0; border-top: 1px solid var(--hl); }
                    .spx-expect-col h3 { font-size: 1.4rem; }
                    .spx-how--dark { padding-top: 56px; padding-bottom: 56px; margin-top: 56px; }
                }
            `}</Style>
        </div>
    );
}
