import React from 'react';
import FaqAccordion from './FaqAccordion';
import Style from './Style';
import { serviceContentFor } from '../data/serviceContent/index.js';

/**
 * The long-form body copy for a /services/* hub page.
 *
 * This copy already existed in src/data/serviceContent/ and was already being
 * written into the crawlable #ssg-content block by vite-plugin-blog-ssg.js.
 * What it was not doing was rendering for an actual visitor: the inline script
 * in the prerendered shell removes #ssg-content the moment React mounts, and
 * nothing in the app rendered the copy in its place. Crawlers saw ~2,300 words,
 * a person saw ~390.
 *
 * Blog posts use the same #ssg-content mechanism without that problem, because
 * BlogPost renders the same post body after the static block goes. This
 * component is the equivalent for the service hubs, so what a visitor reads and
 * what a crawler reads are the same text.
 *
 * `body` is plain text by contract (see serviceContent/index.js) — it is split
 * on blank lines into paragraphs and never interpreted as markup.
 */
export default function ServiceGuide({ category }) {
    const { sections, faqs } = serviceContentFor(`services/${category}`);

    if (!sections.length && !faqs.length) return null;

    return (
        <section className="service-guide section-padding" aria-labelledby="service-guide-heading">
            <div className="container">
                <div className="service-guide-inner">
                    <h2 id="service-guide-heading" className="sr-only">
                        About this treatment
                    </h2>

                    {sections.map((section, i) => (
                        <details key={i} className="service-guide-section">
                            <summary className="service-guide-summary">
                                <h3 className="service-guide-heading">{section.heading || 'Read more'}</h3>
                                <span className="service-guide-toggle" aria-hidden="true" />
                            </summary>
                            {section.body
                                .split(/\n\s*\n/)
                                .map((para) => para.trim())
                                .filter(Boolean)
                                .map((para, j) => (
                                    <p key={j} className="service-guide-para">{para}</p>
                                ))}
                        </details>
                    ))}

                    {faqs.length > 0 && (
                        <div className="service-guide-faqs">
                            <h3 className="service-guide-heading">Common questions</h3>
                            <FaqAccordion
                                items={faqs}
                                idPrefix={`service-${category}`}
                                analyticsLabel={`service-hub-${category}`}
                            />
                        </div>
                    )}
                </div>
            </div>

            <Style>{`
                /* Long explanatory blocks fold into hairline accordions so a phone
                   scroll stays reasonable. <details> keeps every word in the DOM
                   (crawlable, find-in-page opens it); nothing is removed. */
                .service-guide-inner { max-width: var(--measure); margin: 0 auto; }
                .service-guide-section { border-bottom: 1px solid var(--hairline); }
                .service-guide-section:first-of-type { border-top: 1px solid var(--hairline); }
                .service-guide-summary {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 16px;
                    min-height: 44px;
                    padding: 22px 0;
                    cursor: pointer;
                    list-style: none;
                }
                .service-guide-summary::-webkit-details-marker { display: none; }
                .service-guide-heading {
                    font-family: var(--font-heading);
                    font-weight: 700;
                    font-size: var(--fs-h3);
                    line-height: 1.3;
                    letter-spacing: -0.01em;
                    color: var(--color-text-charcoal);
                    margin: 0;
                    transition: color 200ms ease-out;
                }
                @media (hover: hover) { .service-guide-summary:hover .service-guide-heading { color: var(--color-primary-deep); } }
                .service-guide-toggle { position: relative; flex: none; width: 14px; height: 14px; }
                .service-guide-toggle::before, .service-guide-toggle::after {
                    content: "";
                    position: absolute;
                    left: 0; right: 0; top: 50%;
                    height: 2px;
                    margin-top: -1px;
                    background: var(--color-primary-teal);
                    transition: transform 200ms ease-out;
                }
                .service-guide-toggle::after { transform: rotate(90deg); }
                .service-guide-section[open] .service-guide-toggle::after { transform: rotate(0deg); }
                .service-guide-para {
                    font-size: var(--fs-body);
                    line-height: 1.7;
                    margin: 0 0 18px 0;
                    color: var(--color-text-slate);
                }
                .service-guide-section[open] .service-guide-para:last-child { margin-bottom: 26px; }
                .service-guide-faqs { margin-top: 64px; }
                .service-guide-faqs > .service-guide-heading { margin-bottom: 24px; }
                .sr-only {
                    position: absolute;
                    width: 1px;
                    height: 1px;
                    padding: 0;
                    margin: -1px;
                    overflow: hidden;
                    clip: rect(0, 0, 0, 0);
                    white-space: nowrap;
                    border: 0;
                }
                @media (max-width: 768px) {
                    .service-guide-summary { padding: 18px 0; }
                    .service-guide-faqs { margin-top: 48px; }
                }
            `}</Style>
        </section>
    );
}
