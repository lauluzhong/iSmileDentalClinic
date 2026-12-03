/**
 * Treatment page content for the ServicePageLayout template (rollout 4 Dec 2026).
 * One entry per treatment page, keyed by the component name used in serviceSeo.js.
 * Rules: plain English, no prices, no dentists named, no em dashes.
 * Every "we offer X" here was checked against OpenDental procedure counts
 * (od_service_evidence.py, 4 Dec 2026), never copying OpenDental wording.
 */

const COST = { icon: 'assessment', h: 'Cost', p: 'Decided at your assessment. We explain it before anything begins.' };

export const TREATMENT_PAGES = {
    ClearAligners: {
        heroImage: '/images/services/aligners-hero-v1',
        image: '/images/invisalign_hand.png',
        title: 'Clear Aligners', titleAccent: 'Aligners',
        lead: 'Straighten your teeth with clear trays you can take out. No brackets, no wires, and most people will not notice you are wearing them.',
        reviews: ['YP Phang'],
        fit: [
            { icon: 'crooked', h: 'Crowded or crooked teeth', p: 'Aligners move teeth gently into line, one set of trays at a time.' },
            { icon: 'tooth-gap', h: 'Gaps between teeth', p: 'Small spaces can be closed slowly, without anything fixed to your teeth.' },
            { icon: 'aligner', h: 'You want it to be discreet', p: 'The trays are clear and come out to eat, so daily life carries on as normal.' },
        ],
        steps: [
            { short: '3D scan', note: 'A quick scan of your teeth. No messy impression putty.' },
            { short: 'Your plan', note: 'We plan every tooth movement on screen before you start, and show you.' },
            { short: 'Trays made', note: 'Your set of custom trays is made from the plan.' },
            { short: 'Wear and switch', note: 'Wear them most of the day and move to the next tray every 1 to 2 weeks.' },
            { short: 'Check-ins', note: 'Regular visits to check progress, then a retainer to hold the result.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'Usually several months to a couple of years, depending on how much your teeth need to move.' },
            { icon: 'comfort', h: 'Comfort', p: 'Each new tray feels tight for a day or two. A slight lisp may come for the first few days.' },
            COST,
        ],
        compareText: 'Wondering if braces would suit you better?', compareLink: 'See braces', compareHref: '/services/straighten/braces',
        midText: 'Not sure if aligners can fix your teeth? Come in and we will look together.',
        ctaTitle: 'Consult with our dentists today', ctaText: 'Get a professional assessment based on your unique dental structure.',
    },

    CosmeticDentistry: {
        heroImage: '/images/services/cosmetic-hero-v1',
        image: '/images/veneers_hero_1765825257935.png',
        title: 'Cosmetic Dentistry', titleAccent: 'Dentistry',
        lead: 'A smile planned around your face. You see it and try it before anything is done to your teeth.',
        reviews: [{ author: 'Sue Lynn Tiong', excerpt: '…creating natural-looking veneers, they consistently deliver. Treatment approach is holistic and focused on long-term oral health' }],
        fit: [
            { icon: 'chip', h: 'Chips, gaps or stains', p: 'Small fixes that change how your whole smile looks.' },
            { icon: 'worn', h: 'Worn-down teeth', p: 'We rebuild worn teeth so they look right and work properly again.' },
            { icon: 'smile', h: 'You want a fresh smile', p: 'We look at your face, lips and gums to plan a smile that suits you.' },
        ],
        steps: [
            { short: 'Smile check', note: 'We look at your teeth, gums, lips and face together.' },
            { short: 'Trial smile', note: 'You preview and feel your new smile in your mouth before you decide.' },
            { short: 'Treatment', note: 'Veneers, crowns or bonding, keeping as much natural tooth as possible.' },
            { short: 'Final check', note: 'We check your bite and how everything looks, then plan your care.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'From a single visit for bonding to a few visits for lab-made work.' },
            { icon: 'comfort', h: 'Comfort', p: 'Most work needs little or no numbing. We keep as much tooth as we can.' },
            COST,
        ],
        compareText: 'Thinking mainly about veneers?', compareLink: 'See veneers', compareHref: '/services/enhance/veneers',
        midText: 'Curious what your smile could look like? Come in and we will show you.',
        ctaTitle: 'Design your perfect smile', ctaText: 'Get a professional assessment based on your unique dental structure.',
    },

    MyofunctionalOrthodontics: {
        heroImage: '/images/services/myofunctional-hero-v1',
        image: '/images/child_airway_hero_1765825276038.png',
        title: 'Myofunctional Orthodontics', titleAccent: 'Orthodontics',
        lead: 'Helping a child’s jaw grow well by fixing habits like mouth breathing. A soft brace, worn mostly at night.',
        reviews: [],
        fit: [
            { icon: 'breathing', h: 'Breathes through the mouth', p: 'Mouth breathing can change how the face and jaw grow. We help build nose breathing.' },
            { icon: 'crooked', h: 'Crowded teeth coming in', p: 'Guiding the jaw early can make more room for adult teeth.' },
            { icon: 'tongue', h: 'Tongue or swallow habits', p: 'We train the tongue to rest in the right place and the lips to close.' },
        ],
        steps: [
            { short: 'Full assessment', note: 'Medical history, growth, breathing and sleep, and how the mouth muscles work.' },
            { short: 'Appliance chosen', note: 'A soft removable brace picked for your child’s age and needs.' },
            { short: 'Daily exercises', note: 'Short exercises each month to train the tongue, lips and breathing.' },
            { short: 'Growth checks', note: 'Regular visits to track progress as your child grows.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'Usually works best between about ages 5 and 12, while the jaw is still growing.' },
            { icon: 'comfort', h: 'Comfort', p: 'The brace is soft and worn mostly at night and for a short time in the day.' },
            COST,
        ],
        compareText: 'Looking for check-ups and fillings for your child?', compareLink: 'See children’s dentistry', compareHref: '/services/children/pediatric-dentistry',
        midText: 'Noticed your child breathing through their mouth? Come in and we will check.',
        ctaTitle: 'Consult with our dentists today', ctaText: 'An assessment of your child’s growth, breathing and habits.',
    },

    PediatricDentistry: {
        heroImage: '/images/services/kids-hero-v1',
        image: '/images/dentist-child.png',
        title: 'Pediatric Dentistry', titleAccent: 'Dentistry',
        lead: 'Gentle care for children from their very first tooth. We keep visits calm so they grow up unafraid of the dentist.',
        reviews: ['Lydia Ng', 'Gayatri Raja Mohan'],
        fit: [
            { icon: 'first-visit', h: 'Your child’s first visit', p: 'Around age one, or within six months of the first tooth.' },
            { icon: 'shield', h: 'Stopping decay early', p: 'Sealants and fluoride protect young teeth before problems start.' },
            { icon: 'breathing', h: 'Breathing and habits', p: 'Every child’s check-up includes a simple look at breathing and mouth posture.' },
        ],
        steps: [
            { short: 'Meet and settle', note: 'We take time so your child feels safe. No rush.' },
            { short: 'Gentle check', note: 'We check teeth, gums, growth and breathing.' },
            { short: 'Protect', note: 'Cleaning, fluoride or sealants where they help.' },
            { short: 'Treat if needed', note: 'Small fillings or removing a baby tooth, done gently.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'A check-up is short. We go at your child’s pace.' },
            { icon: 'comfort', h: 'Comfort', p: 'Kind words, no scary terms, and a calm room that helps nervous children.' },
            COST,
        ],
        compareText: 'Worried about mouth breathing or jaw growth?', compareLink: 'See myofunctional orthodontics', compareHref: '/services/children/myofunctional',
        midText: 'Time for your child’s check-up? Come in and meet us.',
        ctaTitle: 'Start your child on a healthy smile', ctaText: 'Gentle check-ups and prevention from the very first tooth.',
    },

    RootCanalTreatment: {
        heroImage: '/images/services/rootcanal-hero-v1',
        image: '/images/sensitivity_hero_1765825197668.png',
        title: 'Root Canal Treatment', titleAccent: 'Treatment',
        lead: 'Save a painful, infected tooth instead of losing it. Most people say it feels no worse than a filling.',
        reviews: [{ author: 'mike ngui', excerpt: 'My fear of being in the dentist chair has been completely removed by the gentle care I received.' }, 'Rosniza Tahir'],
        fit: [
            { icon: 'ache', h: 'A tooth that aches', p: 'Lasting pain, often worse with hot or cold, or at night.' },
            { icon: 'swelling', h: 'Swelling or a gum bump', p: 'Signs an infection has reached the root.' },
            { icon: 'chip', h: 'A deep crack or cavity', p: 'When damage reaches the nerve, a root canal can still save the tooth.' },
        ],
        steps: [
            { short: 'X-ray and check', note: 'We find the cause and measure the roots.' },
            { short: 'Numb and protect', note: 'The tooth is numbed and kept dry and clean.' },
            { short: 'Clean the canals', note: 'The infected inside of the tooth is cleaned out.' },
            { short: 'Seal', note: 'The canals are filled and sealed.' },
            { short: 'Protect the tooth', note: 'Usually a crown, so the tooth stays strong.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'Usually 1 to 2 visits, then a crown to protect the tooth.' },
            { icon: 'comfort', h: 'Comfort', p: 'Done under local anaesthetic. Mild soreness for a few days is normal.' },
            COST,
        ],
        compareText: 'Need a crown after your root canal?', compareLink: 'See crowns and bridges', compareHref: '/services/protect/crowns-bridges',
        midText: 'Tooth hurting? Come in and we will find out why.',
        ctaTitle: 'Save your natural tooth today', ctaText: 'Get a professional assessment based on your unique dental structure.',
    },

    TeethWhitening: {
        heroImage: '/images/services/whitening-hero-v1',
        image: '/images/service_enhance.png',
        title: 'Teeth Whitening', titleAccent: 'Whitening',
        lead: 'Whiter teeth at home, with trays made for your mouth. Slow and gentle, so the result lasts longer.',
        reviews: [{ author: 'Max Loh', excerpt: '…having a brighter smile has definitely helped my confidence when meeting with clients.' }],
        fit: [
            { icon: 'stain', h: 'Coffee or tea stains', p: 'Everyday staining that brushing cannot shift.' },
            { icon: 'smile', h: 'Teeth that look dull', p: 'A few shades brighter, still looking natural.' },
            { icon: 'calendar', h: 'An event coming up', p: 'Most people reach their shade in about two weeks.' },
        ],
        steps: [
            { short: 'Check-up first', note: 'We make sure your teeth and gums are healthy before whitening.' },
            { short: '3D scan', note: 'A quick scan so your trays fit closely.' },
            { short: 'Trays and gel', note: 'Your own trays and the right gel strength for you.' },
            { short: 'Whiten at home', note: 'Wear the trays daily for about 10 to 14 days.' },
            { short: 'Shade check', note: 'We check the result and how to keep it.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'About two weeks at home. Quicker in-clinic whitening is also available.' },
            { icon: 'comfort', h: 'Comfort', p: 'Some people feel mild sensitivity. You can skip a night if needed.' },
            COST,
        ],
        compareText: 'Want to change the shape of your teeth too?', compareLink: 'See veneers', compareHref: '/services/enhance/veneers',
        midText: 'Want to know how white your teeth can go? Come in and we will check.',
        ctaTitle: 'Ready for a lasting transformation?', ctaText: 'Get a professional assessment based on your unique dental structure.',
    },

    WisdomToothSurgery: {
        heroImage: '/images/services/wisdom-hero-v1',
        image: '/images/service_protect.png',
        title: 'Wisdom Tooth Surgery', titleAccent: 'Surgery',
        lead: 'Careful removal of wisdom teeth that are stuck, painful or crowding your mouth.',
        reviews: [{ author: 'Sean Ho', excerpt: '…would warn me before any sort of pain arose and ensured that I was comfortable throughout.' }, 'Sandra Tai'],
        fit: [
            { icon: 'ache', h: 'Pain at the back', p: 'A sore, swollen gum behind your last tooth.' },
            { icon: 'stuck', h: 'A tooth stuck under the gum', p: 'Wisdom teeth that cannot come through properly.' },
            { icon: 'crooked', h: 'Crowding or food traps', p: 'Hard-to-clean spots that lead to decay in nearby teeth.' },
        ],
        steps: [
            { short: 'X-ray', note: 'We see exactly where the tooth and its roots sit.' },
            { short: 'Numb', note: 'The area is fully numbed so you stay comfortable.' },
            { short: 'Remove', note: 'The tooth is taken out gently, sometimes in small pieces.' },
            { short: 'Close and heal', note: 'Stitches and aftercare steps to help healing.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'Most people are back to normal within a week. Full healing takes about two weeks.' },
            { icon: 'comfort', h: 'Comfort', p: 'Done under local anaesthetic. Soft food and pain relief for the first few days.' },
            COST,
        ],
        compareText: 'Tooth pain but not sure it is a wisdom tooth?', compareLink: 'See toothache and emergencies', compareHref: '/services/protect/toothache-emergency',
        midText: 'Wisdom tooth bothering you? Come in and we will take a look.',
        ctaTitle: 'Consult with our dentists today', ctaText: 'Get a professional assessment based on your unique dental structure.',
    },

    /* ------------------------- new pages (4 Dec 2026) ------------------------- */

    CheckUpCleaning: {
        heroImage: '/images/services/checkup-hero-v1',
        image: '/images/service_protect.png',
        title: 'Check-up and Cleaning', titleAccent: 'Cleaning',
        lead: 'A full check of your teeth and gums, plus a gentle clean. The easiest way to stop small problems growing.',
        reviews: [
            { author: 'John', excerpt: 'Great experience with scaling and polishing.' },
            { author: 'Max Loh', excerpt: 'I used to find scaling quite uncomfortable with previous dentists, but she always makes the experience smooth and pain-free.' },
        ],
        fit: [
            { icon: 'calendar', h: 'It has been a while', p: 'Most people should come every six months.' },
            { icon: 'gums', h: 'Bleeding gums', p: 'Often an early sign of gum disease. A clean helps.' },
            { icon: 'stain', h: 'Stains or tartar', p: 'Hard build-up that brushing cannot remove.' },
        ],
        steps: [
            { short: 'Check', note: 'We look at your teeth, gums, bite and any old fillings.' },
            { short: 'X-rays if needed', note: 'To see between teeth and below the gum.' },
            { short: 'Clean', note: 'Tartar is removed and teeth are polished.' },
            { short: 'Your plan', note: 'We explain what we found and what, if anything, is needed next.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'Usually under an hour.' },
            { icon: 'comfort', h: 'Comfort', p: 'Gentle, with breaks whenever you need one.' },
            COST,
        ],
        compareText: 'Found a cavity at your check-up?', compareLink: 'See fillings', compareHref: '/services/protect/fillings',
        midText: 'Due for a check-up? Come in and we will take care of it.',
        ctaTitle: 'Book your check-up', ctaText: 'A full check and a gentle clean, explained in plain words.',
    },

    Braces: {
        heroImage: '/images/services/braces-hero-v1',
        image: '/images/service_straighten.png',
        title: 'Braces', titleAccent: 'Braces',
        lead: 'Fixed braces, in metal or clear, to straighten teeth for teens and adults.',
        reviews: [
            { author: 'Sian Huey Quah', excerpt: 'My teenage daughter felt safe and comfortable throughout the treatment' },
            { author: 'Angie Ng', excerpt: '…detailed in explaining every procedure and solution to my dental (braces) problem.' },
        ],
        fit: [
            { icon: 'crooked', h: 'Crooked or crowded teeth', p: 'Braces can move teeth that need a lot of movement.' },
            { icon: 'bite', h: 'A bite that does not meet', p: 'Overbites, underbites and other bite problems.' },
            { icon: 'braces', h: 'You prefer something fixed', p: 'Nothing to remember to wear. They work around the clock.' },
        ],
        steps: [
            { short: 'Assessment', note: 'Photos, X-rays and a scan to plan your treatment.' },
            { short: 'Braces fitted', note: 'Metal or clear brackets, including Damon systems.' },
            { short: 'Regular visits', note: 'Small adjustments every few weeks as teeth move.' },
            { short: 'Braces off', note: 'Then a retainer to keep your teeth in place.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'Usually one to three years, depending on your teeth.' },
            { icon: 'comfort', h: 'Comfort', p: 'Teeth feel sore for a few days after fitting and adjustments. Soft food helps.' },
            COST,
        ],
        compareText: 'Prefer something you can take out?', compareLink: 'See clear aligners', compareHref: '/services/straighten/clear-aligners',
        midText: 'Thinking about braces? Come in and we will show you your options.',
        ctaTitle: 'Consult with our dentists today', ctaText: 'Get a professional assessment based on your unique dental structure.',
    },

    CrownsBridges: {
        heroImage: '/images/services/crowns-hero-v1',
        image: '/images/service_protect.png',
        title: 'Crowns and Bridges', titleAccent: 'Bridges',
        lead: 'A crown covers and protects a weak tooth. A bridge fills a gap using the teeth on either side.',
        reviews: [],
        fit: [
            { icon: 'chip', h: 'A cracked or broken tooth', p: 'A crown holds it together and stops it breaking further.' },
            { icon: 'shield', h: 'After a root canal', p: 'A crown protects a tooth that has become weaker.' },
            { icon: 'tooth-gap', h: 'One missing tooth', p: 'A bridge fills the gap, fixed in place.' },
        ],
        steps: [
            { short: 'Check and plan', note: 'We check the tooth and the teeth around it.' },
            { short: 'Prepare', note: 'The tooth is shaped and a scan is taken.' },
            { short: 'Temporary', note: 'A temporary crown protects it while yours is made.' },
            { short: 'Fit', note: 'Your crown or bridge is fitted and your bite checked.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'Usually two visits. A single-visit crown is possible by appointment.' },
            { icon: 'comfort', h: 'Comfort', p: 'Done under local anaesthetic, much like a filling.' },
            COST,
        ],
        compareText: 'Missing a tooth and weighing up the options?', compareLink: 'See dental implants', compareHref: '/services/replace/dental-implants',
        midText: 'Got a weak or missing tooth? Come in and we will look together.',
        ctaTitle: 'Consult with our dentists today', ctaText: 'Get a professional assessment based on your unique dental structure.',
    },

    Fillings: {
        heroImage: '/images/services/fillings-hero-v1',
        image: '/images/service_protect.png',
        title: 'Tooth Fillings', titleAccent: 'Fillings',
        lead: 'Fix a cavity with a tooth-coloured filling, usually in a single visit.',
        reviews: [],
        fit: [
            { icon: 'cavity', h: 'A cavity', p: 'A small hole from decay. Fixing it early keeps it small.' },
            { icon: 'ache', h: 'Sensitive to sweet or cold', p: 'Often the first sign of decay.' },
            { icon: 'chip', h: 'A small chip', p: 'Rebuilt in the same tooth colour.' },
        ],
        steps: [
            { short: 'Check', note: 'We find the decay, sometimes with an X-ray.' },
            { short: 'Numb', note: 'Only if needed. Small fillings often do not need it.' },
            { short: 'Clean out', note: 'The decay is removed.' },
            { short: 'Fill and shape', note: 'Tooth-coloured filling, shaped to your bite.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'Usually done in one visit.' },
            { icon: 'comfort', h: 'Comfort', p: 'Most fillings are quick and comfortable. You can eat once the numbness wears off.' },
            COST,
        ],
        compareText: 'Tooth badly broken?', compareLink: 'See crowns and bridges', compareHref: '/services/protect/crowns-bridges',
        midText: 'Think you have a cavity? Come in and we will check.',
        ctaTitle: 'Consult with our dentists today', ctaText: 'Get a professional assessment based on your unique dental structure.',
    },

    ToothacheEmergency: {
        heroImage: '/images/services/emergency-hero-v1',
        image: '/images/sensitivity_hero_1765825197668.png',
        title: 'Toothache and Emergencies', titleAccent: 'Emergencies',
        lead: 'In pain or broke a tooth? Call or WhatsApp us and we will find you the earliest slot we can.',
        reviews: [{ author: 'Teng Cheah', excerpt: 'went there because unexplainable toothache, no advance booking but the receptionist was kind to make arrangement for me.' }],
        fit: [
            { icon: 'ache', h: 'Bad toothache', p: 'Pain that will not settle, or keeps you up at night.' },
            { icon: 'swelling', h: 'Swelling', p: 'A swollen face or gum can mean an infection.' },
            { icon: 'chip', h: 'A broken tooth', p: 'A chip, crack or a filling or crown that has come out.' },
        ],
        steps: [
            { short: 'Contact us', note: 'Call or WhatsApp and tell us what happened.' },
            { short: 'Find the cause', note: 'We examine the tooth, often with an X-ray.' },
            { short: 'Ease the pain', note: 'We treat the pain first.' },
            { short: 'Plan the fix', note: 'We explain what the tooth needs next.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'We fit you in as soon as we can. Some fixes need a second visit.' },
            { icon: 'comfort', h: 'Comfort', p: 'Easing your pain is the first thing we do.' },
            COST,
        ],
        compareText: 'Is it your wisdom tooth?', compareLink: 'See wisdom tooth removal', compareHref: '/services/protect/wisdom-tooth',
        midText: 'In pain right now? Get in touch and we will help.',
        ctaTitle: 'Get help today', ctaText: 'Tell us what happened and we will find you the earliest slot.',
    },

    Veneers: {
        heroImage: '/images/services/veneers-hero-v1',
        image: '/images/veneers_hero_1765825257935.png',
        title: 'Veneers', titleAccent: 'Veneers',
        lead: 'Thin covers on the front of your teeth to fix chips, gaps and stains. Natural-looking, planned around your smile.',
        reviews: [{ author: 'Sue Lynn Tiong', excerpt: '…creating natural-looking veneers, they consistently deliver.' }],
        fit: [
            { icon: 'chip', h: 'Chipped or uneven teeth', p: 'Veneers even out shape and length.' },
            { icon: 'tooth-gap', h: 'Small gaps', p: 'Close small spaces without braces.' },
            { icon: 'stain', h: 'Stains that will not whiten', p: 'Cover deep stains that whitening cannot reach.' },
        ],
        steps: [
            { short: 'Smile check', note: 'We look at your teeth, lips and face.' },
            { short: 'Trial smile', note: 'Try your new smile in your mouth before you decide.' },
            { short: 'Prepare', note: 'Little or no tooth removed, depending on the type.' },
            { short: 'Fit', note: 'Your veneers are bonded and checked.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'Bonded veneers in one visit. Porcelain veneers in about two visits.' },
            { icon: 'comfort', h: 'Comfort', p: 'Usually little or no numbing needed.' },
            COST,
        ],
        compareText: 'Only want whiter teeth?', compareLink: 'See teeth whitening', compareHref: '/services/enhance/teeth-whitening',
        midText: 'Curious if veneers suit you? Come in and we will show you.',
        ctaTitle: 'Design your perfect smile', ctaText: 'Get a professional assessment based on your unique dental structure.',
    },

    Dentures: {
        heroImage: '/images/services/dentures-hero-v1',
        image: '/images/service_replace.png',
        title: 'Dentures', titleAccent: 'Dentures',
        lead: 'Removable teeth that let you eat, speak and smile with ease. For a few missing teeth or a full set.',
        reviews: [{ author: 'Anson Chow', excerpt: '…helped my wife with her denture, and the fit and function are perfect.' }],
        fit: [
            { icon: 'tooth-gap', h: 'Several missing teeth', p: 'A partial denture fills the gaps.' },
            { icon: 'denture', h: 'All teeth missing', p: 'A full denture for the upper or lower jaw.' },
            { icon: 'loose-denture', h: 'An old denture that is loose', p: 'We can adjust, repair or remake it.' },
        ],
        steps: [
            { short: 'Check', note: 'We look at your gums and any remaining teeth.' },
            { short: 'Impressions', note: 'Moulds of your mouth so the denture fits.' },
            { short: 'Try-in', note: 'Check the look and bite before it is finished.' },
            { short: 'Fit and adjust', note: 'Small adjustments until it feels right.' },
        ],
        expect: [
            { icon: 'time', h: 'Time', p: 'Usually a few visits over several weeks.' },
            { icon: 'comfort', h: 'Comfort', p: 'It takes a little time to get used to. We adjust it as needed.' },
            COST,
        ],
        compareText: 'Want something fixed in place?', compareLink: 'See dental implants', compareHref: '/services/replace/dental-implants',
        midText: 'Thinking about dentures? Come in and we will talk it through.',
        ctaTitle: 'Consult with our dentists today', ctaText: 'Get a professional assessment based on your unique dental structure.',
    },
};
