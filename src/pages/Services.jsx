import { useBooking } from '../context/BookingContext';
import React, { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Button from '../components/Button';
import RelatedReading from '../components/RelatedReading';
import FaqAccordion from '../components/FaqAccordion';
import { ReviewCards, SpxStyle, BrandStrip, heroPlaceholderStyle } from '../components/ServicePageLayout';
import { brandsFor } from '../data/brands';
import { HERO_SIZES, heroSrcSet, heroFallback, hubHero } from '../data/heroImages';
import useReveal from '../components/useReveal';
import { StatsBand, TrustStyle, hubNumbers } from '../components/TrustNumbers';
import { serviceContentFor } from '../data/serviceContent/index.js';
import Style from '../components/Style';
import { servicesData } from '../data/servicesData';
import ServicesLanding from './ServicesLanding';
import { Helmet } from 'react-helmet-async';
import Loader from '../components/Loader';

// Lazy-loaded Specialty Pages
const WisdomToothSurgery = lazy(() => import('./specialties/WisdomToothSurgery'));
const ClearAligners = lazy(() => import('./specialties/ClearAligners'));
const DentalImplants = lazy(() => import('./specialties/DentalImplants'));
const TeethWhitening = lazy(() => import('./specialties/TeethWhitening'));
const RootCanalTreatment = lazy(() => import('./specialties/RootCanalTreatment'));
const MyofunctionalOrthodontics = lazy(() => import('./specialties/MyofunctionalOrthodontics'));
const CosmeticDentistry = lazy(() => import('./specialties/CosmeticDentistry'));
const PediatricDentistry = lazy(() => import('./specialties/PediatricDentistry'));
const CheckUpCleaning = lazy(() => import('./specialties/CheckUpCleaning'));
const Braces = lazy(() => import('./specialties/Braces'));
const CrownsBridges = lazy(() => import('./specialties/CrownsBridges'));
const Fillings = lazy(() => import('./specialties/Fillings'));
const ToothacheEmergency = lazy(() => import('./specialties/ToothacheEmergency'));
const Veneers = lazy(() => import('./specialties/Veneers'));
const Dentures = lazy(() => import('./specialties/Dentures'));

// Lazy-loaded Location Pages
const DamansaraJaya = lazy(() => import('./locations/DamansaraJaya'));


// The one serif-italic accent phrase per headline (design contract). The data
// strings stay untouched; the accent is a render-time split so the visible
// words are byte-identical to servicesData.
const HERO_ACCENTS = {
    protect: 'For Life.',
    straighten: 'Every Smile.',
    replace: 'Smile Again.',
    enhance: 'Dream Smile.',
    children: 'Smiles & Airways.'
};
// Verbatim Google review lines (src/data/google-reviews.json) that match the
// hub. The cards show the whole review via wholeReview(), which swaps any
// dentist name for "…". Children: the three that speak about children (round 14).
const HUB_REVIEWS = {
    protect: ["Kah Mun Hew", {"author": "mike ngui", "excerpt": "My fear of being in the dentist chair has been completely removed by the gentle care I received."}],
    straighten: [{"author": "Angie Ng", "excerpt": "…detailed in explaining every procedure and solution to my dental (braces) problem."}, "YP Phang"],
    replace: [{"author": "Christina Phang", "excerpt": "3 implants done in a jiffy and very well done too"}, {"author": "Anson Chow", "excerpt": "…helped my wife with her denture, and the fit and function are perfect."}],
    enhance: [{"author": "Max Loh", "excerpt": "…having a brighter smile has definitely helped my confidence when meeting with clients."}, {"author": "Sue Lynn Tiong", "excerpt": "…creating natural-looking veneers, they consistently deliver. Treatment approach is holistic and focused on long-term oral health"}],
    children: ["Lydia Ng", "Gayatri Raja Mohan", "Sian Huey Quah"],
};
const EXPERIENCE_ACCENTS = {
    protect: 'Long-Term Care',
    straighten: '3D Scanning',
    replace: 'Confidence',
    enhance: 'Unique Face',
    children: 'Airways & Smiles'
};

// Wraps `accent` (a trailing phrase of `text`) in <em>. Falls back to the
// plain string if the phrase is not found, so copy edits can never crash.
const withAccent = (text, accent) => {
    if (!accent || !text.endsWith(accent)) return text;
    const head = text.slice(0, text.length - accent.length);
    return (<>{head}<em>{accent}</em></>);
};

const ServiceHub = () => {
    const { openBooking } = useBooking();
    const { category } = useParams();
    const rootRef = useReveal();
    const location = useLocation();

    // Handle hash scrolling from footer link
    useEffect(() => {
        if (location.hash) {
            setTimeout(() => {
                const element = document.getElementById(location.hash.replace('#', ''));
                if (element) {
                    // Clearance for the fixed header only — the old 200 also
                    // padded for the tall dark hero, which is gone.
                    const headerOffset = 140;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            }, 500);
        }
    }, [location]);
    const data = servicesData[category];

    if (!data) return <div className="container section-padding">Service not found</div>;

    // Focal point of each hub hero photo (v4, served 1024 to 3072 wide): [desktop, phone].
    const HERO_POS = {
        protect: ['50% 70%', '61% 50%', 1.08, 1],
        straighten: ['50% 85%', '59% 50%', 1, 1],
        replace: ['50% 70%', '53% 50%', 1.22, 1],
        enhance: ['50% 70%', '56% 50%', 1.1, 1],
        children: ['50% 75%', '55% 50%', 1.15, 1.2],
    };
    // Zoom (desktop from the top-left, phone from the top) nudges the people
    // away from the words: right on desktop, down on phone.
    const [posDesktop, posPhone, zoomDesktop, zoomPhone] = HERO_POS[category] || ['50% 50%', '50% 50%', 1, 1];

    // SEO data for each service category
    const seoData = {
        protect: { title: "Root Canal & Wisdom Tooth Surgery, PJ | iSmile", desc: "Protect & repair your teeth at iSmile Damansara Jaya, Petaling Jaya, check-ups, root canal treatment & wisdom tooth surgery. WhatsApp us to book.", canonical: "https://ismile.com.my/services/protect" },
        straighten: { title: "Braces & Clear Aligners in Petaling Jaya | iSmile", desc: "Straighten your teeth at our Damansara Jaya clinic, braces & clear aligners for adults and teens. Rated 4.8★ on Google. WhatsApp us to book.", canonical: "https://ismile.com.my/services/straighten" },
        replace: { title: "Dental Implants & Dentures in Petaling Jaya | iSmile", desc: "Replace missing teeth at iSmile Damansara Jaya, implants, bridges & dentures from a family practice serving PJ since 2006. WhatsApp us to book.", canonical: "https://ismile.com.my/services/replace" },
        enhance: { title: "Teeth Whitening & Veneers in Petaling Jaya | iSmile", desc: "Cosmetic dentistry at our Damansara Jaya clinic, teeth whitening, veneers & smile makeovers. WhatsApp us to book.", canonical: "https://ismile.com.my/services/enhance" },
        children: { title: "Children's Dentistry in Petaling Jaya | iSmile", desc: "Children's dental care in Damansara Jaya, PJ, first visits, check-ups & preventive care from a family practice since 2006. WhatsApp us to book.", canonical: "https://ismile.com.my/services/children" }
    };
    const seo = seoData[category] || { title: "Dental Services in Petaling Jaya | iSmile Dental Clinic", desc: "Comprehensive family dental care in Damansara Jaya, Petaling Jaya, from check-ups to implants. WhatsApp us to book.", canonical: "https://ismile.com.my/services" };

    const benefitsList = data.experience.benefits || null;
    const comparisonList = data.experience.comparison || null;

    // The hub FAQ (round 15): the consolidated questions in
    // src/data/serviceContent/. The crawler block and FAQPage data are
    // built from the same list.
    const hubFaqs = serviceContentFor(`services/${category}`).faqs;
    const strip = hubNumbers(category);
    const img = hubHero(category);

    return (
        <div className="service-hub spx" ref={rootRef}>
            <Helmet>
                <title>{seo.title}</title>
                <meta name="description" content={seo.desc} />
                <link rel="canonical" href={seo.canonical} />
            </Helmet>

            {/* Hero: the treatment-page hero, words on the photo */}
            <section className="spx-hero">
                <div className="spx-hero-media" style={heroPlaceholderStyle(img, posDesktop)}>
                    <picture>
                        <source type="image/webp" srcSet={heroSrcSet(img, 'webp')} sizes={HERO_SIZES} />
                        <img
                            className="hub-hero-img"
                            src={heroFallback(img)}
                            srcSet={heroSrcSet(img, 'jpg')}
                            sizes={HERO_SIZES}
                            alt={data.displayTitle}
                            width="3072"
                            height="2048"
                            style={{ '--pos': posDesktop, '--pos-m': posPhone, '--zoom': zoomDesktop, '--zoom-m': zoomPhone }}
                            loading="eager"
                            fetchpriority="high"
                        />
                    </picture>
                    <div className="spx-hero-scrim" aria-hidden="true" />
                </div>
                <div className="container spx-hero-copy">
                    <h1 className="svc-hero-title">{withAccent(data.hero, HERO_ACCENTS[category])}</h1>
                    <p className="svc-hero-lead">{data.description}</p>
                    <div className="svc-hero-action">
                        <Button onClick={() => openBooking(`Interested in ${data.title.split("\n")[0]}`, "services-hub-hero")}>Book Consultation</Button>
                    </div>
                </div>
            </section>

            {/* Exact figures, full-bleed band (same component as the treatment pages) */}
            {strip && (
                <section className="tn-section hub-numbers-band" aria-label="iSmile in numbers">
                    <StatsBand items={strip} />
                    <TrustStyle />
                </section>
            )}

            <BrandStrip brands={brandsFor(`services/${category}`)} />

            <ReviewCards authors={HUB_REVIEWS[category]} />

            {/* Key Services: hairline rows linking to the treatment pages, then the spotlight */}
            <section className="hub-services-section spx-band-tint">
                <div className="container">
                    <h2 className="section-title hub-services-title" data-reveal>Key <em>Services</em></h2>
                    <ul className="hub-service-list" data-reveal-group>
                        {data.services.map((item, i) => (
                            <li key={i} className="hub-service-row">
                                {item.path ? (
                                    <Link to={item.path} className="hub-service-main hub-service-link">
                                        <span className="hub-service-text">
                                            <span className="hub-service-name">{item.name}</span>
                                            <span className="hub-service-desc">{item.desc}</span>
                                        </span>
                                        <ArrowUpRight size={20} className="hub-service-arrow" aria-hidden="true" />
                                    </Link>
                                ) : (
                                    <div className="hub-service-main">
                                        <span className="hub-service-text">
                                            <span className="hub-service-name">{item.name}</span>
                                            <span className="hub-service-desc">{item.desc}</span>
                                        </span>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>

                    <div className="hub-tier1" data-reveal>
                        <Link to={data.tier1.path} className="hub-tier1-title-link">
                            <h3 className="hub-tier1-title">{data.tier1.title}</h3>
                        </Link>
                        <p className="hub-tier1-desc">{data.tier1.desc}</p>
                        <Link to={data.tier1.path} className="quiet-link">
                            Learn More <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Experience: title + lead on the left, hairline list on the right */}
            <section className="hub-experience spx-band-white">
                <div className="container hub-experience-grid">
                    <div className="hub-experience-copy">
                        <h2 className="section-title" data-reveal>{withAccent(data.experience.title, EXPERIENCE_ACCENTS[category])}</h2>
                        <p className="hub-experience-lead" data-reveal>{data.experience.desc}</p>
                    </div>
                    <div className="hub-experience-list-wrap">
                        {benefitsList && (
                            <ul className="hub-experience-list" data-reveal-group>
                                {benefitsList.map((feat, i) => (
                                    <li key={i} className="hub-experience-item">{feat}</li>
                                ))}
                            </ul>
                        )}
                        {comparisonList && (
                            <>
                                <h3 className="hub-comparison-title" data-reveal>{data.experience.visualTitle}</h3>
                                <ul className="hub-experience-list" data-reveal-group>
                                    {comparisonList.map((row, i) => (
                                        <li key={i} className="hub-experience-item">
                                            <strong>{row.label}:</strong> {row.text}
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* FAQ: heading on the left (sticky on desktop), accordion on the right */}
            {hubFaqs.length > 0 && (
                <section className="hub-faq spx-band-tint" aria-labelledby="hub-faq-heading">
                    <div className="container hub-faq-grid">
                        <div className="hub-faq-head">
                            <h2 id="hub-faq-heading" className="section-title" data-reveal>Common <em>questions</em></h2>
                            <p className="hub-faq-intro" data-reveal>What patients ask us most. Tap a question to open it.</p>
                        </div>
                        <FaqAccordion
                            items={hubFaqs}
                            idPrefix={`service-${category}`}
                            analyticsLabel={`service-hub-${category}`}
                            reveal
                        />
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="sp-cta hub-cta spx-band-white">
                <div className="container" data-reveal-group>
                    <h2 className="statement">Ready for a <em>healthier smile?</em></h2>
                    <div className="hub-cta-action">
                        <Button onClick={() => openBooking(`Interested in ${data.title.split("\n")[0]}`, "services-hub-cta")}>Book Consultation</Button>
                    </div>
                </div>
            </section>

            <RelatedReading pathKey={`services/${category}`} />

            <SpxStyle />
            <Style>{`
                .hub-hero-img { object-position: var(--pos); transform: scale(var(--zoom, 1)); transform-origin: 0% 0%; }
                /* Keep the words in the empty left of the photo, off the people. */
                @media (min-width: 769px) { .service-hub .svc-hero-lead { max-width: clamp(250px, 22vw, 340px); } }
                @media (max-width: 768px) {
                    /* Phone: the people sit low in these photos and the wall above
                       them is empty, so the words go up there and the button stays
                       at the bottom. */
                    .hub-hero-img { object-position: var(--pos-m); transform: scale(var(--zoom-m, 1)); transform-origin: 50% 0%; }
                    .service-hub .spx-hero-copy { top: 104px !important; bottom: 28px !important; display: flex; flex-direction: column; }
                    .service-hub .spx-hero-copy .svc-hero-action { margin-top: auto; }
                    .service-hub .spx-hero-scrim { background: linear-gradient(180deg, rgba(8,28,36,0.62) 0%, rgba(8,28,36,0.42) 26%, rgba(8,28,36,0) 46%, rgba(8,28,36,0) 78%, rgba(8,28,36,0.45) 100%) !important; }
                }

                /* ---------- Key Services + Tier 1 ---------- */
                .hub-services-section { padding: var(--space-section-lg) 0; }
                .hub-service-list {
                    list-style: none; padding: 0; margin: 40px 0 0;
                    border-top: 1px solid var(--hairline);
                }
                .hub-service-row { border-bottom: 1px solid var(--hairline); }
                .hub-service-main {
                    display: flex; align-items: center; justify-content: space-between; gap: 24px;
                    padding: 22px 4px; min-height: 44px; text-decoration: none;
                }
                .hub-service-text { display: block; min-width: 0; }
                .hub-service-name {
                    display: block;
                    font-family: var(--font-heading); font-size: var(--fs-lead); font-weight: 600;
                    color: var(--color-text-charcoal); transition: color 200ms ease-out;
                }
                .hub-service-desc {
                    display: block; margin-top: 4px; max-width: 64ch;
                    font-size: var(--fs-body); color: var(--color-text-slate); line-height: 1.5;
                }
                .hub-service-arrow { flex: none; color: var(--color-primary-deep); transition: transform 250ms var(--ease); }
                @media (hover: hover) {
                    .hub-service-link:hover .hub-service-name { color: var(--color-primary-deep); }
                    .hub-service-link:hover .hub-service-arrow { transform: translate(3px, -3px); }
                }

                .hub-tier1 { padding: 56px 4px 0; max-width: 640px; }
                .hub-tier1-title-link { text-decoration: none; }
                .hub-tier1-title {
                    font-family: var(--font-heading); font-weight: 700; font-size: var(--fs-h3);
                    line-height: 1.2; letter-spacing: -0.01em; color: var(--color-text-charcoal);
                    margin: 0 0 12px; transition: color 200ms ease-out;
                }
                .hub-tier1-title-link:hover .hub-tier1-title { color: var(--color-primary-deep); }
                .hub-tier1-desc { font-size: var(--fs-body); color: var(--color-text-slate); line-height: 1.6; margin: 0 0 20px; }

                /* ---------- Experience ---------- */
                .hub-experience { padding: var(--space-section-lg) 0; }
                .hub-experience-grid {
                    display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
                    gap: 60px; align-items: start;
                }
                .hub-experience-lead {
                    font-size: var(--fs-lead); line-height: 1.65; color: var(--color-text-slate);
                    margin: 20px 0 0; max-width: 90%;
                }
                .hub-comparison-title {
                    font-family: var(--font-heading); font-weight: 700; font-size: var(--fs-body);
                    letter-spacing: -0.01em; color: var(--color-text-charcoal);
                    margin: 0 0 4px; padding: 0 12px 14px;
                }
                .hub-experience-list { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--hairline); }
                .hub-experience-item {
                    padding: 18px 12px; border-bottom: 1px solid var(--hairline);
                    font-size: var(--fs-body); line-height: 1.55; color: var(--color-text-charcoal);
                }
                .hub-experience-item strong { font-weight: 600; }


                /* ---------- CTA ---------- */
                .hub-cta-action { margin-top: 32px; }

                @media (max-width: 1024px) {
                    .hub-services-section { padding: 56px 0; }
                    .hub-service-list { margin-top: 24px; }
                    .hub-service-main { padding: 18px 2px; gap: 14px; }
                    .hub-service-name { font-size: var(--fs-body); }
                    .hub-service-desc { font-size: var(--fs-small); }
                    .hub-tier1 { padding: 40px 2px 0; }

                    .hub-experience { padding: 56px 0; }
                    .hub-experience-grid { grid-template-columns: 1fr; gap: 28px; }
                    .hub-experience-lead { max-width: 100%; font-size: var(--fs-body); line-height: 1.55; margin-top: 12px; }
                    .hub-comparison-title { padding: 0 6px 10px; }
                    .hub-experience-item { padding: 14px 6px; font-size: var(--fs-body); }

                }
            `}</Style>
        </div>
    );
};

const Services = () => {
    return (
        <Routes>
            <Route path="/" element={<ServicesLanding />} />

            {/* Location Pages */}
            <Route path="locations/damansara-jaya" element={(
                <Suspense fallback={<Loader />}>
                    <DamansaraJaya />
                </Suspense>
            )} />

            {/* Main Category Pages */}
            <Route path=":category" element={<ServiceHub />} />

            {/* Specialty Sub-Pages */}
            <Route path="protect/wisdom-tooth" element={(
                <Suspense fallback={<Loader />}>
                    <WisdomToothSurgery />
                </Suspense>
            )} />
            <Route path="protect/root-canal" element={(
                <Suspense fallback={<Loader />}>
                    <RootCanalTreatment />
                </Suspense>
            )} />
            <Route path="straighten/clear-aligners" element={(
                <Suspense fallback={<Loader />}>
                    <ClearAligners />
                </Suspense>
            )} />
            <Route path="replace/dental-implants" element={(
                <Suspense fallback={<Loader />}>
                    <DentalImplants />
                </Suspense>
            )} />
            <Route path="enhance/teeth-whitening" element={(
                <Suspense fallback={<Loader />}>
                    <TeethWhitening />
                </Suspense>
            )} />
            <Route path="children/myofunctional" element={(
                <Suspense fallback={<Loader />}>
                    <MyofunctionalOrthodontics />
                </Suspense>
            )} />
            <Route path="enhance/cosmetic-dentistry" element={(
                <Suspense fallback={<Loader />}>
                    <CosmeticDentistry />
                </Suspense>
            )} />
            <Route path="children/pediatric-dentistry" element={(
                <Suspense fallback={<Loader />}>
                    <PediatricDentistry />
                </Suspense>
            )} />
            <Route path="protect/check-up-cleaning" element={(
                <Suspense fallback={<Loader />}>
                    <CheckUpCleaning />
                </Suspense>
            )} />
            <Route path="straighten/braces" element={(
                <Suspense fallback={<Loader />}>
                    <Braces />
                </Suspense>
            )} />
            <Route path="protect/crowns-bridges" element={(
                <Suspense fallback={<Loader />}>
                    <CrownsBridges />
                </Suspense>
            )} />
            <Route path="protect/fillings" element={(
                <Suspense fallback={<Loader />}>
                    <Fillings />
                </Suspense>
            )} />
            <Route path="protect/toothache-emergency" element={(
                <Suspense fallback={<Loader />}>
                    <ToothacheEmergency />
                </Suspense>
            )} />
            <Route path="enhance/veneers" element={(
                <Suspense fallback={<Loader />}>
                    <Veneers />
                </Suspense>
            )} />
            <Route path="replace/dentures" element={(
                <Suspense fallback={<Loader />}>
                    <Dentures />
                </Suspense>
            )} />
        </Routes>
    );
};

export default Services;
