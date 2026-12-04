import reviewData from '../data/google-reviews.json';

/**
 * Whole Google review for a treatment page (owner, 5 Dec 2026: "why
 * wouldn't we use the whole review?"). Service pages never name a dentist
 * and never mention cost: a dentist's name is replaced by "…" (the elision
 * convention approved 3 Dec 2026) and any sentence about cost is left out,
 * also marked "…". Staff first names (Elaine) become a bracketed role
 * such as "[the front desk]" (owner, 5 Dec 2026); brackets mark our edit. Every kept piece is verbatim; nothing is retyped.
 */
const NAME = /\b(?:Dr\.?|Doktor|Doctor)\s*(?:[A-Z][a-z]+)(?:\s+(?:Haw|Yeng|Chin|Ong|Mah|Ling|Ma))*|\b(?:Jean|Amy|Azelia|Priscilla)(?:\s+(?:Ong|Chin))?\b/g;
const COST = /\bcost|\bprice|\bexpensive|\bRM\s?\d|negative review/i;

export function wholeReview(author) {
    const r = reviewData.reviews.find((x) => x.author === author);
    if (!r || !r.text) return null;
    const sentences = r.text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])(?<!\bDr\.)\s+/);
    const out = [];
    let gap = false;
    sentences.forEach((s) => {
        if (COST.test(s)) { gap = true; return; }
        let t = s.replace(/receptionist Elaine/g, '[the receptionist]').replace(/Elaine at the reception/g, '[the reception team]').replace(/\bElaine\b/g, '[the front desk]')
            .replace(NAME, '…').replace(/…'s\b/g, '…').replace(/…\s*,\s*…/g, '…');
        if (/^[\s…,.!-]*$/.test(t)) { gap = true; return; }
        out.push(gap && out.length ? `… ${t}` : t);
        gap = false;
    });
    if (!out.length) return null;
    return { author: r.author, text: out.join(' ') + (gap ? ' …' : '') };
}
