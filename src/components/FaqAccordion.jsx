import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Style from './Style';

/**
 * Collapsible question list, collapsed by default.
 *
 * The specialty pages and /services rendered their FAQs as a grid of always-open
 * cards, which buried the page's own content under a wall of answers nobody had
 * asked for yet. /faq, the blog posts and the location page were already
 * accordions; this is the shared version so the fourth pattern doesn't appear.
 *
 * Items open independently — reading one answer should not close another, which
 * matches how the existing accordions behave.
 *
 * The expand/collapse uses grid-template-rows 0fr -> 1fr rather than a
 * max-height cap: a capped height silently clips any answer taller than the
 * guess, and some of these run long.
 */
export default function FaqAccordion({ items = [], idPrefix = 'faq', analyticsLabel = 'faq', reveal = false }) {
    const [open, setOpen] = useState(() => new Set());

    if (!items.length) return null;

    const toggle = (i) => {
        setOpen((prev) => {
            const next = new Set(prev);
            if (next.has(i)) next.delete(i);
            else next.add(i);
            return next;
        });
    };

    return (
        <div className="faq-accordion" {...(reveal ? { 'data-reveal-group': '' } : {})}>
            {items.map((item, i) => {
                const isOpen = open.has(i);
                const answerId = `${idPrefix}-answer-${i}`;
                const buttonId = `${idPrefix}-question-${i}`;
                return (
                    <div key={i} className={`faq-accordion-item ${isOpen ? 'is-open' : ''}`}>
                        <h3 className="faq-accordion-heading">
                            <button
                                type="button"
                                id={buttonId}
                                className="faq-accordion-trigger"
                                onClick={() => toggle(i)}
                                aria-expanded={isOpen}
                                aria-controls={answerId}
                                data-analytics-click="faq-toggle"
                                data-analytics-label={analyticsLabel}
                            >
                                <span>{item.q}</span>
                                <ChevronDown size={20} aria-hidden="true" className="faq-accordion-chevron" />
                            </button>
                        </h3>
                        <div
                            id={answerId}
                            role="region"
                            aria-labelledby={buttonId}
                            className="faq-accordion-panel"
                        >
                            <div className="faq-accordion-panel-inner">
                                {/* A text answer splits into paragraphs on blank lines;
                                    an answer written as markup (a link inside) renders as it is. */}
                                {typeof item.a === 'string'
                                    ? item.a.split(/\n\s*\n/).map((para) => para.trim()).filter(Boolean).map((para, j) => (
                                        <p key={j}>{para}</p>
                                    ))
                                    : <p>{item.a}</p>}
                                {Array.isArray(item.links) && item.links.length > 0 && (
                                    <p className="faq-accordion-more">
                                        More on this:{' '}
                                        {item.links.map((l, j) => (
                                            <React.Fragment key={l.to + j}>
                                                {j > 0 && ' · '}
                                                <Link to={l.to}>{l.label}</Link>
                                            </React.Fragment>
                                        ))}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}

            <Style>{`
                /* Left-aligned with its own heading (owner, 8 Sep 2026: a
                   centred accordion under a left heading read as misaligned).
                   Callers that want a narrower measure set their own width. */
                .faq-accordion {
                    max-width: 820px;
                    margin: 40px 0 0;
                    text-align: left;
                }

                /* Hairline rows, not cards (design-system rollout, 7 Sep 2026):
                   no background, border-radius or shadow — a 1px rule under each
                   question, matching the homepage's row language. */
                .faq-accordion-item {
                    border-bottom: 1px solid var(--hairline);
                }
                .faq-accordion-item:first-child {
                    border-top: 1px solid var(--hairline);
                }

                .faq-accordion-heading {
                    margin: 0;
                    font-size: inherit;
                    font-weight: inherit;
                }

                .faq-accordion-trigger {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 16px;
                    width: 100%;
                    padding: 22px 4px;
                    background: none;
                    border: none;
                    font: inherit;
                    text-align: left;
                    cursor: pointer;
                    color: var(--color-text-charcoal);
                    font-family: var(--font-heading);
                    font-weight: 700;
                    font-size: 1.05rem;
                    line-height: 1.4;
                }

                /* Mouse only: on phones a tap leaves :hover stuck, so the last
                   question tapped stayed teal. */
                @media (hover: hover) {
                    .faq-accordion-trigger:hover { color: var(--color-primary-deep); }
                }

                .faq-accordion-trigger:focus-visible {
                    outline: 2px solid var(--color-primary);
                    outline-offset: 2px;
                    border-radius: 6px;
                }

                .faq-accordion-chevron {
                    flex-shrink: 0;
                    color: var(--color-primary-teal);
                    transition: transform 0.25s ease;
                }

                .faq-accordion-item.is-open .faq-accordion-chevron {
                    transform: rotate(180deg);
                }

                .faq-accordion-panel {
                    display: grid;
                    grid-template-rows: 0fr;
                    transition: grid-template-rows 0.4s var(--ease-slow);
                }

                .faq-accordion-item.is-open .faq-accordion-panel {
                    grid-template-rows: 1fr;
                }

                .faq-accordion-panel-inner {
                    overflow: hidden;
                }

                .faq-accordion-panel-inner p {
                    margin: 0;
                    padding: 0 4px 16px;
                    color: var(--color-text-slate);
                    line-height: 1.7;
                    font-size: 1rem;
                }

                .faq-accordion-panel-inner p:last-child { padding-bottom: 24px; }
                .faq-accordion-more { font-size: 0.95rem !important; }
                .faq-accordion-more a { color: var(--color-primary-deep); font-weight: 600; text-decoration: none; }
                .faq-accordion-more a:hover { text-decoration: underline; }

                @media (max-width: 1024px) {
                    .faq-accordion { margin-top: 28px; }
                    .faq-accordion-trigger { padding: 16px 2px; font-family: var(--font-body); font-weight: 600; font-size: 0.98rem; line-height: 1.45; }
                    .faq-accordion-panel-inner p { padding: 0 2px 14px; font-size: 0.95rem; }
                    .faq-accordion-panel-inner p:last-child { padding-bottom: 18px; }
                }

                @media (prefers-reduced-motion: reduce) {
                    .faq-accordion-panel,
                    .faq-accordion-chevron,
                    .faq-accordion-item { transition: none; }
                }
            `}</Style>
        </div>
    );
}
