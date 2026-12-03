import { Helmet } from 'react-helmet-async';
import React, { useEffect } from 'react';
import ServicePageLayout from '../../components/ServicePageLayout';

// Stable object so the layout's video probe effect does not re-run each render.
const VIDEO = { src: '/videos/implant-loop.mp4', poster: '/videos/implant-poster.png', label: 'An implant is placed in the jaw, then a crown is fitted on top' };
import { specialtyFor, fillStats } from '../../data/serviceSeo';
import reviewStats from '../../data/review-stats.json';

const DentalImplants = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const seo = specialtyFor('DentalImplants');
    // Copy lives in src/data/serviceSeo.js so the prerendered HTML matches.
    const faqs = seo.faqs.map(f => ({ q: fillStats(f.q, reviewStats), a: fillStats(f.a, reviewStats) }));

    return (
        <ServicePageLayout
            reviews={[{"author": "Christina Phang", "excerpt": "3 implants done in a jiffy and very well done too"}, {"author": "mike ngui", "excerpt": "My fear of being in the dentist chair has been completely removed by the gentle care I received."}]}
            helmet={(
                <Helmet>
                    <title>{fillStats(seo.title, reviewStats)}</title>
                    <meta name="description" content={fillStats(seo.description, reviewStats)} />
                    <link rel="canonical" href={seo.canonical} />
                </Helmet>
            )}
            image="/images/service_replace.png"
            heroImage="/images/services/implants-hero-v2"
            imagePosition="58% 40%"
            title="Dental Implants"
            titleAccent="Implants"
            lead="Missing a tooth? An implant gives you a new tooth that looks, feels and works like a natural one."
            ctaButtonLabel="I'd like an assessment"
            fitTitle="Is this for you?"
            fitAccent="for you?"
            fit={[
                { icon: 'tooth-gap', h: 'A missing tooth', p: 'An implant fills the gap. Nothing is attached to the teeth next to it, so they are left untouched.' },
                { icon: 'loose-denture', h: 'A loose denture', p: 'Implants can hold a denture so it stays put, instead of relying on fit alone.' },
                { icon: 'extraction', h: 'A tooth that must come out', p: 'We plan what replaces it from the start, so you know the next steps.' },
            ]}
            howTitle="How it works"
            howAccent="works"
            howIntro="What happens, step by step."
            video={VIDEO}
            explainer="/videos/implant-explainer"
            steps={[
                { short: '3D scan' },
                { short: 'Prep work' },
                { short: 'Post placed' },
                { short: 'Bonds over months' },
                { short: 'Crown fitted' },
            ]}
            expectTitle="What to expect"
            expectAccent="expect"
            compareText="Still deciding between an implant, a bridge or a denture?"
            compareLink="Compare your options"
            compareHref="/services/replace"
            expect={[
                { icon: 'time', h: 'Time', p: 'A staged treatment over a period of months, because the bone needs time to heal around the implant.' },
                { icon: 'comfort', h: 'Comfort', p: 'Placement is normally carried out under local anaesthetic. Some soreness afterwards is common and is usually managed with ordinary pain relief.' },
                { icon: 'assessment', h: 'Cost', p: 'Decided at your assessment. We explain it before anything begins.' },
            ]}
            midText="Not sure if an implant suits you? Come in and we will look together."
            faqs={faqs}
            faqIdPrefix="dental-implants"
            faqAnalyticsLabel="specialty-dental-implants"
            ctaTitle="Consult with our specialists today"
            ctaText="Get a professional assessment based on your unique dental structure."
            bookingLabel="Interested in Dental Implants"
            bookingSource="specialty-dental-implants"
            relatedKey="services/replace/dental-implants"
        />
    );
};

export default DentalImplants;
