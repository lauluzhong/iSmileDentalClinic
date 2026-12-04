import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ServicePageLayout from './ServicePageLayout';
import { specialtyFor, fillStats } from '../data/serviceSeo';
import { TREATMENT_PAGES } from '../data/treatmentPages';
import reviewStats from '../data/review-stats.json';

/** One treatment page, built from serviceSeo.js (SEO + FAQs) and treatmentPages.js (body). */
export default function TreatmentPage({ id }) {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const seo = specialtyFor(id);
    const c = TREATMENT_PAGES[id];
    const faqs = seo.faqs.map((f) => ({ q: fillStats(f.q, reviewStats), a: fillStats(f.a, reviewStats) }));
    const slug = seo.path.split('/').pop();
    return (
        <ServicePageLayout
            helmet={(
                <Helmet>
                    <title>{fillStats(seo.title, reviewStats)}</title>
                    <meta name="description" content={fillStats(seo.description, reviewStats)} />
                    <link rel="canonical" href={seo.canonical} />
                </Helmet>
            )}
            reviews={c.reviews}
            image={c.image}
            heroImage={c.heroImage}
            imagePosition={c.imagePosition || '50% 30%'}
            title={c.title}
            titleAccent={c.titleAccent}
            lead={c.lead}
            ctaButtonLabel={c.ctaButtonLabel || "I'd like an assessment"}
            fitTitle="Is this for you?" fitAccent="for you?" fit={c.fit}
            howTitle="How it works" howAccent="works" howIntro="What happens, step by step."
            steps={c.steps}
            expectTitle="What to expect" expectAccent="expect" expect={c.expect}
            compareText={c.compareText} compareLink={c.compareLink} compareHref={c.compareHref}
            midText={c.midText}
            faqs={faqs}
            faqIdPrefix={slug}
            faqAnalyticsLabel={`specialty-${slug}`}
            ctaTitle={c.ctaTitle}
            ctaText={c.ctaText}
            bookingLabel={`Interested in ${c.title}`}
            bookingSource={`specialty-${slug}`}
            relatedKey={seo.path}
        />
    );
}
