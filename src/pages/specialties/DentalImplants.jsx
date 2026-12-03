import { Helmet } from 'react-helmet-async';
import React, { useEffect } from 'react';
import ServicePageLayout from '../../components/ServicePageLayout';
import { Clock, Smile, ClipboardCheck } from 'lucide-react';
import { ArtMissing, ArtDenture, ArtExtract, ArtImplant, ArtBridge, ArtDentureOpt, ArtScan, ArtPrep, ArtPlace, ArtBond, ArtFitted } from '../../components/implantArt';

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
            imagePosition="70% 30%"
            title="Dental Implants"
            titleAccent="Implants"
            lead="Missing a tooth? An implant gives you a new tooth that looks, feels and works like a natural one."
            ctaButtonLabel="I'd like an assessment"
            fitTitle="Is this for you?"
            fit={[
                { label: 'Missing tooth', art: ArtMissing, h: 'A missing tooth', p: 'An implant fills the gap. Nothing is attached to the teeth next to it, so they are left untouched.' },
                { label: 'Loose denture', art: ArtDenture, h: 'A loose denture', p: 'Implants can hold a denture so it stays put, instead of relying on fit alone.' },
                { label: 'Tooth must come out', art: ArtExtract, h: 'A tooth that must come out', p: 'We plan what replaces it from the start, so you know the next steps.' },
            ]}
            optionsTitle="Your options, honestly"
            options={[
                { label: 'Implant', art: ArtImplant, rows: [
                    { k: 'What it is', v: 'Replaces the root of the tooth as well as the crown.' },
                    { k: 'The teeth next to it', v: 'Nothing is attached to the neighbouring teeth, so those teeth are left untouched.' },
                    { k: 'What to expect', v: 'A sequence of appointments spread over a period of months.' },
                ] },
                { label: 'Bridge', art: ArtBridge, rows: [
                    { k: 'What it is', v: 'A fixed solution. The replacement tooth is joined to crowns that sit over the teeth on either side of the gap.' },
                    { k: 'The teeth next to it', v: 'Healthy neighbouring teeth may need to be reduced to hold the bridge.' },
                    { k: 'What to expect', v: 'It can be a sensible choice where those teeth already carry large fillings or crowns.' },
                ] },
                { label: 'Denture', art: ArtDentureOpt, rows: [
                    { k: 'What it is', v: 'Removable. A partial denture replaces several missing teeth, and a complete denture replaces a full arch.' },
                    { k: 'The teeth next to it', v: 'It is taken out to clean, so nothing is fixed in place.' },
                    { k: 'What to expect', v: 'Often the practical choice where teeth are missing across different parts of the mouth, or where implants are not suitable.' },
                ] },
            ]}
            optionsNote="Each of these can be the right answer. We help you choose at your assessment."
            howTitle="How it works"
            howIntro="What happens, step by step."
            video={VIDEO}
            steps={[
                { art: ArtScan, t: 0, text: 'We check your mouth and take a 3D scan of the bone.' },
                { art: ArtPrep, t: 0, text: 'Any work needed first is done, like taking out a tooth.' },
                { art: ArtPlace, t: 0.3, text: 'The implant is placed, with the area numbed.' },
                { art: ArtBond, t: 3, text: 'The implant bonds with the bone.', note: 'This takes a few months. A temporary tooth can often be provided during this time.' },
                { art: ArtFitted, t: 5.5, text: 'Your new tooth is fitted and your bite is checked.' },
            ]}
            expectTitle="What to expect"
            expect={[
                { icon: Clock, h: 'Time', p: 'A staged treatment over a period of months, because the bone needs time to heal around the implant.' },
                { icon: Smile, h: 'Comfort', p: 'Placement is normally carried out under local anaesthetic. Some soreness afterwards is common and is usually managed with ordinary pain relief.' },
                { icon: ClipboardCheck, h: 'Cost', p: 'Decided at your assessment. We explain it before anything begins.' },
            ]}
            midText="Not sure which option suits you? Come in and we will look together."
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
