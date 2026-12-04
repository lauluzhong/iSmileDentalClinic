import { Helmet } from 'react-helmet-async';
import React, { useEffect } from 'react';
import Button from '../components/Button';
import FaqAccordion from '../components/FaqAccordion';
import { Reveal, FadeIn } from '../components/Reveal';
import Style from '../components/Style';
import { FAQ_CSS } from '../styles/pageStyles';
import { hreflangLinks, LangSwitch } from '../i18n/intlRoutes.jsx';
import { enrichEvent } from '../lib/attribution';
import { CORE_PAGES } from '../data/corePagesSeo';
import { fillStats } from '../data/serviceSeo';
import reviewStats from '../data/review-stats.json';

const faqData = [
    { category: "Visiting & Payments", questions: [
        { q: "Where can I park?", a: "Street parking is available around the clinic. For your convenience, there is also covered parking at Atria Shopping Gallery just a short 1 minute walk from our clinic." },
        { q: "Where is the clinic, and how do I book a visit?", a: <>We are in Damansara Jaya, Petaling Jaya, and see patients from across PJ and nearby areas. We operate strictly by appointment to ensure every patient receives dedicated care. Please call or WhatsApp us at <a href="https://wa.me/60163222135" target="_blank" rel="noopener noreferrer" className="phone-link">+60163222135</a> to schedule your visit.</> },
        { q: "Do you accept credit cards?", a: "Yes, we accept all major credit cards, including Visa and Mastercard. We also support various E-wallets and DuitNow QR transfers for a contactless payment experience." },
        { q: "How can I obtain information regarding the pricing of treatments?", a: "Treatment costs vary based on individual needs. During your consultation, we will provide a personalized treatment plan and a clear breakdown of costs before you proceed." },
        { q: "Can I claim dental treatment on insurance?", a: "We provide receipts and documentation to support claims. Patients pay for treatment first and then submit the claim to their own insurer or company, and what is covered depends on the individual policy." },
        { q: "Is the clinic wheelchair accessible?", a: "Yes, we are located on the ground floor with full wheelchair access. We also have allocated parking right in front of the clinic for those who may need easier access, such as wheelchair users or our elderly patients." }
    ] },
    { category: "General Dental Care", questions: [
        { q: "How often should I visit the dentist?", a: "We recommend a routine check-up and professional cleaning every 6 months. Regular visits help maintain optimal oral health and allow us to detect potential issues before they become serious." },
        { q: "What should I do in a dental emergency?", a: <>If you experience severe pain, swelling, or a dental injury, please reach out to us at <a href="https://wa.me/60163222135" target="_blank" rel="noopener noreferrer" className="phone-link">+60163222135</a>. We prioritize emergency cases and will do our best to provide same-day care.</> },
        { q: "Will treatment hurt?", a: "Most treatment is done under local anaesthetic, so the area is numb while we work. Some soreness afterwards is common and usually settles within a few days. Tell us if you are nervous or if anything feels uncomfortable, and we will slow down or stop. Each treatment page explains what to expect for that treatment." },
        { q: "Are dental X-rays (radiographs) safe?", a: "Your safety is our top priority. We use advanced digital 2D and 3D imaging technology, which offers high-definition clarity with minimal radiation exposure. These radiographs are vital for safe and accurate treatment. Rest assured, we strictly adhere to the highest safety standards to protect our patients." }
    ] },
    { category: "Children's Dental Care", questions: [
        { q: "At what age should my child first see a dentist?", a: "We recommend bringing your child for their first dental visit by their first birthday, or within six months of their first tooth appearing. That is where both the Malaysian Dental Association and the American Academy of Pediatric Dentistry put it. Early visits help children feel comfortable, build good lifelong habits, and let us catch changes while they are still simple to manage." },
        { q: "Can I bring my children, and can the whole family be seen on one visit?", a: "Absolutely! We are a family-oriented clinic and we love seeing children. Our team is trained to provide a gentle, step-by-step introduction to dentistry to ensure a positive and anxiety-free experience for your little ones. Children's appointments can usually be arranged alongside adult appointments, so one trip covers more than one family member. Tell us when you book and we will try to arrange back-to-back slots." },
        { q: "What kind of dental services do you offer for children?", a: "We provide comprehensive paediatric dental care including routine check-ups, fluoride treatments, and pit & fissure sealants to prevent decay. We also specialize in early interceptive orthodontics and myofunctional therapy to support healthy jaw growth and airway development." }
    ] }
];

const FAQ = () => {
    const seo = CORE_PAGES.find(p => p.path === 'faq');
    useEffect(() => {
        const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqData.flatMap(category => category.questions.map(q => ({ "@type": "Question", "name": q.q, "acceptedAnswer": { "@type": "Answer", "text": typeof q.a === 'string' ? q.a : 'Contact us for more information.' } }))) };
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.innerHTML = JSON.stringify(faqSchema);
        document.head.appendChild(script);
        return () => document.head.removeChild(script);
    }, []);

    return (
        <div className="page-container faq-page">
            <Helmet><title>{fillStats(seo.title, reviewStats)}</title><meta name="description" content={fillStats(seo.description, reviewStats)} /><link rel="canonical" href="https://ismile.com.my/faq" />{hreflangLinks('faq')}</Helmet>
            <main className="container section-padding faq-container">
                <header className="faq-heading">
                    <LangSwitch page="faq" lang="en" />
                    <Reveal><p className="eyebrow">Patient guide</p><h1 className="statement">Common <em>Questions</em></h1></Reveal>
                    <Reveal delay={0.1}><p className="faq-lead">We're here to help you feel confident and informed about every part of your dental journey with us.</p></Reveal>
                </header>
                <div className="faq-content">
                    {faqData.map((section, sIdx) => (
                        <section key={section.category} className="faq-section">
                            <FadeIn delay={sIdx * 0.1}><p className="eyebrow">{section.category}</p><FaqAccordion items={section.questions} idPrefix={'faq-' + sIdx} analyticsLabel="faq-page" /></FadeIn>
                        </section>
                    ))}
                </div>
                <section className="still-questions">
                    <FadeIn><p className="eyebrow">Contact</p><h2 className="statement">Still have <em>questions?</em></h2><p>Can't find what you're looking for? Reach out to our friendly team.</p><Button onClick={() => {
                        const ctaLocation = 'faq_page_cta';
                        const eventData = {
                            event: 'whatsapp_click',
                            whatsapp_page: window.location.pathname,
                            whatsapp_cta_text: 'Get In Touch With Us',
                            whatsapp_type: 'faq_page_cta'
                        };
                        window.dataLayer = window.dataLayer || [];
                        window.dataLayer.push(enrichEvent(eventData, ctaLocation));
                        window.open('https://wa.me/60163222135', '_blank');
                    }}>Get In Touch With Us</Button></FadeIn>
                </section>
            </main>
            <Style>{FAQ_CSS}</Style>
        </div>
    );
};

export default FAQ;
