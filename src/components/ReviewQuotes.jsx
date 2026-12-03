import React from 'react';
import reviewData from '../data/google-reviews.json';

/**
 * Shows 1-3 Google review lines, verbatim from src/data/google-reviews.json
 * (looked up by author, never retyped). Only pass reviews that name no dentist.
 * Testimonial format: quote + attribution, no title line.
 */
export default function ReviewQuotes({ authors = [] }) {
    const picks = authors
        .map((a) => reviewData.reviews.find((r) => r.author === a))
        .filter(Boolean)
        .slice(0, 3);
    if (!picks.length) return null;
    return (
        <section className="svc-proof" aria-label="Google reviews">
            <div className="container">
                <div className="svc-proof-list">
                    {picks.map((r) => (
                        <blockquote key={r.author} className="svc-proof-quote">
                            <p>“{r.text}”</p>
                            <footer>{r.author} · Google review</footer>
                        </blockquote>
                    ))}
                </div>
            </div>
        </section>
    );
}
