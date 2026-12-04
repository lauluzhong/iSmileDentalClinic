/**
 * SEO copy + crawlable content for the core (non-service, non-blog) pages.
 *
 * These routes previously served the bare SPA shell, so a crawler that doesn't
 * execute JS saw nothing. The build prerenders them from this file.
 *
 * ${RATING} / ${COUNT} are filled at build time from review-stats.json — never
 * hardcode review figures. Use fillStats() from ./serviceSeo.js.
 */

export const CORE_PAGES = [
  {
    path: 'contact',
    title: "Contact iSmile Dental Clinic — Damansara Jaya, PJ",
    description: "iSmile Dental Clinic, 75 & 75A Jalan SS 22/23, Damansara Jaya PJ. Open Mon–Fri 9:30am–5:30pm, Sat till 3:30pm. Rated ${RATING}★ by ${COUNT} patients — WhatsApp to book.",
    h1: "Get in Touch",
    intro: "iSmile Dental Clinic is a family dental practice in Damansara Jaya, Petaling Jaya, caring for Selangor families since 2006. Appointments are by booking — call or WhatsApp us.",
    facts: [
      "Address: 75 & 75A, Jalan SS 22/23, Damansara Jaya, 47400 Petaling Jaya, Selangor, Malaysia",
      "Phone / WhatsApp: +60163222135",
      "Hours: Monday–Friday 9:30 AM – 5:30 PM; Saturday 9:30 AM – 3:30 PM; Sunday closed",
      "Ground floor with full wheelchair access. Street parking available around the clinic.",
    ],
  },
  {
    path: 'faq',
    title: "Dentist FAQs — Petaling Jaya | iSmile Dental Clinic",
    description: "Common questions about visiting iSmile Dental Clinic in Damansara Jaya, PJ — appointments, payment, X-ray safety, children’s first visits and dental emergencies.",
    h1: "Common Questions",
    intro: "Answers to the questions patients ask us most often about visiting iSmile Dental Clinic in Damansara Jaya, Petaling Jaya.",
    faqSections: [
      {
        category: "Visiting & Payments",
        questions: [
          { q: "Where can I park?", a: "Street parking is available around the clinic. For your convenience, there is also covered parking at Atria Shopping Gallery just a short 1 minute walk from our clinic." },
          { q: "Where is the clinic, and how do I book a visit?", a: "We are in Damansara Jaya, Petaling Jaya, and see patients from across PJ and nearby areas. We operate strictly by appointment to ensure every patient receives dedicated care. Please call or WhatsApp us at +60163222135 to schedule your visit." },
          { q: "Do you accept credit cards?", a: "Yes, we accept all major credit cards, including Visa and Mastercard. We also support various E-wallets and DuitNow QR transfers for a contactless payment experience." },
          { q: "How can I obtain information regarding the pricing of treatments?", a: "Treatment costs vary based on individual needs. During your consultation, we will provide a personalized treatment plan and a clear breakdown of costs before you proceed." },
          { q: "Can I claim dental treatment on insurance?", a: "We provide receipts and documentation to support claims. Patients pay for treatment first and then submit the claim to their own insurer or company, and what is covered depends on the individual policy." },
          { q: "Is the clinic wheelchair accessible?", a: "Yes, we are located on the ground floor with full wheelchair access. We also have allocated parking right in front of the clinic for those who may need easier access, such as wheelchair users or our elderly patients." },
        ],
      },
      {
        category: "General Dental Care",
        questions: [
          { q: "How often should I visit the dentist?", a: "We recommend a routine check-up and professional cleaning every 6 months. Regular visits help maintain optimal oral health and allow us to detect potential issues before they become serious." },
          { q: "What should I do in a dental emergency?", a: "If you experience severe pain, swelling, or a dental injury, please reach out to us at +60163222135. We prioritize emergency cases and will do our best to provide same-day care." },
          { q: "Will treatment hurt?", a: "Most treatment is done under local anaesthetic, so the area is numb while we work. Some soreness afterwards is common and usually settles within a few days. Tell us if you are nervous or if anything feels uncomfortable, and we will slow down or stop. Each treatment page explains what to expect for that treatment." },
          { q: "Are dental X-rays (radiographs) safe?", a: "Your safety is our top priority. We use advanced digital 2D and 3D imaging technology, which offers high-definition clarity with minimal radiation exposure. These radiographs are vital for safe and accurate treatment. Rest assured, we strictly adhere to the highest safety standards to protect our patients." },
        ],
      },
      {
        category: "Children's Dental Care",
        questions: [
          { q: "At what age should my child first see a dentist?", a: "We recommend bringing your child for their first dental visit by their first birthday, or within six months of their first tooth appearing. That is where both the Malaysian Dental Association and the American Academy of Pediatric Dentistry put it. Early visits help children feel comfortable, build good lifelong habits, and let us catch changes while they are still simple to manage." },
          { q: "Can I bring my children, and can the whole family be seen on one visit?", a: "Absolutely! We are a family-oriented clinic and we love seeing children. Our team is trained to provide a gentle, step-by-step introduction to dentistry to ensure a positive and anxiety-free experience for your little ones. Children's appointments can usually be arranged alongside adult appointments, so one trip covers more than one family member. Tell us when you book and we will try to arrange back-to-back slots." },
          { q: "What kind of dental services do you offer for children?", a: "We provide comprehensive paediatric dental care including routine check-ups, fluoride treatments, and pit & fissure sealants to prevent decay. We also specialize in early interceptive orthodontics and myofunctional therapy to support healthy jaw growth and airway development." },
        ],
      },
    ],
  },
  {
    path: 'reviews',
    title: "iSmile Reviews — ${RATING}★ Dentist in Petaling Jaya",
    description: "Rated ${RATING}★ from ${COUNT} Google reviews. See what patients say about iSmile Dental Clinic in Damansara Jaya, Petaling Jaya — then WhatsApp us to book.",
    h1: "Stories from our community",
    intro: "iSmile Dental Clinic is rated ${RATING}★ from ${COUNT} Google reviews by patients in Damansara Jaya and across Petaling Jaya.",
  },
  {
    path: 'about',
    title: "Meet Our Dental Team in Damansara Jaya, PJ",
    description: "Learn about our dental team's approach and the care available for families in Petaling Jaya. Book a visit or WhatsApp us.",
    h1: "Where Competency and Compassion Meet",
    intro: "iSmile Dental Clinic is a family dental practice in Damansara Jaya, Petaling Jaya, founded in 2006 by principal dentist Dr Ong. We care for families across Selangor — from children’s first visits through to implants and orthodontics.",
  },
  {
    // In sitemap.xml since forever, but never prerendered — the services hub
    // was still serving the bare SPA shell after the 2026-07-28 sprint
    // prerendered its children. Found by the 2026-07-29 link audit.
    path: 'services',
    title: "Dental Services in Petaling Jaya | iSmile Dental Clinic",
    description: "Family dental care in Damansara Jaya, PJ — preventive and root canal treatment, braces and clear aligners, implants, cosmetic dentistry and children's dentistry.",
    h1: "Our Dental Services",
    intro: "iSmile Dental Clinic in Damansara Jaya, Petaling Jaya provides family dental care across five areas. Every treatment starts with a consultation so we can recommend what genuinely suits you.",
    facts: [
      "Protect Your Teeth — check-ups, cleaning, fillings, root canal treatment and wisdom tooth surgery",
      "Straighten Your Teeth — traditional braces, clear aligners and myofunctional orthodontics",
      "Replace Missing Teeth — dental implants, bridges and dentures",
      "Enhance Your Smile — teeth whitening, veneers and cosmetic dentistry",
      "Children's Dentistry — first visits, preventive care and early growth assessment",
    ],
  },
  {
    path: 'blog',
    title: "Dental Health Advice for PJ Families | iSmile Dental",
    description: "Practical dental advice for Petaling Jaya families — children’s dentistry, orthodontics, oral surgery and preventive care from the iSmile team.",
    h1: "Learning Centre",
    intro: "Practical dental advice for Petaling Jaya families from the team at iSmile Dental Clinic, Damansara Jaya.",
    listsBlogIndex: true,
  },
  {
    path: 'privacy',
    title: "Privacy Policy | iSmile Dental Clinic",
    description: "How iSmile Dental Clinic in Damansara Jaya, Petaling Jaya collects, uses and protects your personal data under the Personal Data Protection Act 2010.",
    h1: "Privacy policy",
    intro: "iSmile Dental Clinic, 75 & 75A, Jalan SS 22/23, Damansara Jaya, 47400 Petaling Jaya, Selangor, explains here what personal data we collect, why, who handles it and your rights under the Personal Data Protection Act 2010 (PDPA).",
    facts: [
      "We collect details from our website booking form, patient registration and airway forms, job applications, WhatsApp chats, messages and comments on Instagram, Facebook, LinkedIn and X, and website analytics (Google Analytics and Google Tag Manager)",
      "We use it to reply to you, arrange appointments, provide care and follow up about your enquiry. Marketing messages are sent only with your consent, and you can opt out at any time",
      "Information received through Facebook or Instagram is used only to respond to you and is never sold",
      "It is handled by clinic staff and service providers: Google, Meta, Vercel, a social media management tool and our own server",
      "You can ask to access, correct or delete your data, or withdraw consent: WhatsApp +60 16-322 2135 or email ismile.general@gmail.com",
    ],
  },
  {
    path: 'data-deletion',
    title: "Data Deletion | iSmile Dental Clinic",
    description: "How to ask iSmile Dental Clinic to delete your personal data, including data from Facebook and Instagram messages. Requests completed within 30 days.",
    h1: "Delete your data",
    intro: "You can ask iSmile Dental Clinic to delete the personal data we hold about you at any time, including information from Facebook and Instagram messages and comments.",
    facts: [
      "WhatsApp +60 16-322 2135 or email ismile.general@gmail.com with your name, the phone number or social media account you used, and what you would like deleted",
      "We confirm receipt within 3 working days and delete your data within 30 days",
      "If you have been a patient, dental records we are required by Malaysian law to keep are retained; everything else is deleted",
    ],
  },
  {
    path: 'careers',
    title: "Careers at iSmile Dental Clinic — Jobs in Petaling Jaya",
    description: "Work at iSmile Dental Clinic in Damansara Jaya, PJ. A family dental clinic since 2006, run by family people. Two ways to join: dentists, and team roles such as front desk, Dental Surgery Assistant and marketing. Read the role, apply with your CV.",
    h1: "Work at iSmile",
    intro: "iSmile Dental Clinic is a family dental clinic in Damansara Jaya, Petaling Jaya, caring for children, teenagers, adults and seniors since 2006. Most of us are parents ourselves, and we treat every patient the way we would want our own family treated. There are two ways to join us: dentists have their own page, and team roles are listed here, each with its full description and an application form.",
    facts: [
      "A family clinic since 2006, caring for the same Petaling Jaya families across generations",
      "A calm, respectful and professional experience for every patient, and for the team",
      "Family values, by families for families, constantly innovating with digital workflows, and a place for your long term",
      "Dental practitioners: see the Practise at iSmile page",
    ],
  },
  {
    path: 'careers/team',
    title: "Team Roles at iSmile Dental Clinic — Petaling Jaya",
    description: "Front desk, Dental Surgery Assistant, marketing and other clinic roles at iSmile Dental Clinic, Damansara Jaya, PJ. Read the full description and apply with your CV.",
    h1: "Team roles",
    intro: "Front desk, Dental Surgery Assistant, marketing and the other roles that keep a family clinic running. Every role at iSmile Dental Clinic in Damansara Jaya, Petaling Jaya has a written description. Read it, then apply with your CV. If no listed role fits, you can still send us your CV.",
    facts: [
      "Each open role has its own page with the full description and an application form",
      "No listed role fits? Send your CV anyway and we keep good applications on file for the next opening",
      "Dental practitioners: see the Practise at iSmile page",
    ],
  },
  {
    path: 'careers/dentists',
    title: "Practise at iSmile — Dental Practitioners | Petaling Jaya",
    description: "Dental practitioners: iSmile Dental Clinic in Damansara Jaya, PJ welcomes expressions of interest — an established family patient base and a safe environment to practise, where competency and compassion meet.",
    h1: "Practise at iSmile",
    intro: "iSmile Dental Clinic is a family dental practice in Damansara Jaya, Petaling Jaya, caring for the same families since 2006 (in Damansara Jaya since 2022). We believe dentistry is at its best where competency meets compassion, and we welcome expressions of interest from dental practitioners at every stage of practice.",
    facts: [
      "An established patient base built over two decades of family care",
      "A broad case mix across the family, with digital workflows and multidisciplinary care under one roof",
      "A team of family people — most of us are parents ourselves",
      "A safe environment to practise — share your details and CV through the form on this page; every enquiry is read personally and treated in confidence",
    ],
  },
];

/**
 * Homepage pre-render copy.
 *
 * Kept separate from CORE_PAGES because the homepage is NOT written as its own
 * dist/<path>/index.html — dist/index.html is also the SPA fallback shell that
 * vercel.json rewrites every unmatched route to. The build injects this content
 * into the existing dist/index.html (preserving its head verbatim) and guards it
 * with a pathname check so it only ever shows on "/". See vite-plugin-blog-ssg.js.
 *
 * Copy mirrors the hero in src/pages/Home.jsx — keep the two in sync.
 */
export const HOME_PAGE = {
  h1: "Dental care for every generation",
  eyebrow: "A family practice in Petaling Jaya · Est. 2006",
  intro: "From a child's first visit to a grandparent's new smile, iSmile has been the Petaling Jaya dentist whole families stay with for 20 years.",
  trust: "Rated ${RATING}★ on Google from ${COUNT} reviews · 20+ years of trusted care",
  hero: {
    alt: "Three generations of a family smiling together at iSmile Dental Clinic",
    base: "/images/family_hero_three_generations",
    portraitBase: "/images/family_hero_three_generations_portrait",
    width: 1024,
    height: 624,
    sizes: "(max-width: 768px) 150vw, 50vw",
  },
  sections: [
    { h2: "Comprehensive care for every stage of life", p: "A child's first check-up. Braces in the teenage years. A grandparent's new smile. One team that knows your family and grows with it." },
    { h2: "Where competency and compassion meet", p: "iSmile Dental Clinic has cared for Petaling Jaya families since 2006 and is at home in Damansara Jaya today: general dentistry, orthodontics, implants, cosmetic dentistry and children's dentistry under one roof." },
    { h2: "Visit us in Damansara Jaya", p: "75 & 75A, Jalan SS 22/23, Damansara Jaya, 47400 Petaling Jaya, Selangor. Open Monday–Friday 9:30 AM – 5:30 PM and Saturday 9:30 AM – 3:30 PM. Call or WhatsApp +60163222135 to book." },
  ],
};
