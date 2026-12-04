import React from 'react';
import reviewData from '../data/google-reviews.json';

/**
 * Shows 1-3 Google review lines from src/data/google-reviews.json.
 * Each item is an author name (whole review) or { author, excerpt }.
 * An excerpt may skip words with "…" (e.g. to leave out a dentist's name,
 * owner-approved 3 Dec 2026); every fragment between "…" must appear
 * verbatim in the review text, or the quote is dropped. Never retype.
 */
const norm = (s) => s.replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();

export function resolve(item) {
    const author = typeof item === 'string' ? item : item.author;
    const r = reviewData.reviews.find((x) => x.author === author);
    if (!r) return null;
    if (typeof item === 'string') return { author, text: r.text };
    const full = norm(r.text);
    const ok = item.excerpt
        .split('…')
        .map((f) => norm(f))
        .filter(Boolean)
        .every((f) => full.includes(f));
    return ok ? { author, text: item.excerpt } : null;
}

export default function ReviewQuotes({ authors = [] }) {
    const picks = authors.map(resolve).filter(Boolean).slice(0, 3);
    if (!picks.length) return null;
    return (
        <section className="svc-proof" aria-label="Google reviews">
            <div className="container">
                <div className="svc-proof-list">
                    {picks.map((r) => (
                        <blockquote key={r.author} className="svc-proof-quote">
                            <p>“{r.text}”</p>
                            <footer>{r.author.split(' ')[0].replace(/^./, (c) => c.toUpperCase())} · Google review</footer>
                        </blockquote>
                    ))}
                </div>
            </div>
        </section>
    );
}
