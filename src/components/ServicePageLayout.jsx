import React from 'react';
import { useBooking } from '../context/BookingContext';
import Button from './Button';
import FaqAccordion from './FaqAccordion';
import RelatedReading from './RelatedReading';
import Style from './Style';
import HeroPhoto from './HeroPhoto';
import ReviewQuotes from './ReviewQuotes';
import LoopVideo from './LoopVideo';

/**
 * PILOT treatment-page template (audit 3 Dec 2026, section 3), first used on
 * Dental Implants. Order: hero, proof, is this for you, options, how it
 * works (loop + steps), what to expect, mid button, FAQ, closing.
 * Only one solid button sits in each screenful.
 */
const Rows = ({ items }) => (
    <div className="spx-rows">
        {items.map((r, i) => (
            <div className="spx-row" key={i}>
                <h3>{r.h}</h3>
                <p>{r.p}</p>
            </div>
        ))}
    </div>
);

export default function ServicePageLayout({
    helmet, title, titleAccent, lead, image, imageAlt, imagePosition, reviews = [],
    fitTitle, fit = [], optionsTitle, options = [], optionsNote,
    howTitle, howIntro, video, steps = [], expectTitle, expect = [],
    midText, faqs = [], faqIdPrefix, faqAnalyticsLabel,
    ctaTitle, ctaText, ctaButtonLabel, bookingLabel, bookingSource, relatedKey,
}) {
    const { openBooking } = useBooking();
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

            <ReviewQuotes authors={reviews} />

            <section className="spx-sec">
                <div className="container">
                    <h2 className="system-title">{fitTitle}</h2>
                    <Rows items={fit} />
                </div>
            </section>

            <section className="spx-sec">
                <div className="container">
                    <h2 className="system-title">{optionsTitle}</h2>
                    <Rows items={options} />
                    {optionsNote && <p className="spx-note">{optionsNote}</p>}
                </div>
            </section>

            <section className="spx-sec">
                <div className="container">
                    <h2 className="system-title">{howTitle}</h2>
                    {howIntro && <p className="spx-intro">{howIntro}</p>}
                    {video && <LoopVideo {...video} />}
                    <ol className="sp-steps">
                        {steps.map((s, n) => (
                            <li key={n}>
                                <span className="sp-step-num">{String(n + 1).padStart(2, '0')}</span>
                                <div className="sp-step-body">
                                    <span className="sp-step-text">{s.text}</span>
                                    {s.note && <span className="sp-step-note">{s.note}</span>}
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="spx-sec">
                <div className="container">
                    <h2 className="system-title">{expectTitle}</h2>
                    <Rows items={expect} />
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
                .spx-rows { margin-top: 28px; border-top: 1px solid var(--hairline); }
                .spx-row {
                    display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 2fr);
                    gap: 32px; padding: 26px 0; border-bottom: 1px solid var(--hairline);
                }
                .spx-row h3 {
                    font-family: var(--font-heading); font-weight: 700; font-size: var(--fs-h3);
                    letter-spacing: -0.015em; color: var(--color-text-charcoal); margin: 0;
                }
                .spx-row p {
                    font-size: var(--fs-body); line-height: 1.6; color: var(--color-text-slate);
                    max-width: var(--measure); margin: 0;
                }
                .loop-video {
                    margin-top: 28px; border-radius: 22px; overflow: hidden; background: #0b1a22;
                    width: 100%; max-width: 880px;
                }
                .loop-video video, .loop-video img { width: 100%; height: 100%; object-fit: cover; display: block; }
                .spx .sp-steps { list-style: none; padding: 0; margin: 28px 0 0; border-top: 1px solid var(--hairline); }
                .spx .sp-steps li {
                    display: grid; grid-template-columns: 56px minmax(0, 1fr); align-items: baseline;
                    gap: 20px; padding: 20px 0; border-bottom: 1px solid var(--hairline);
                }
                .spx .sp-step-num {
                    font-family: var(--font-heading); font-weight: 700; font-size: var(--fs-small);
                    letter-spacing: 0.12em; color: var(--color-primary-teal);
                }
                .spx .sp-step-text {
                    display: block; font-family: var(--font-heading); font-weight: 600;
                    font-size: var(--fs-lead); line-height: 1.45; color: var(--color-text-charcoal);
                }
                .spx .sp-step-note { display: block; margin-top: 4px; font-size: var(--fs-small); line-height: 1.55; color: var(--color-text-slate); }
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
                @media (max-width: 768px) {
                    .spx-row { grid-template-columns: 1fr; gap: 6px; padding: 20px 0; }
                    .spx .sp-steps li { grid-template-columns: 1fr; gap: 4px; padding: 16px 0; }
                    .spx .sp-step-text { font-size: var(--fs-body); }
                    .loop-video { border-radius: 16px; }
                }
            `}</Style>
        </div>
    );
}
