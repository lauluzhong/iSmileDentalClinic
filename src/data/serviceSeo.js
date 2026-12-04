/**
 * Single source of truth for service-page SEO copy.
 *
 * Both the React specialty pages and the build-time prerenderer
 * (vite-plugin-blog-ssg.js) read from here, so the crawlable static HTML and
 * the rendered page can never drift apart.
 *
 * ${RATING} and ${COUNT} are substituted at build time from
 * src/data/review-stats.json (kept current by the review_stats_sync cron) —
 * never hardcode review figures here.
 */

export const SERVICE_CATEGORIES = [
  {
    path: 'services/protect',
    title: "Root Canal & Wisdom Tooth Surgery, PJ | iSmile",
    description: "Protect & repair your teeth at iSmile Damansara Jaya, Petaling Jaya, check-ups, root canal treatment & wisdom tooth surgery. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/protect",
  },
  {
    path: 'services/straighten',
    title: "Braces & Clear Aligners in Petaling Jaya | iSmile",
    description: "Straighten your teeth at our Damansara Jaya clinic, braces & clear aligners for adults and teens. Rated ${RATING}★ on Google. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/straighten",
  },
  {
    path: 'services/replace',
    title: "Dental Implants & Dentures in Petaling Jaya | iSmile",
    description: "Replace missing teeth at iSmile Damansara Jaya, implants, bridges & dentures from a family practice serving PJ since 2006. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/replace",
  },
  {
    path: 'services/enhance',
    title: "Teeth Whitening & Veneers in Petaling Jaya | iSmile",
    description: "Cosmetic dentistry at our Damansara Jaya clinic, teeth whitening, veneers & smile makeovers. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/enhance",
  },
  {
    path: 'services/children',
    title: "Children's Dentistry in Petaling Jaya | iSmile",
    description: "Children's dental care in Damansara Jaya, PJ, first visits, check-ups & preventive care from a family practice since 2006. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/children",
  },
];

export const SERVICE_SPECIALTIES = [
  {
    component: 'WisdomToothSurgery',
    path: 'services/protect/wisdom-tooth',
    title: "Wisdom Tooth Removal in Petaling Jaya | iSmile",
    description: "Wisdom tooth surgery at iSmile Damansara Jaya, PJ, removal of impacted wisdom teeth by our clinic team. Open Mon–Sat. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/protect/wisdom-tooth",
    h1: "Wisdom Tooth Surgery in Petaling Jaya",
    lead: "Safe removal of impacted wisdom teeth in Petaling Jaya. Expert care for painful or problematic third molars. Book your consultation today.",
    faqs: [
      { q: "Why is surgery required instead of a normal extraction?", a: "Impacted wisdom teeth are trapped in the jawbone or gums, requiring surgical access. Unlike simple extractions, surgery involves careful tissue management and often sectioning the tooth for a minimally invasive removal." },
      { q: "What is the recovery timeline?", a: "Initial healing and closure of the site take 3-5 days. While most patients return to normal activities within a week, full tissue recovery typically takes about 2 weeks." },
      { q: "What is 'Dry Socket'?", a: "Dry socket is a condition where the protective blood clot dislodges before healing. At iSmile, we use advanced suturing techniques and 'A-PRF' (Platelet-Rich Fibrin) from your own blood to significantly minimize this risk." },
      { q: "Can I have multiple wisdom teeth removed at once?", a: "Yes, it is common to remove all four wisdom teeth in a single session to minimize the overall recovery period. Factors like position and complexity are considered to ensure your procedure is as smooth and comfortable as possible." },
      { q: "When can I eat normally again?", a: "You can start with soft foods after 24 hours. Most patients return to their regular diet within 7-10 days as the extraction sites heal." },
      { q: "Do all wisdom teeth need to be removed?", a: "No. A wisdom tooth that is healthy, fully through and easy to clean can often stay. Removal is discussed when a wisdom tooth causes repeated infection, decay, pain or damage to the tooth beside it.\n\nWisdom teeth are the last teeth to come through, usually in the late teens or twenties. Many jaws do not have room for them. A wisdom tooth may then come through only partly, lean against the tooth in front, or stay under the gum.\n\nA wisdom tooth that is healthy, fully through and easy to clean can often be left alone. Removal is usually discussed when a wisdom tooth keeps getting infected, decays, damages the tooth next to it, or causes repeated pain and swelling.\n\nBefore any decision, the dentist examines the area and takes X-rays to see the position of the tooth and its roots. Removal is done under local anaesthetic. Your dentist will explain what to expect during healing and how to look after the area afterwards." },
    ],
  },
  {
    component: 'RootCanalTreatment',
    path: 'services/protect/root-canal',
    title: "Root Canal Treatment in Petaling Jaya | iSmile",
    description: "Root canal treatment at iSmile Damansara Jaya, PJ to save an infected tooth. Family practice, open Mon–Sat. WhatsApp us to book an assessment.",
    canonical: "https://ismile.com.my/services/protect/root-canal",
    h1: "Root Canal Treatment in Petaling Jaya",
    lead: "Root canal treatment in Petaling Jaya. Save infected teeth and relieve pain. Book your consultation today.",
    faqs: [
      { q: "Is root canal treatment painful?", a: "This is a common myth. With modern anesthesia and techniques, a root canal is typically no more uncomfortable than a routine filling. In fact, the procedure is designed to eliminate the pain caused by infection." },
      { q: "Why do I need a crown afterwards?", a: "After a root canal, the tooth loses its blood supply and can become brittle over time. A crown (cap) is placed to reinforce the tooth structure, preventing fractures and restoring full function." },
      { q: "How many visits does it take?", a: "Most treatments are completed in 1 to 2 visits, depending on the complexity of the canal system and the severity of the infection. We prioritize thorough cleaning to ensure long-term success." },
      { q: "What happens if I don't get a root canal?", a: "An untreated infection will continue to spread, potentially leading to a painful abscess, bone loss around the root, and eventually the need for extraction." },
      { q: "Will the tooth look different afterwards?", a: "Typically, the tooth is restored with a crown that matches your natural teeth perfectly, so it will look and feel natural." },
    ],
  },
  {
    component: 'ClearAligners',
    path: 'services/straighten/clear-aligners',
    title: "Clear Aligners in Petaling Jaya | iSmile Dental Clinic",
    description: "Invisalign & clear aligners at our Damansara Jaya clinic, discreet teeth straightening for adults & teens. Rated ${RATING}★ on Google. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/straighten/clear-aligners",
    h1: "Clear Aligners in Petaling Jaya",
    lead: "A modern orthodontic solution using a series of custom-made, transparent plastic trays to gradually shift teeth into alignment. Think of it as a sequence of almost-invisible molds, each tray slightly different from the last, with you moving to the next tray every 1 to 2 weeks. There are no brackets, no wires, and no food restrictions. We offer Invisalign, Angel Aligner, Dr Clear Aligners and Smartee systems.",
    faqs: [
      { q: "How many hours a day must I wear them?", a: "For clinical success, 20 to 22 hours per day is typically required. They should only be removed for eating, drinking (except water), and oral hygiene." },
      { q: "Does it affect speech?", a: "A minor lisp may occur for the first day or two as the tongue adapts to the aligner thickness. This usually resolves quickly on its own." },
      { q: "Can I eat with them?", a: "No, aligners must be removed during meals to prevent staining, damage, and to ensure proper oral hygiene." },
      { q: "Are aligners suitable for all cases?", a: "While aligners can treat many orthodontic issues, some complex cases may still require traditional braces. Our dentists will assess your situation using 3D scanning and advise on the most appropriate option." },
      { q: "How do I clean my aligners?", a: "Rinse them with lukewarm water and brush them gently with a soft toothbrush. Avoid hot water as it can warp the plastic." },
    ],
  },
  {
    component: 'DentalImplants',
    path: 'services/replace/dental-implants',
    title: "Dental Implants in Damansara Jaya, PJ | iSmile",
    description: "Dental implants in Damansara Jaya, Petaling Jaya for replacing missing teeth. Learn what the consultation involves and WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/replace/dental-implants",
    h1: "Dental Implants in Petaling Jaya",
    lead: "A dental implant is a titanium screw placed surgically into your jawbone, where it functions as an artificial tooth root. After a healing period called osseointegration, a crown is attached to give you a replacement tooth that looks, feels, and functions like a natural one.",
    faqs: [
      { q: "How long does the process take?", a: "The healing phase normally takes several months before the final crown is placed. Your dentist will give you a more specific estimate based on your individual case and bone quality.\n\nImplant treatment is a sequence of appointments spread over a period of months rather than a single procedure. The exact plan varies from person to person, and your dentist will set out the stages that apply to you before anything begins.\n\nThe usual shape of it is as follows.\n\nFirst, an assessment and planning stage. This includes an examination, discussion of your medical history, and imaging. We use cone beam CT scanning, which produces a three dimensional picture of the jaw so the bone height, bone width and the position of nearby anatomical structures such as nerves and sinuses can be measured rather than estimated.\n\nSecond, any preparatory work. If a tooth still needs to be removed, if gum health needs attention first, or if the site may benefit from bone grafting, that comes before or alongside placement.\n\nThird, placement of the implant into the bone, usually under local anaesthetic.\n\nFourth, a healing period during which the bone integrates with the implant surface. The length of this depends on the site, the bone and the individual, and your dentist will advise what to expect in your case. A temporary tooth can often be provided during this time where appearance matters.\n\nFifth, the restoration. Once healing is judged complete, an abutment and a crown are fitted, and the bite is adjusted so the new tooth shares the load properly with the rest of the mouth." },
      { q: "Is the procedure painful?", a: "The jawbone has very few pain receptors. Most patients find the procedure less uncomfortable than a standard tooth extraction." },
      { q: "What is the success rate?", a: "Dental implants, when placed by experienced clinicians in suitable patients with good oral hygiene, tend to have high success rates over time. Your dentist will discuss factors that affect outcomes for your specific situation." },
      { q: "Am I too old for dental implants?", a: "Age itself is rarely a limiting factor. As long as you have reasonable oral health and sufficient bone density (or are suitable for bone grafting), implants may be a viable option. Your dentist will assess your individual situation." },
      { q: "How do I care for my dental implant?", a: "Treat it much like a natural tooth. Brush and floss regularly. Regular dental check-ups are important to monitor the health of the surrounding gum and bone over time.\n\nAn implant does not decay, but the gum and bone around it can become inflamed if plaque is allowed to build up, in much the same way that gum disease affects natural teeth. Day to day care is therefore not very different from looking after the rest of the mouth: brushing, cleaning between the teeth, and regular professional review.\n\nBridges need careful cleaning underneath the section that spans the gap. Dentures need to be cleaned out of the mouth and checked periodically for fit, because the ridge underneath continues to change slowly over the years.\n\nWhichever route you take, the review appointments are part of the treatment rather than an optional extra, since problems around implants and restorations are usually easier to manage when picked up early." },
      { q: "What if I have been told I do not have enough bone?", a: "This is a common finding, particularly where a tooth has been missing for several years. Bone grafting can sometimes make a site suitable for an implant, either before placement or at the same time. A three dimensional scan is the usual way to establish how much bone is present and what the options are.\n\nBone volume is the most common reason an implant plan turns out to be longer than a patient expected. When a tooth has been missing for years, the ridge of bone in that area may have narrowed or reduced in height, and there may not be enough for an implant to sit in the ideal position.\n\nGrafting is the process of adding material to that site so it can support an implant. It can sometimes be carried out at the same time as placement, and sometimes it needs to be done first with its own healing period. Which applies depends on how much bone is missing and where.\n\nThis is one of the clearest reasons a three dimensional scan matters at the planning stage. A standard dental X-ray shows the site in two dimensions and cannot reliably show the width of the bone. Knowing at the outset whether grafting is likely changes the plan and the number of appointments, and it is far better discussed at the beginning than discovered later." },
    ],
  },
  {
    component: 'TeethWhitening',
    path: 'services/enhance/teeth-whitening',
    title: "Teeth Whitening in Petaling Jaya | iSmile Dental Clinic",
    description: "Professional teeth whitening at iSmile Damansara Jaya, in-clinic treatments & take-home trays. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/enhance/teeth-whitening",
    h1: "Teeth Whitening in Petaling Jaya",
    lead: "Professional teeth whitening in Petaling Jaya. Brighten your smile with our custom treatment. Book your consultation today.",
    faqs: [
      { q: "Is take-home or in-clinic whitening better?", a: "They suit different situations. Take home whitening with custom trays works gradually and allows the strength and wear time to be adjusted if sensitivity appears, which many patients find gives a more comfortable and stable result. In clinic whitening is carried out at the practice and is often chosen when there is a deadline. Both are available here and the choice is discussed at the consultation.\n\nTake-home whitening allows for a gradual, deeper oxidation process. By using custom-fitted trays over 10-14 days, the oxygen molecules penetrate deeper into the tooth structure, leading to more stable protocols and significantly less rebound (yellowing coming back) compared to single-session chair-side whitening.\n\nProfessional whitening uses a peroxide based gel to lighten the natural tooth. We provide take home whitening with custom trays, and in clinic whitening using the Zoom system where a faster result is wanted.\n\nFor take home whitening the trays are made to fit your own teeth and trimmed to the gum line so the gel stays where it is meant to be. You wear them for a prescribed period each day over a course of treatment, and the change happens gradually. Many dentists favour this because the gradual process tends to give a more stable result and lets the concentration be adjusted if teeth become sensitive.\n\nNot every kind of discolouration responds in the same way. Surface staining from coffee, tea and smoking tends to respond well. Discolouration that comes from within the tooth, for example after an injury or from certain medications taken while the teeth were developing, responds less predictably, and other approaches may be discussed. Fillings, crowns and veneers do not lighten at all, so a front tooth restoration may need replacing afterwards if it no longer matches.\n\nSensitivity during a course of whitening is common and usually temporary. It can often be managed by changing the wear time or using a desensitising product, and your dentist will advise." },
      { q: "How long do I need to wear the trays each day?", a: "Depending on the concentration prescribed by our doctors, you'll wear the trays for either 30-60 minutes during the day or overnight while you sleep. Most patients achieve their target shade within 2 weeks." },
      { q: "Is the whitening gel safe for my gums?", a: "Yes, because our trays are custom-made from 3D scans of your mouth, they are trimmed precisely to your gum line. This prevents the whitening gel from leaking onto the soft tissues, minimizing irritation and ensuring the gel stays exactly where it's needed." },
      { q: "What happens if my teeth feel sensitive?", a: "Our prescribed gels contain built-in desensitizers and high water content to prevent dehydration. However, if sensitivity occurs, you can simply skip a night or use a desensitizing gel in your trays. The process is entirely under your control." },
      { q: "Will it damage my enamel?", a: "Professional whitening gels are formulated to be pH-neutral and contain minerals that protect the enamel. When used as prescribed, it does not thin or damage the tooth structure." },
      { q: "How white can my teeth realistically get?", a: "That varies from person to person. The natural shade of the tooth, the type of discolouration and how it responds to the gel all affect the outcome. Surface staining from food, drink and smoking tends to respond well, while discolouration from within the tooth is less predictable. Your dentist will look at your teeth and give you a realistic expectation before starting." },
      { q: "Will whitening lighten my crowns and fillings?", a: "No. Whitening only affects natural tooth structure. Existing crowns, veneers and fillings keep their original colour, so a visible restoration may no longer match after whitening and may need replacing to match the new shade. This is one reason whitening is usually done before new cosmetic work rather than after." },
    ],
  },
  {
    component: 'CosmeticDentistry',
    path: 'services/enhance/cosmetic-dentistry',
    title: "Cosmetic Dentist in Petaling Jaya | iSmile Dental Clinic",
    description: "Veneers, smile design & full mouth rehabilitation at iSmile Damansara Jaya, a family clinic serving Petaling Jaya since 2006. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/enhance/cosmetic-dentistry",
    h1: "Cosmetic Dentistry in Petaling Jaya",
    lead: "Design your dream smile with aesthetic dental treatments tailored to your unique facial features. From veneers to full mouth rehabilitation, we combine art and science for results that look natural and function beautifully.",
    faqs: [
      { q: "Can I see how my new smile will look before committing?", a: "Yes. We offer a 'Trial Smile' mock-up process where you can preview and feel your new smile before any treatment begins. This ensures complete confidence in the final result." },
      { q: "Is cosmetic dentistry only about looks?", a: "Not at iSmile. Our cosmetic treatments are designed with function in mind. We analyze bite forces, jaw alignment, and facial harmony to ensure your new smile is as healthy as it is beautiful." },
      { q: "I only have one discoloured front tooth. What are my options?", a: "A single dark tooth is a different problem from generally yellow teeth and often has a specific cause, such as an old restoration or a previous injury to that tooth. The options may include internal whitening for a root treated tooth, replacing an existing restoration, or a veneer or crown. An assessment, usually with an X-ray, is the way to establish which applies." },
    ],
  },
  {
    component: 'MyofunctionalOrthodontics',
    path: 'services/children/myofunctional',
    title: "Myofunctional Orthodontics for Kids, PJ | iSmile",
    description: "Early orthodontic treatment for children in Damansara Jaya, Petaling Jaya, guiding jaw development & teeth alignment at a family clinic. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/children/myofunctional",
    h1: "Myofunctional Orthodontics in Petaling Jaya",
    lead: "Myofunctional orthodontics addresses the root causes of jaw underdevelopment and crowding by correcting muscle patterns, breathing habits, and oral posture. At iSmile, we use removable functional braces worn mostly at night that gently guide jaw development and habit correction.",
    faqs: [
      { q: "What is myofunctional orthodontics, and what does treatment involve?", a: "Myofunctional orthodontics uses removable functional braces, typically worn at night, to address the root causes of jaw and teeth development issues. Instead of just moving teeth after they have already gone off course, this approach works on the muscle patterns, breathing habits, and oral posture that influence how the jaw develops. At iSmile Dental Clinic, each case starts with a thorough assessment covering medical history, developmental milestones, and an oral myofunctional evaluation.\n\nThe treatment follows a structured process: a thorough assessment of medical and developmental history, an oral myofunctional assessment, airway and sleep screening, customized appliance selection, monthly muscle exercise programs, and ongoing progress tracking with growth monitoring. The whole approach is designed to guide natural jaw development gradually, rather than force teeth into position." },
      { q: "What can it help with in children? Is it habits, or just teeth?", a: "The main focus areas include lip seal correction, training the tongue to rest on the roof of the mouth, establishing nasal breathing, and correcting swallowing patterns. The treatment also screens for mouth breathing and sleep-related breathing concerns that can affect facial growth and dental development. These patterns are evaluated during the initial assessment before any appliance is recommended.\n\nA key feature of this approach is that it looks at underlying habits such as mouth breathing, tongue thrust, and swallow patterns rather than focusing only on tooth position. Myofunctional therapy is often used alongside orthodontic care to support stability and long-term results." },
      { q: "What types of appliances are used in myofunctional orthodontics?", a: "Several appliances may be used depending on the assessment findings, including expanders, mandibular advancers, maxillary protractors, munchees, and myofunctional appliances like the LM Activator. Braces or clear aligners may also be recommended later if needed. The dentist selects the appliance based on the child's growth stage and specific developmental needs identified during assessment." },
      { q: "At what age can children start?", a: "Treatment typically works best while the jaw is still actively growing, which for many children means roughly between the ages of 5 and 12. The dentist will evaluate growth phase and developmental readiness during the initial consultation. Starting early may help the jaw develop in a way that creates more space for teeth and could reduce the need for extensive treatment later on." },
      { q: "What happens in the first few weeks, and what do parents notice first?", a: "Most children adapt to wearing a removable appliance at night within the first couple of weeks. It is common for parents to notice their child settling into the routine quickly, much like getting used to wearing a retainer. The appliance becomes part of the bedtime routine, and most children take to it naturally. Families often describe the first stage as a period of awareness and adjustment before the routine starts to feel more familiar.\n\nThe earliest changes are often visible in everyday moments. A child may become more aware of keeping their lips closed at rest, where their tongue sits, or how they swallow. Parents sometimes notice these small habit changes first, because they see their child in relaxed, natural settings every day. If mouth breathing, snoring, or nasal blockage continues, the child may also need airway or medical evaluation alongside dental care." },
      { q: "How long before we see progress?", a: "As oral muscles and daily habits improve, changes may become more noticeable. Some children show better oral posture, more comfortable lip closure, or dental development that is easier to monitor as they grow. Speech clarity may improve in some cases, depending on the underlying cause. The pace varies from child to child. Some show early improvements in awareness and posture, while lasting habit changes usually take several months or longer. Follow-up appointments help track what is happening and adjust the approach as needed." },
      { q: "How important is it to wear the appliance every day?", a: "Progress depends heavily on consistency. Children who wear their appliance as instructed and practise the recommended exercises regularly are more likely to build lasting habits. Parents play a key role here by helping their child keep the routine going. Most families find that the routine becomes automatic after a few weeks. Every child's journey is different. Some adapt quickly, others take more time. The most important factor is consistency: showing up, wearing the appliance, and doing the exercises as recommended." },
      { q: "Is it used on its own or before braces, and does it replace regular dental care?", a: "Both are possible. For some children, myofunctional orthodontics may be recommended as an early standalone approach. The appliance and exercises are used to support healthier oral posture, muscle function, and dental development. This is most suitable when concerns are identified early and the child has good growth potential. In other cases, it is the first phase of a longer orthodontic journey. The aim is to improve the conditions for teeth and jaws to develop, so that if braces or aligners are needed later, the plan can be built on a stronger functional foundation.\n\nNo. Myofunctional orthodontics works alongside regular children's dentistry. Routine check-ups, cleanings, and preventive care continue as normal. The myofunctional approach fits into the broader picture of your child's dental health without disrupting other care." },
    ],
  },
  {
    component: 'PediatricDentistry',
    path: 'services/children/pediatric-dentistry',
    title: "Kids' Dentist in Petaling Jaya | iSmile Dental Clinic",
    description: "Gentle children's dentistry in Damansara Jaya, first visits, fissure sealants & fluoride treatment. Family practice since 2006. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/children/pediatric-dentistry",
    h1: "Pediatric Dentistry in Petaling Jaya",
    lead: "Gentle, trauma-free dental care for children from their very first tooth onwards. We focus on prevention, education, and creating positive dental experiences that last a lifetime. Every pediatric check-up at iSmile also includes a basic myofunctional screening to assess breathing patterns and oral posture.",
    faqs: [
      { q: "When should my child have their first dental visit?", a: "We typically recommend around age 1, or within 6 months of the first tooth appearing, in line with the Malaysian Dental Association and the American Academy of Pediatric Dentistry. Early visits help your child become comfortable with the dental environment and allow us to monitor growth and development from the start." },
      { q: "Are baby teeth really that important?", a: "Yes. Baby teeth hold space for adult teeth, guide proper chewing and speech development, and affect your child's confidence. Untreated decay in baby teeth can also lead to infection and may affect developing adult teeth underneath.\n\nA common question is why a tooth that is going to fall out anyway should be filled.\n\nBaby teeth hold space for the adult teeth coming behind them. When one is lost early, the neighbouring teeth can drift into the gap, and the adult tooth may then come through crowded or out of position. Baby teeth also matter for chewing, for speech, and for a child's willingness to smile.\n\nDecay in a baby tooth can also progress faster than in an adult tooth, and it can become painful or infected." },
      { q: "What are fluoride and fissure sealants, and are they safe for children?", a: "Fissure sealants are thin protective coatings applied to the chewing surfaces of back teeth where cavities commonly form. They fill in the grooves and pits, creating a smoother surface that is easier to clean and protected from plaque and food particles.\n\nYes. Professionally applied topical fluoride strengthens tooth enamel and makes it more resistant to cavities. We use age-appropriate concentrations that are both safe and effective for your child's developmental stage.\n\nMost of what we do for children is preventive, and it is worth knowing what each part is for.\n\nCleaning removes plaque and stain that brushing at home has missed, particularly along the gum line and between crowded teeth. Topical fluoride is applied professionally to strengthen enamel against acid attack, at a concentration chosen for the child's age. Pit and fissure sealants are thin protective coatings placed into the grooves of the back chewing teeth, which are the hardest part of the mouth to clean and a common place for decay to start.\n\nNone of these replace brushing, and none make a child cavity-proof. They shift the odds, especially for children still learning to brush thoroughly or who snack often. Diet is usually the other half of the conversation, and frequency matters more than parents expect: a sweet drink sipped across an afternoon does more harm than the same drink finished in ten minutes." },
      { q: "How can I help my child feel comfortable at the dentist?", a: "Start young, keep conversations positive, and avoid using words like pain or shot. At iSmile, we create a fun, judgment-free environment where children learn to see dental visits as a normal part of staying healthy.\n\nDental anxiety in children is common, and it is often inherited from the adult in the room.\n\nA few things genuinely help. Book a morning appointment before a child is tired. Keep the description at home short and neutral, and avoid words like pain, needle or drill even in reassurance. Do not promise that nothing will happen if something might. Let the dentist do the explaining in their own vocabulary.\n\nFor a child who has already had a difficult experience elsewhere, tell us before the appointment rather than in the chair. Knowing in advance changes how we plan the visit, and the first appointment can be spent building trust rather than doing treatment." },
    ],
  },
  // ---- New treatment pages, 4 Dec 2026 (services verified in OpenDental) ----
  {
    component: 'CheckUpCleaning',
    path: 'services/protect/check-up-cleaning',
    title: "Dental Check-up & Cleaning in Petaling Jaya | iSmile",
    description: "Dental check-ups and scaling & polishing at iSmile Damansara Jaya, PJ. A family practice since 2006. WhatsApp us to book your check-up.",
    canonical: "https://ismile.com.my/services/protect/check-up-cleaning",
    h1: "Dental Check-up and Cleaning in Petaling Jaya",
    lead: "A full check of your teeth and gums, plus a gentle clean. The easiest way to stop small problems growing.",
    faqs: [
      { q: "How often should I have a check-up and cleaning?", a: "Most people should come every six months. If you have gum problems, your dentist may suggest coming more often." },
      { q: "Does scaling hurt or damage my teeth?", a: "Most people find it comfortable. If your gums are sensitive, tell us and we will go gently and take breaks.\n\nNo. Scaling removes hardened tartar that brushing cannot remove. Teeth can feel different or slightly sensitive for a short time afterwards because the tartar that covered them is gone." },
      { q: "Will I need X-rays?", a: "Not every time. We take them when we need to see between your teeth or below the gum line." },
      { q: "Why do my gums bleed when I brush?", a: "Bleeding gums are often an early sign of gum disease, usually caused by plaque and tartar. A professional clean and better brushing habits often help." },
      { q: "What happens during scaling and polishing?", a: "Plaque is the soft film that builds up on teeth every day. Brushing and flossing remove most of it. What is left hardens into tartar, and tartar cannot be brushed off at home.\n\nScaling removes tartar from the teeth and from just under the gum line. Polishing then smooths the tooth surface and lifts surface stains from tea, coffee and food.\n\nYou may feel some scraping and a little sensitivity, mostly where the gums are sore or tartar is heavy. Gums that bleed during cleaning are usually a sign that they are inflamed, and they tend to settle once the tartar is gone and home care improves.\n\nHow often a cleaning is due depends on your gums, your home care and your general health. Your dentist will suggest a gap between visits that suits you." },
    ],
  },
  {
    component: 'Braces',
    path: 'services/straighten/braces',
    title: "Braces in Petaling Jaya | Metal & Clear Braces | iSmile",
    description: "Metal and clear braces for teens and adults at iSmile Damansara Jaya, PJ, including Damon systems. WhatsApp us to book an assessment.",
    canonical: "https://ismile.com.my/services/straighten/braces",
    h1: "Braces in Petaling Jaya",
    lead: "Fixed braces, in metal or clear, to straighten teeth for teens and adults.",
    faqs: [
      { q: "How long do braces take?", a: "Usually one to three years, depending on how much your teeth need to move. We give you an estimate at your assessment." },
      { q: "Do braces hurt?", a: "Your teeth will feel sore for a few days after the braces are fitted and after each adjustment. Soft food and ordinary pain relief help." },
      { q: "Metal or clear braces?", a: "Both work well. Clear brackets are less visible. Your dentist will explain which suits your teeth." },
      { q: "Am I too old for braces?", a: "No. Adults can have braces too, as long as the teeth and gums are healthy." },
      { q: "What happens after braces come off?", a: "You will wear a retainer to keep your teeth in their new place. Without it, teeth can slowly move back." },
    ],
  },
  {
    component: 'CrownsBridges',
    path: 'services/protect/crowns-bridges',
    title: "Dental Crowns & Bridges in Petaling Jaya | iSmile",
    description: "Tooth-coloured crowns and bridges at iSmile Damansara Jaya, PJ, to protect weak teeth and fill gaps. WhatsApp us to book an assessment.",
    canonical: "https://ismile.com.my/services/protect/crowns-bridges",
    h1: "Crowns and Bridges in Petaling Jaya",
    lead: "A crown covers and protects a weak tooth. A bridge fills a gap using the teeth on either side.",
    faqs: [
      { q: "When do I need a crown?", a: "When a tooth is cracked, badly broken, has a very large filling or has had a root canal. The crown holds it together and protects it." },
      { q: "What is a bridge?", a: "A bridge replaces a missing tooth. A new tooth is held in place by crowns on the teeth either side of the gap." },
      { q: "Will it look natural?", a: "Yes. Our crowns and bridges are tooth-coloured and matched to your other teeth." },
      { q: "How long does it take?", a: "Usually two visits. A temporary crown protects the tooth in between. A single-visit crown is possible by appointment." },
      { q: "How do I look after a crown or bridge?", a: "Brush and floss as normal. With a bridge, clean under the new tooth too. We will show you how." },
    ],
  },
  {
    component: 'Fillings',
    path: 'services/protect/fillings',
    title: "Tooth Fillings in Petaling Jaya | iSmile Dental Clinic",
    description: "Tooth-coloured fillings for cavities and small chips at iSmile Damansara Jaya, PJ. Usually done in one visit. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/protect/fillings",
    h1: "Tooth Fillings in Petaling Jaya",
    lead: "Fix a cavity with a tooth-coloured filling, usually in a single visit.",
    faqs: [
      { q: "How do I know if I have a cavity?", a: "You may feel sensitivity to sweet, hot or cold, or see a dark spot. Many cavities have no signs at first, which is why check-ups matter." },
      { q: "Does a filling hurt?", a: "Most fillings are quick and comfortable. We numb the tooth if needed." },
      { q: "What are the fillings made of?", a: "We use tooth-coloured filling material that is matched to your tooth." },
      { q: "Can I eat after a filling?", a: "Yes, once the numbness wears off, so you do not bite your cheek or tongue." },
      { q: "How long do fillings last?", a: "Many years with good care. Regular check-ups help us spot wear early." },
    ],
  },
  {
    component: 'ToothacheEmergency',
    path: 'services/protect/toothache-emergency',
    title: "Toothache & Dental Emergencies in Petaling Jaya | iSmile",
    description: "Toothache, swelling or a broken tooth? Call or WhatsApp iSmile Damansara Jaya, PJ and we will find you the earliest slot we can.",
    canonical: "https://ismile.com.my/services/protect/toothache-emergency",
    h1: "Toothache and Dental Emergencies in Petaling Jaya",
    lead: "In pain or broke a tooth? Call or WhatsApp us and we will find you the earliest slot we can.",
    faqs: [
      { q: "What should I do if I have a bad toothache?", a: "Call or WhatsApp us. Until you see us, rinse with warm salt water and take ordinary pain relief as directed. Do not put aspirin on the gum." },
      { q: "My face is swollen. Is that urgent?", a: "Swelling can mean an infection, so contact us as soon as you can. If swelling spreads quickly or you have trouble breathing or swallowing, go to a hospital emergency department." },
      { q: "I knocked out a tooth. What do I do?", a: "Hold it by the top, not the root. Rinse it gently, keep it in milk, and contact us straight away. The sooner it is seen, the better." },
      { q: "A filling or crown fell out. Is that an emergency?", a: "It is usually not painful, but book in soon so the tooth is protected. Keep the crown if you have it." },
      { q: "Can I walk in without booking?", a: "Please call or WhatsApp first so we can find you the earliest slot and keep your wait short." },
    ],
  },
  {
    component: 'Veneers',
    path: 'services/enhance/veneers',
    title: "Veneers in Petaling Jaya | Composite & Porcelain | iSmile",
    description: "Composite and porcelain veneers at iSmile Damansara Jaya, PJ to fix chips, gaps and stains. Try your new smile first. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/enhance/veneers",
    h1: "Veneers in Petaling Jaya",
    lead: "Thin covers on the front of your teeth to fix chips, gaps and stains. Natural-looking, planned around your smile.",
    faqs: [
      { q: "What is the difference between composite and porcelain veneers?", a: "Composite veneers are built directly on the tooth in one visit and are easy to repair. Porcelain veneers are made in a lab and resist stains well. Your dentist will explain which suits you.\n\nA veneer is a thin layer bonded to the front of a tooth to change its shape, colour or both. We provide both composite and ceramic veneers, and they suit different situations.\n\nComposite veneers are built up directly onto the tooth by the dentist, usually in a single visit. They often need little or no removal of tooth structure, they can be repaired or adjusted in the chair, and they can be a good way to close a small gap or rebuild a chipped edge. Composite picks up stain over time and may need polishing or refreshing at intervals.\n\nCeramic veneers are made in a laboratory and bonded on at a later appointment. They hold their colour and surface finish well and are the more durable of the two, but a thin layer of enamel usually has to be prepared to make room for them, which makes the treatment less reversible.\n\nNeither is automatically better. Where several front teeth are being changed significantly and the result must hold up long term, ceramic often makes sense. Where the change is small, or where a patient wants to keep the option of changing their mind later, composite is worth considering.\n\nVeneers are not suitable for every tooth. Very little remaining enamel, active gum problems, untreated decay or heavy grinding may call for a different plan, and those factors are checked before anything is prepared." },
      { q: "How long do veneers last?", a: "With good care, porcelain veneers can last 10 to 15 years or more, and composite veneers around 5 to 7 years. Grinding and day-to-day care make a difference." },
      { q: "Do you have to file my teeth down?", a: "Composite veneers often need little or none. Porcelain veneers may need a very thin layer removed." },
      { q: "Can I see my new smile first?", a: "Yes. We can make a trial smile so you can see and feel it before any treatment begins." },
      { q: "Can veneers be whitened?", a: "No. If you want whiter teeth too, whiten first, then we match the veneers to your new shade." },
    ],
  },
  {
    component: 'Dentures',
    path: 'services/replace/dentures',
    title: "Dentures in Petaling Jaya | Full & Partial | iSmile",
    description: "Full and partial dentures, repairs and adjustments at iSmile Damansara Jaya, PJ. A family practice since 2006. WhatsApp us to book.",
    canonical: "https://ismile.com.my/services/replace/dentures",
    h1: "Dentures in Petaling Jaya",
    lead: "Removable teeth that let you eat, speak and smile with ease. For a few missing teeth or a full set.",
    faqs: [
      { q: "What is the difference between a full and a partial denture?", a: "A full denture replaces all the teeth in one jaw. A partial denture fills gaps between your own remaining teeth." },
      { q: "How long does it take to get used to a denture?", a: "Usually a few weeks. Speaking and eating feel easier with practice, and we adjust the fit as needed." },
      { q: "My old denture is loose. Can you fix it?", a: "Often, yes. We can adjust, repair or add a tooth to an existing denture, or make a new one if needed." },
      { q: "Should I take my denture out at night?", a: "Usually yes, to give your gums a rest. Clean it and keep it in water." },
      { q: "Can implants hold a denture in place?", a: "Yes. Implants can help a denture stay put. Ask about this at your assessment." },
    ],
  },
];

/** All prerenderable service routes. */
export const ALL_SERVICE_PAGES = [...SERVICE_CATEGORIES, ...SERVICE_SPECIALTIES];

/** Look up a specialty's content by its component name. */
export function specialtyFor(component) {
  return SERVICE_SPECIALTIES.find((s) => s.component === component);
}

/**
 * Substitute the ${RATING} / ${COUNT} tokens from review-stats.json.
 * Stats are passed in rather than imported so this module stays dependency-free
 * and usable from both the React bundle and the Node build plugin.
 */
export function fillStats(str, stats) {
  if (!str) return str;
  return str
    .replace(/\$\{RATING\}/g, String(stats.rating))
    .replace(/\$\{COUNT\}/g, String(stats.count));
}
