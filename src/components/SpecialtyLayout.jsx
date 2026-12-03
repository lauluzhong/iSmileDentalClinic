import React from 'react';
import { useBooking } from '../context/BookingContext';
import Button from './Button';
import FaqAccordion from './FaqAccordion';
import RelatedReading from './RelatedReading';
import Style from './Style';
import ServiceNumbers from './ServiceNumbers';
import HeroPhoto from './HeroPhoto';
import ReviewQuotes from './ReviewQuotes';

/**
 * Shared template for the 8 specialty pages.
 *
 * Before this, every specialty page carried the same dark tech-hero,
 * boxed sidebar and ~35 duplicated CSS rules. This renders the one
 * committed design (see _design-sweep/DESIGN-CONTRACT.md): light hero on the
 * page background, hairline feature rows, a full-width numbered workflow list
 * in the homepage .stage-row spirit, the shared FaqAccordion, one CTA, and
 * RelatedReading at the end.
 *
 * Copy is clinically signed off — every visible string arrives via props
 * verbatim from the page. The pages keep their own Helmet + JSON-LD effects
 * and pass the Helmet in via the `helmet` prop.
 */

/** Wrap one existing phrase of `text` in <em> without changing the words. */
const accent = (text, phrase) => {
    if (!phrase) return text;
    const i = text.indexOf(phrase);
    if (i === -1) return text;
    return (
        <>
            {text.slice(0, i)}
            <em>{phrase}</em>
            {text.slice(i + phrase.length)}
        </>
    );
};

/**
 * Phone first screen: a long opening paragraph is split, not reworded. The
 * first sentence (or two, if the first is short) stays as the lead; the rest
 * renders, word for word, as body copy right under the hero.
 */
export const splitLead = (text = '') => {
    const sentences = text.match(/[^.!?]+[.!?]+(\s+|$)|[^.!?]+$/g) || [text];
    const words = (t) => t.trim().split(/\s+/).length;
    // Short leads (about three phone lines) stay whole.
    if (sentences.length < 2 || words(text) <= 30) return [text.trim(), ''];
    const take = words(sentences[0]) >= 18 || words(sentences[0] + sentences[1]) > 35 ? 1 : 2;
    return [sentences.slice(0, take).join('').trim(), sentences.slice(take).join('').trim()];
};

export default function SpecialtyLayout({
    helmet,
    title,
    titleAccent,
    subline,
    lead,
    image,
    imageAlt,
    imagePosition,
    reviews = [],
    scienceTitle,
    scienceIntro,
    features = [],
    workflowTitle,
    workflow = [],
    faqs = [],
    faqIdPrefix,
    faqAnalyticsLabel,
    ctaTitle,
    ctaAccent,
    ctaText,
    ctaButtonLabel = 'Book Consultation',
    bookingLabel,
    bookingSource,
    relatedKey,
    numbers,
    children,
}) {
    const { openBooking } = useBooking();
    const [leadShort, leadRest] = splitLead(lead);

    return (
        <div className="specialty-page">
            {helmet}

            <section className="svc-hero sp-hero">
                <div className="container svc-hero-grid">
                    <div className="svc-hero-copy">
                        <h1 className="svc-hero-title">{accent(title, titleAccent)}</h1>
                        <p className="svc-hero-lead">{leadShort}</p>
                        <div className="svc-hero-action">
                            <Button onClick={() => openBooking(bookingLabel, `${bookingSource}-hero`)}>{ctaButtonLabel}</Button>
                        </div>
                    </div>
                    {image && <HeroPhoto src={image} alt={imageAlt || title} position={imagePosition} />}
                </div>
            </section>

            {(leadRest || (numbers && numbers.length) || subline) && (
                <section className="svc-body sp-lead-rest">
                    <div className="container">
                        {leadRest && <p>{leadRest}</p>}
                        <ServiceNumbers lines={numbers} />
                        {subline && <p className="sp-meta">{subline}</p>}
                    </div>
                </section>
            )}

            <section className="sp-science">
                <div className="container">
                    <h2 className="system-title">{scienceTitle}</h2>
                    {scienceIntro && <p className="sp-intro">{scienceIntro}</p>}
                    <div className="sp-feature-list">
                        {features.map((f, i) => (
                            <div className="sp-feature" key={i}>
                                <h3>{f.h4}</h3>
                                <p>{f.p}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="sp-workflow">
                <div className="container">
                    <h2 className="system-title">{workflowTitle}</h2>
                    <ol className="sp-steps">
                        {workflow.map((step, i) => (
                            <li key={i}>
                                <span className="sp-step-num">{String(i + 1).padStart(2, '0')}</span>
                                <div className="sp-step-body">
                                    <span className="sp-step-text">{step.text}</span>
                                    {step.note && <span className="sp-step-note">{step.note}</span>}
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {children}

            <ReviewQuotes authors={reviews} />

            <section className="sp-faq">
                <div className="container">
                    <h2 className="system-title">Common Questions</h2>
                    <FaqAccordion items={faqs} idPrefix={faqIdPrefix} analyticsLabel={faqAnalyticsLabel} />
                </div>
            </section>

            <section className="sp-cta">
                <div className="container">
                    <h2 className="statement">{accent(ctaTitle, ctaAccent)}</h2>
                    <p className="sp-cta-text">{ctaText}</p>
                    <Button onClick={() => openBooking(bookingLabel, bookingSource)}>{ctaButtonLabel}</Button>
                </div>
            </section>

            <RelatedReading pathKey={relatedKey} />

            <Style>{`
                .specialty-page { padding-top: 0; }

                /* ---------- moved-out lead + meta ---------- */
                .sp-meta {
                    margin: 18px 0 0 !important;
                    font-family: var(--font-heading);
                    font-weight: 600;
                    font-size: var(--fs-small) !important;
                    letter-spacing: 0.04em;
                    color: var(--color-text-grey) !important;
                }

                /* ---------- features: hairline rows, no icons ---------- */
                .sp-science { padding: var(--space-section-lg) 0 0; }
                .sp-intro {
                    font-size: var(--fs-body);
                    line-height: 1.65;
                    color: var(--color-text-slate);
                    max-width: var(--measure);
                    margin: 18px 0 0;
                }
                .sp-feature-list { margin-top: 40px; border-top: 1px solid var(--hairline); }
                .sp-feature { padding: 34px 0; border-bottom: 1px solid var(--hairline); }
                .sp-feature h3 {
                    font-family: var(--font-heading);
                    font-weight: 700;
                    font-size: var(--fs-h3);
                    letter-spacing: -0.015em;
                    color: var(--color-text-charcoal);
                    margin: 0 0 8px;
                }
                .sp-feature p {
                    font-size: var(--fs-body);
                    line-height: 1.65;
                    color: var(--color-text-slate);
                    max-width: var(--measure);
                    margin: 0;
                }

                /* ---------- workflow: full-width numbered hairline list ---------- */
                .sp-workflow { padding: var(--space-section-lg) 0 0; }
                .sp-steps { list-style: none; padding: 0; margin: 40px 0 0; border-top: 1px solid var(--hairline); }
                .sp-steps li {
                    display: grid;
                    grid-template-columns: 72px minmax(0, 1fr);
                    align-items: baseline;
                    gap: 24px;
                    padding: 26px 0;
                    border-bottom: 1px solid var(--hairline);
                }
                .sp-step-num {
                    font-family: var(--font-heading);
                    font-weight: 700;
                    font-size: var(--fs-small);
                    letter-spacing: 0.12em;
                    color: var(--color-primary-teal);
                }
                .sp-step-text {
                    display: block;
                    font-family: var(--font-heading);
                    font-weight: 600;
                    font-size: var(--fs-lead);
                    line-height: 1.45;
                    letter-spacing: -0.01em;
                    color: var(--color-text-charcoal);
                }
                .sp-step-note {
                    display: block;
                    margin-top: 6px;
                    font-size: var(--fs-small);
                    line-height: 1.55;
                    color: var(--color-text-slate);
                }

                /* ---------- Myofunctional extras (passed as children) ---------- */
                .sp-stories, .sp-fits { padding: var(--space-section-lg) 0 0; }
                .sp-story-rail {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    column-gap: 64px;
                    margin-top: 40px;
                    border-top: 1px solid var(--hairline);
                }
                .sp-story { padding: 36px 0; border-bottom: 1px solid var(--hairline); }
                .sp-story-num {
                    display: block;
                    font-family: var(--font-heading);
                    font-weight: 700;
                    font-size: var(--fs-small);
                    letter-spacing: 0.12em;
                    color: var(--color-primary-teal);
                    margin-bottom: 12px;
                }
                .sp-story h3 {
                    font-family: var(--font-heading);
                    font-weight: 700;
                    font-size: var(--fs-h3);
                    letter-spacing: -0.015em;
                    color: var(--color-text-charcoal);
                    margin: 0 0 10px;
                }
                .sp-story p {
                    font-size: var(--fs-body);
                    line-height: 1.65;
                    color: var(--color-text-slate);
                    margin: 0 0 14px;
                }
                .sp-story p:last-child { margin-bottom: 0; }
                .sp-pull em {
                    font-family: var(--font-accent);
                    font-style: italic;
                    font-weight: 500;
                    letter-spacing: -0.01em;
                    color: var(--color-primary-deep);
                }
                .sp-story-footer {
                    max-width: var(--measure);
                    margin: 40px 0 0;
                    font-size: var(--fs-body);
                    line-height: 1.6;
                    color: var(--color-text-slate);
                }
                .sp-fit-list { margin-top: 40px; border-top: 1px solid var(--hairline); }
                .sp-fit { padding: 34px 0; border-bottom: 1px solid var(--hairline); }
                .sp-fit h3 {
                    font-family: var(--font-heading);
                    font-weight: 700;
                    font-size: var(--fs-h3);
                    letter-spacing: -0.015em;
                    color: var(--color-text-charcoal);
                    margin: 0 0 8px;
                }
                .sp-fit p {
                    font-size: var(--fs-body);
                    line-height: 1.65;
                    color: var(--color-text-slate);
                    max-width: var(--measure);
                    margin: 0;
                }

                /* ---------- FAQ + CTA ---------- */
                .sp-faq { padding: var(--space-section-lg) 0 0; }
                .sp-faq .system-title { margin-bottom: 32px; }
                .sp-cta { padding: var(--space-section-lg) 0; text-align: center; }
                .sp-cta .statement { margin-bottom: 18px; }
                .sp-cta-text {
                    font-size: var(--fs-body);
                    line-height: 1.6;
                    color: var(--color-text-slate);
                    max-width: 560px;
                    margin: 0 auto 30px;
                }

                @media (max-width: 1024px) {
                    
                    
                    .sp-feature { padding: 26px 0; }
                    .sp-feature h3 { font-size: var(--fs-h3); margin-bottom: 6px; }
                    .sp-feature p { font-size: var(--fs-body); line-height: 1.55; }
                    .sp-steps li { grid-template-columns: 1fr; gap: 6px; }
                    .sp-step-text { font-size: var(--fs-body); }
                }

                @media (max-width: 768px) {
                    /* story blocks become the owner-standard snap rail */
                    .sp-story-rail {
                        display: flex;
                        overflow-x: auto;
                        scroll-snap-type: x mandatory;
                        gap: 16px;
                        border-top: none;
                        margin-top: 32px;
                        padding-bottom: 8px;
                        scrollbar-width: none;
                        -ms-overflow-style: none;
                    }
                    .sp-story-rail::-webkit-scrollbar { display: none; }
                    .sp-story-rail > * { scroll-snap-align: start; flex: none; }
                    .sp-story {
                        width: 82vw;
                        max-width: 340px;
                        padding: 20px 0 4px;
                        border-bottom: none;
                        border-top: 1px solid var(--hairline);
                    }
                    .sp-fit { padding: 24px 0; }
                }
            `}</Style>
        </div>
    );
}
