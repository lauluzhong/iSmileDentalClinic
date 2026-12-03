import { Helmet } from 'react-helmet-async';
import React, { useEffect } from 'react';
import SpecialtyLayout from '../../components/SpecialtyLayout';
import { specialtyFor, fillStats } from '../../data/serviceSeo';
import reviewStats from '../../data/review-stats.json';

const CosmeticDentistry = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const seo = specialtyFor('CosmeticDentistry');
    // Copy lives in src/data/serviceSeo.js so the prerendered HTML matches.
    const faqs = seo.faqs.map(f => ({ q: fillStats(f.q, reviewStats), a: fillStats(f.a, reviewStats) }));

    return (
        <SpecialtyLayout
            reviews={[{"author": "Sue Lynn Tiong", "excerpt": "…creating natural-looking veneers, they consistently deliver. Treatment approach is holistic and focused on long-term oral health"}]}
            helmet={(
                <Helmet>
                    <title>{fillStats(seo.title, reviewStats)}</title>
                    <meta name="description" content={fillStats(seo.description, reviewStats)} />
                    <link rel="canonical" href={seo.canonical} />
                </Helmet>
            )}
            image="/images/veneers_hero_1765825257935.png"
            imagePosition="center 30%"
            title="Cosmetic Dentistry"
            titleAccent="Dentistry"
            numbers={["1,200+ veneers made to fix chips, gaps and stains"]}
            subline="Cosmetic Dentistry in Petaling Jaya"
            lead="Design your dream smile with aesthetic dental treatments tailored to your unique facial features. From veneers to full mouth rehabilitation, we combine art and science for results that look natural and function beautifully."
            scienceTitle="The Art & Science"
            scienceIntro="True cosmetic dentistry goes beyond just 'white teeth'. We analyze and design a smile with function in mind that is pleasing and harmonious with your facial features."
            features={[
                {
                    h4: 'Smile Analysis',
                    p: 'We evaluate tooth proportions, gum display, lip support, and facial symmetry to create a smile that is uniquely yours.',
                },
                {
                    h4: 'Trial Smile Mock-ups',
                    p: 'Preview your new smile before any treatment. See and feel how it looks in your mouth, then approve before we proceed.',
                },
                {
                    h4: 'Minimally Invasive Protocols',
                    p: 'We preserve natural tooth structure wherever possible. Composite veneers often require little to no reduction.',
                },
            ]}
            workflowTitle="Treatment Options"
            workflow={[
                { text: 'Composite Veneers — Direct bonding, single visit' },
                { text: 'Ceramic Veneers — Lab-made, superior aesthetics' },
                { text: 'All-Ceramic Crowns — Strength and beauty combined' },
                { text: 'Full Mouth Rehabilitation — Complete transformation' },
            ]}
            faqs={faqs}
            faqIdPrefix="cosmetic-dentistry"
            faqAnalyticsLabel="specialty-cosmetic-dentistry"
            ctaTitle="Design your perfect smile"
            ctaAccent="perfect smile"
            ctaText="Book a cosmetic consultation to explore your options."
            bookingLabel="Interested in Cosmetic Dentistry"
            bookingSource="specialty-cosmetic-dentistry"
            relatedKey="services/enhance/cosmetic-dentistry"
        />
    );
};

export default CosmeticDentistry;
