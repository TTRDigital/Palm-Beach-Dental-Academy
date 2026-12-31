// The site's content, in one place. It is (1) the starting content loaded into Sanity,
// (2) the shape the Studio's editing forms are generated from (content/schema.mjs), and
// (3) the fallback the site shows for any field that is empty in Sanity.
//
// Markers:  img('file.jpg', 'alt')  -> an image field (file lives in src/assets)
//           rich([...])             -> rich text; "- " starts a bullet, [text](url) is a link

export const img = (file, alt = '') => ({ _img: file, alt });
export const rich = (lines) => ({ _pt: lines });

const settings = {
  siteName: 'Palm Beach Dental Academy',
  legalName: 'Palm Beach Dental Academy LLC',
  phone: '(561) 467-7516',
  email: 'palmbeachdentalacademy@gmail.com',
  addressLine1: '11989 Southern Boulevard',
  addressLine2: 'Royal Palm Beach, FL 33411',
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Live Patient Intensive', href: '/live-patient-intensive' },
    { label: 'One on One', href: '/one-on-one' },
    { label: 'Microlearnings', href: '/microlearnings' },
    { label: 'About Us', href: '/about' },
    { label: 'Testimonials', href: '/testimonials' },
  ],
  navigationButton: { label: 'Join Now', href: '/#join' },
  foundingOffer: {
    endDate: '2027-03-31',
    bannerBoldText: '2027 Founding Member Special:',
    bannerText: '15 months for the price of 12. Ends March 31.',
    bannerLinkLabel: 'Join now →',
    bannerLink: '/#join',
  },
  standardBanner: {
    bannerBoldText: '2-Day Live Patient Aesthetic Intensive:',
    bannerText: 'April 23–24, 2027. Limited to 5–6 doctors.',
    bannerLinkLabel: 'See the Intensive →',
    bannerLink: '/live-patient-intensive',
  },
  membership: {
    price: '$3,600',
    foundingCheckoutUrl: '',
    standardCheckoutUrl: '',
  },
  intensive: {
    dates: 'April 23–24, 2027',
    location: 'Royal Palm Beach, Florida',
    tuition: '$5,500',
    checkoutUrl: 'https://buy.stripe.com/14A00j46r9QTfZk1fEdUY0f',
  },
  oneOnOne: {
    checkoutUrl: 'https://buy.stripe.com/8x23cv46r5AD9AWcYmdUY0a',
  },
};

const home = {
  seoTitle: 'Palm Beach Dental Academy | Private Mentorship Community for Dentists with Dr. Farokh Jiveh',
  seoDescription: 'Bring your cases, get direct guidance from Dr. Farokh Jiveh, and grow your cosmetic and restorative dentistry in a private, judgment-free community. Annual membership.',
  hero: {
    eyebrow: 'Palm Beach Dental Academy Membership',
    title: 'Bring your cases. Bring your questions. Leave with confidence.',
    subheadline: 'A private mentorship community where dentists plan real cases, sharpen their cosmetic skills and learn to present treatment with confidence, guided by Dr. Farokh Jiveh.',
    supportLine: 'Live Patient Training. Cosmetic Excellence. Case Acceptance.',
    buttonLabel: 'Join Our Community',
    foundingNote: '2027 Founding Member Special: 15 months for the price of 12.',
    image: img('live-patient-training.jpg', 'Dr. Jiveh treating a live patient while doctors observe'),
  },
  video: {
    youtubeId: 'cxRRmFUzDKU',
    videoTitle: 'Why Dentists Fly Across the Country for This Hands-On Cosmetic Dentistry Course',
    title: 'More than dental education. A community committed to your success.',
    text: 'Join a private, supportive group of dentists who are advancing their clinical skills, mastering treatment planning, improving patient communication and growing their practices with confidence.',
  },
  problem: {
    eyebrow: 'Why it matters',
    title: 'You don’t have to figure it out alone',
    paragraphs: [
      'A patient sits in your chair with a case you would love to treat. But where do you start? Which options do you offer? And how do you present a plan that may be worth tens of thousands of dollars without the patient walking away?',
      'Most dentists face that moment alone, or post it in a crowded Facebook group and hope for a useful answer.',
      'Palm Beach Dental Academy is different. It is a private, close-knit community where you can share your cases, ask any question and talk through your challenges without fear of judgment or criticism.',
    ],
    highlight: 'No egos. No judgment. Just genuine mentorship and mutual support.',
    image: img('community-dinner.jpg', 'Member dentists together with Dr. Jiveh'),
  },
  includes: {
    eyebrow: 'Membership',
    title: 'What your membership includes',
    cards: [
      { title: 'Comprehensive Treatment Planning', text: 'Bring your cases, explore treatment options and leave with a clear direction for complex restorative and cosmetic cases.' },
      { title: 'Monthly Live Case Discussions', text: 'Join live virtual case presentations each month, with interactive discussion and collaborative learning.' },
      { title: 'Patient Communication and Case Acceptance', text: 'Understand the psychology behind patient decisions. Learn to build trust, communicate value and present comprehensive treatment with confidence.' },
      { title: 'Complicated Dentistry Made Simple', text: 'Build practical approaches to cosmetic dentistry, smile design, direct and indirect veneers, and full-mouth rehabilitation.' },
      { title: 'Private Mentorship Community', text: 'Connect with like-minded dentists, get guidance on everyday clinical and practice challenges, and grow together in a positive, supportive environment.' },
    ],
    caseOfTheMonth: {
      eyebrow: 'Every month',
      title: 'Case of the Month',
      text: 'Each month, Dr. Jiveh selects one member case for an in-depth review, from diagnosis and treatment planning to execution and patient presentation.',
      note: 'To be considered, submit complete X-rays, scans, clinical photographs, patient history, relevant records and signed patient consent. Submission does not guarantee selection.',
    },
  },
  howItWorks: {
    eyebrow: 'How it works',
    title: 'Four steps to clearer cases',
    steps: [
      { title: 'Join', text: 'Become a member and get access to the private member platform.' },
      { title: 'Share', text: 'Post your cases, questions and wins. Submit cases for the monthly review.' },
      { title: 'Learn live', text: 'Join the monthly virtual case discussions with Dr. Jiveh and fellow members.' },
      { title: 'Apply', text: 'Take clear plans and stronger communication back to your own patients.' },
    ],
  },
  philosophy: {
    eyebrow: 'Our philosophy',
    title: 'Beyond clinical dentistry',
    text: 'Success in dentistry goes far beyond clinical ability. It is also about how you communicate, how you present treatment and how you make your patients feel. Our community bridges the gap between clinical knowledge, patient psychology and professional confidence.',
    lines: ['Competence creates confidence.', 'Confidence inspires trust.', 'Trust drives case acceptance.'],
  },
  mentor: {
    eyebrow: 'Meet your mentor',
    name: 'Dr. Farokh Jiveh',
    role: 'Founder and Clinical Director, Palm Beach Dental Academy',
    credentials: [
      'Former President of the Florida Academy of Cosmetic Dentistry',
      'More than 25 years of clinical experience and 15 years of teaching',
      'More than 25 years running a successful fee-for-service practice',
      'A case acceptance rate approaching 100% in his own practice for many years',
    ],
    text: 'Dr. Jiveh’s passion is making complicated dentistry simple, and giving doctors the clinical knowledge, communication skills and confidence to deliver exceptional patient care.',
    quote: '“I’m not here to show you how much I know. I’m here to help you become the best dentist you can be.”',
    quoteBy: 'Dr. Farokh Jiveh',
    image: img('dr-farokh-jiveh.jpg', 'Dr. Farokh Jiveh'),
  },
  whoItsFor: {
    eyebrow: 'Who it’s for',
    title: 'Who is this community for?',
    intro: 'Dentists at every experience level who want to:',
    items: [
      'Treatment plan comprehensive cases with greater confidence',
      'Perform more advanced cosmetic dentistry',
      'Communicate better and raise case acceptance',
      'Feel less uncertain when treating complex cases',
      'Learn from an experienced mentor inside a supportive community',
    ],
  },
  testimonials: {
    eyebrow: 'Testimonials',
    title: 'What dentists say about learning with Dr. Jiveh',
    items: [
      { name: 'Dr. Adel Al-Sakkal', label: 'Intensive participant', youtubeId: 'DnofRq7sP0s' },
      { name: 'Dr. Justin Hosseini', label: 'Intensive participant', youtubeId: 'WDMwxEmePCM' },
      { name: 'Dr. Katia Strong', label: 'Intensive participant', youtubeId: 'Q-SQjDAYb3M' },
    ],
  },
  pricing: {
    eyebrow: 'Membership investment',
    title: 'Choose your start',
    subtitle: 'Imagine what just one additional accepted cosmetic case could mean for your practice.',
    founding: {
      label: '2027 Founding Member Special',
      dateBadge: 'January 1 to March 31, 2027',
      tagline: '15 months for the price of 12',
      rows: [
        { label: '12 months of membership', value: '$3,600 value' },
        { label: '3 complimentary months', value: '$900 value' },
        { label: 'E-learning course: Single-Tooth Anterior Direct Composite Veneer', value: '$199 value' },
      ],
      totalLabel: 'Total value',
      totalValue: '$4,699',
      note: 'You receive $1,099 in complimentary benefits.',
      buttonLabel: 'Become a Founding Member',
    },
    standard: {
      label: 'Standard membership',
      termsDuringFoundingOffer: 'Per year, billed annually. After March 31, 2027.',
      terms: 'Per year, billed annually.',
      text: 'Everything in the membership: monthly live case discussions, Case of the Month, treatment planning and the private mentorship community.',
      buttonLabel: 'Join Our Community',
    },
  },
  moreWays: {
    eyebrow: 'More ways to learn',
    title: 'Want to go further?',
    cards: [
      {
        title: '2-Day Live Patient Aesthetic Intensive',
        text: 'Spend two days in Dr. Jiveh’s office watching him treat real patients, from diagnosis to final delivery. Limited to 5–6 doctors, and includes one complimentary month of membership.',
        note: 'Next dates: Friday and Saturday, April 23–24, 2027',
        linkLabel: 'See the Intensive →',
        link: '/live-patient-intensive',
        image: img('clinical-photography.jpg', 'Doctors observing a clinical photography session in Dr. Jiveh’s office'),
      },
      {
        title: 'One on One with Dr. Jiveh',
        text: 'Need a plan for a specific case quickly? Book a private 40-minute consultation for $590.',
        note: '',
        linkLabel: 'Book a Consultation →',
        link: '/one-on-one',
        image: img('one-on-one-consultation.png', 'Dr. Jiveh on a private virtual consultation'),
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      { question: 'Do I need advanced experience in cosmetic dentistry?', answer: 'No. The community welcomes dentists at every stage of their career.' },
      { question: 'Can I submit my own cases for discussion?', answer: 'Yes. Discussing your own cases and challenges is the heart of the community.' },
      { question: 'Is this a Facebook group?', answer: 'No. It is a private professional community built for open, respectful and constructive discussion.' },
      { question: 'How often are the live discussions?', answer: 'Once a month, online, so you can join from anywhere.' },
      { question: 'Is there a monthly payment option?', answer: 'No. Membership is offered on an annual basis only, at $3,600.' },
      { question: 'How does my membership renew?', answer: 'After your first membership period, it renews each year unless you cancel at least 30 days before your renewal date. Founding members’ first renewal comes after 15 months.' },
    ],
  },
  closing: {
    title: 'Invest in your knowledge. Invest in your confidence. Invest in yourself.',
    text: 'You don’t have to know everything. You just need the right people behind you.',
    buttonLabel: 'Join Our Community',
  },
};

const intensive = {
  seoTitle: '2-Day Live Patient Aesthetic Intensive, April 23–24, 2027 | Palm Beach Dental Academy',
  seoDescription: 'Spend two days in Dr. Farokh Jiveh’s office and watch real patients treated from diagnosis to final delivery. April 23–24, 2027, Royal Palm Beach, Florida. 18 CE credits. Limited to 5–6 doctors.',
  hero: {
    eyebrow: 'Live Patient Training · 18 CE Credits',
    title: 'The 2-Day Live Patient Aesthetic Intensive',
    subheadline: 'Spend two days in Dr. Farokh Jiveh’s office and watch real patients treated from diagnosis to final delivery. Learn the cosmetic techniques, patient communication and office culture behind a fee-for-service practice that thrives.',
    detailsLine: 'Friday and Saturday, April 23–24, 2027 · Royal Palm Beach, Florida · Limited to 5–6 doctors',
    buttonLabel: 'Register Now',
    image: img('live-patient-training.jpg', 'Dr. Jiveh treating a live patient while doctors observe'),
  },
  intro: {
    title: 'Most CE courses teach techniques. This one shows you how an exceptional practice runs.',
    paragraphs: [
      'For two days you join Dr. Jiveh in his own office, with his own patients. You see every step, from the first consultation and smile design to preparation, bonding and delivery. And you can ask questions the whole way through.',
      'With more than 25 years in clinical practice, Dr. Jiveh blends technical excellence with patient psychology, communication and culture, because long-term success depends on far more than clinical skill alone.',
    ],
    youtubeId: 'cxRRmFUzDKU',
    videoTitle: 'Why Dentists Fly Across the Country for This Hands-On Cosmetic Dentistry Course',
  },
  outcomes: {
    title: 'You will leave able to:',
    items: [
      'Perform cosmetic procedures with greater confidence and predictability',
      'Raise case acceptance through confident, compelling patient communication',
      'Create an elevated patient experience that sets your practice apart',
      'Refine your technique by watching live patient treatment up close',
      'Put workflows in place in your office the following week',
    ],
    image: img('community-dinner.jpg', 'Intensive participants with Dr. Jiveh'),
  },
  modules: {
    eyebrow: 'Two days. Four procedures. Real patients.',
    title: 'What you’ll learn over two days',
    items: [
      { title: 'New Patient Experience', subtitle: 'and Photography', text: 'Clinical and portrait photography with a DSLR camera, plus how office culture, energy and the first visit build trust, case acceptance and retention.', image: img('clinical-photography.jpg', 'Clinical photography session in Dr. Jiveh’s office') },
      { title: 'Direct', subtitle: 'Composite Veneers', text: 'Natural, lifelike composite veneers through artistic layering, cut-back techniques, tinting, staining, contouring and polishing.', image: img('direct-composite-veneers.png', 'Direct composite veneers before and after') },
      { title: 'Smile Design, Indirect Preparation', subtitle: 'and Provisionals', text: 'Smile design, digital smile simulation, treatment planning, preparation protocols and temporization, using a diagnostic wax-up created from the Digital Smile Design.', image: img('smile-design.png', 'Smile design dental proportion diagram') },
      { title: 'Cementation of', subtitle: 'Indirect Restorations', text: 'Bonding protocols and restoration delivery, plus a visit to the dental laboratory to see fabrication workflows, material selection and the craftsmanship behind exceptional porcelain.', image: img('bonding-indirect-restorations.png', 'Bonding of indirect restorations before and after') },
    ],
    buttonLabel: 'Register Now',
  },
  format: {
    title: 'A boutique learning experience',
    intro: 'The Intensive is limited to 5–6 doctors, so every participant gets individual attention and a clear view of the work.',
    items: [
      'Live patient treatment in Dr. Jiveh’s office',
      'Small-group mentorship and open Q&A',
      'Laboratory visit',
      'Practical lectures and treatment planning',
      'Systems you can use the following week',
      '1 complimentary month of PBDA Membership ($300 value)',
    ],
    image: img('participant-certificate.jpg', 'An Intensive participant receiving her certificate from Dr. Jiveh'),
  },
  membershipBridge: {
    title: 'Keep learning all year',
    text: 'Two days builds the foundation, and your registration includes your first month of the PBDA Membership free. The membership keeps you growing: monthly live case discussions, a private community for your cases and questions, and ongoing mentorship from Dr. Jiveh.',
    buttonLabel: 'Explore the Membership',
    buttonLink: '/',
  },
  tuition: {
    title: 'Tuition and registration',
    price: '$5,500',
    details: ['18 CE credits', 'Friday and Saturday, April 23–24, 2027', 'Limited to 5–6 doctors', 'Includes 1 month of PBDA Membership'],
    buttonLabel: 'Register Now',
    shortVideoYoutubeIds: ['K_sa5yR_Xlk', '4qaaUQXZwFA', 'DGtSNFUia_I', 'y2tU-Dca2P8', 'xxRYn9jKQlE', 'VAPK8ewGcus'],
  },
  gallery: {
    title: 'Inside the Intensive',
    items: [
      { image: img('intensive-teaching-chairside.jpg', 'Dr. Jiveh explaining a case chairside to the doctors and his team') },
      { image: img('intensive-observing-live-treatment.jpg', 'A participant watching Dr. Jiveh treat a live patient') },
      { image: img('intensive-close-observation.jpg', 'A doctor observing Dr. Jiveh’s technique up close') },
      { image: img('intensive-live-procedure.jpg', 'Dr. Jiveh and his assistant treating a patient while a participant looks on') },
      { image: img('intensive-team-at-work.jpg', 'Dr. Jiveh and his team working together during the Intensive') },
      { image: img('intensive-reviewing-radiograph.jpg', 'Dr. Jiveh reviewing a radiograph with the patient') },
    ],
  },
  crossSell: rich(['Can’t make these dates? [Join the PBDA Membership](/), or [book a One on One consultation](/one-on-one) for help with a specific case.']),
};

const oneOnOne = {
  seoTitle: 'One on One with Dr. Jiveh | Palm Beach Dental Academy',
  seoDescription: 'Stuck on a complex case? Submit it and receive a private 40-minute treatment planning consultation with Dr. Farokh Jiveh for $590, scheduled within one week.',
  hero: {
    eyebrow: 'Need a treatment plan quickly?',
    titleLine1: 'One on One with',
    titleLine2: 'Dr. Jiveh',
    lead: 'Stuck on a complex case or unsure how to confidently present it to your patient?',
    text: 'Submit your case and receive a 40 minute private consultation with Dr. Jiveh for $590, with a consultation date provided within one week.',
    image: img('one-on-one-consultation.png', 'Dr. Jiveh conducting a private one-on-one virtual treatment planning consultation'),
  },
  experience: {
    title: '25+ Years of Experience. Focused on Your Case.',
    paragraphs: [
      'Review your diagnosis, treatment options, sequencing, and the best approach for your patient.',
      'Just as important, Dr. Jiveh will help you with the psychology of case presentation, removing fear, building confidence, and developing the courage to present comprehensive care with conviction.',
      'When comprehensive cases can reach $60,000 or more, how you communicate the treatment can be just as important as how you plan it.',
    ],
  },
  whatToSubmit: {
    title: 'What to Submit',
    items: ['Complete X rays', 'Clinical photos', 'Scans', 'Patient history and goals', 'Your specific questions', 'Signed patient consent'],
  },
  booking: {
    title: 'Book Your Consultation',
    priceLine: '40 Minutes | $590',
    buttonLabel: 'Make Payment',
    note: 'Once payment is received, we’ll contact you within 24 hours and schedule your consultation within one week.',
  },
  closing: { title: 'Get clarity. Lose the fear. Present with confidence.' },
};

const about = {
  seoTitle: 'About Us | Palm Beach Dental Academy',
  seoDescription: 'Palm Beach Dental Academy was founded by Dr. Farokh Jiveh to help dentists elevate their clinical excellence, patient experience and practice success.',
  title: 'About Us',
  image: img('dr-farokh-jiveh.jpg', 'Dr. Farokh Jiveh'),
  body: rich([
    'Palm Beach Dental Academy was founded on the belief that exceptional dentistry is about more than mastering clinical techniques. It is about creating beautiful, life-changing results, delivering an extraordinary patient experience, building a thriving practice, and becoming the kind of leader who inspires confidence in every aspect of life.',
    'Founded by Dr. Farokh Jiveh, Palm Beach Dental Academy offers immersive, hands-on education for dentists who are committed to elevating their clinical excellence and practice success. Through live patient treatment, personalized mentorship, and intimate small-group training, the Academy provides practical, real-world education that helps clinicians gain the confidence, skills, and systems to consistently deliver exceptional cosmetic dentistry.',
    'Dr. Jiveh is one of the country’s leading cosmetic and aesthetic dentists, with more than 25 years of experience in cosmetic, reconstructive, and rehabilitative dentistry. As the founder of [Smiles by Jiveh](http://smilesbyjiveh.com/), a premier cosmetic dental practice in South Florida, he has built a reputation for creating life-changing smile transformations through advanced aesthetic dentistry combined with an unparalleled concierge patient experience. Every course at Palm Beach Dental Academy is grounded in the same clinical philosophy, attention to detail, and patient-centered approach that have made his practice a destination for cosmetic dentistry.',
    'A former President of the Florida Academy of Cosmetic Dentistry, Dr. Jiveh is also an internationally recognized educator and speaker. He lectures throughout the United States and abroad on cosmetic dentistry, dental photography, direct and indirect restorations, leadership in dentistry, practice growth, and transitioning to successful fee-for-service models. His passion lies not only in teaching advanced techniques, but in helping dentists think differently about the way they practice, communicate, lead, and serve their patients.',
    'Beyond clinical excellence, Dr. Jiveh believes that sustainable success begins with personal growth. Following his own journey through professional burnout and transformation, he co-founded [Emanate Leadership](https://www.emanateleadership.com/), a leadership movement dedicated to helping dentists, entrepreneurs and organizational leaders reconnect with purpose, strengthen their relationships, improve their health and well-being, and create greater fulfillment both inside and outside of work. Through coaching, memberships, retreats, and mentorship, Emanate Leadership complements the Academy’s clinical education by developing the mindset and leadership skills that allow dentists to thrive in every area of life.',
    'At the heart of everything Dr. Jiveh teaches is a simple philosophy: when dentists pursue continual growth—clinically, professionally, and personally—they naturally attract the right patients, build exceptional teams, and create practices that reflect their highest values. His emphasis on authenticity, self-mastery, and intrinsic motivation has helped hundreds of dentists elevate not only their dentistry, but the quality of their careers and lives.',
    'Together, Palm Beach Dental Academy, Smiles by Jiveh, and Emanate Leadership represent a complete ecosystem for the modern dentist—where world-class clinical education, real-world practice success, and transformational leadership come together to help clinicians create extraordinary smiles, exceptional businesses, and deeply fulfilling lives.',
  ]),
  buttonLabel: 'Join Our Community',
  buttonLink: '/#join',
};

const testimonials = {
  seoTitle: 'Testimonials | Experience Clinical Mastery | Palm Beach Dental Academy',
  seoDescription: 'Hear from dentists who have trained with Dr. Farokh Jiveh at Palm Beach Dental Academy.',
  title: 'Testimonials',
  groups: [
    { title: '2-Day Aesthetic Intensive', youtubeIds: ['K9Fu_d-RyaE', 'DnofRq7sP0s', 'WDMwxEmePCM', 'Q-SQjDAYb3M'] },
    { title: 'Dental Photography Class', youtubeIds: ['0TB7uGqJG14', 'hacUFdrl0Dg', 'lOSmetRyjV0'] },
  ],
  buttonLabel: 'Join Our Community',
  buttonLink: '/#join',
};

const terms = {
  seoTitle: 'Terms & Conditions | Palm Beach Dental Academy',
  title: 'Terms & Conditions',
  body: rich([
    'By registering for a course, event, or mentorship through Palm Beach Dental Academy, you agree to the following:',
    '- Registration is confirmed once full payment has been received.',
    '- All course fees are processed securely through Stripe.',
    '- Course dates, locations, and instructors are subject to change if necessary.',
    '- Cancellations made by the participant may be subject to our cancellation policy. No-shows are not eligible for refunds.',
    '- Palm Beach Dental Academy reserves the right to cancel or reschedule courses due to unforeseen circumstances. In such cases, participants will be offered a transfer or refund.',
    '- Course materials are provided for personal educational use only and may not be copied, distributed, or reproduced without written permission.',
    '- Palm Beach Dental Academy is not responsible for travel expenses, accommodation costs, or other incidental expenses related to course attendance.',
    '- Participation in hands-on training is voluntary, and attendees are responsible for practicing within the scope of their professional license.',
    'By completing your registration, you acknowledge that you have read and agree to these Terms & Conditions.',
  ]),
};

const privacy = {
  seoTitle: 'Privacy Policy | Palm Beach Dental Academy',
  title: 'Privacy Policy',
  body: rich([
    'Palm Beach Dental Academy is committed to protecting your privacy.',
    'When you register for a course, submit an enquiry, or contact us through our website, we may collect personal information such as your name, email address, phone number, and any information you choose to provide. This information is used solely to respond to your enquiries, process registrations, communicate with you about our courses, and improve our services.',
    'All payments are securely processed through Stripe. Palm Beach Dental Academy does not collect or store your credit card or payment information.',
    'Our website may use cookies and similar technologies to enhance your browsing experience and help us understand how our website is used.',
    'We also use third-party services, including Facebook, Instagram, YouTube, and Meta advertising platforms. Our website may contain embedded YouTube videos and links to our social media channels. These third-party services may collect information through cookies or similar technologies in accordance with their own privacy policies. Palm Beach Dental Academy does not control how these third parties collect or use your information.',
    'We do not sell or rent your personal information to third parties. We may share information only when necessary to provide our services, process payments, comply with legal obligations, or protect our legal rights.',
    'By using our website, you consent to this Privacy Policy. We may update this policy from time to time, and any changes will be posted on this page.',
  ]),
};

// Document id -> { title shown in the Studio, starting content }
const microlearnings = {
  seoTitle: 'Microlearnings | Palm Beach Dental Academy',
  seoDescription: 'Short clinical microlearnings with Dr. Farokh Jiveh. Watch one technique in 10–15 minutes, anytime.',
  hero: {
    eyebrow: 'Clinical Pearls',
    title: 'Microlearnings',
    text: 'One clinical technique in 10–15 minutes, taught by Dr. Farokh Jiveh. Watch anytime.',
  },
  items: [
    {
      number: '01',
      series: 'Clinical Pearls',
      title: 'Single-Tooth Anterior Direct Composite Veneer',
      details: ['10–15 minutes', 'Watch anytime', '$199'],
      note: 'Free for PBDA founding members',
      image: img('microlearning-01-single-tooth-veneer.jpg', 'Single-Tooth Anterior Direct Composite Veneer, before and after'),
      buttonLabel: 'Get this microlearning',
      comingSoonLabel: 'Available January 8',
      checkoutLink: '',
    },
  ],
  crossSell: {
    title: 'Included with the Founding Membership',
    text: 'Founding members receive this microlearning free, along with 15 months of membership for the price of 12.',
    buttonLabel: 'Join Our Community',
    buttonLink: '/#join',
  },
};

export const documents = {
  siteSettings: { title: 'Site settings', data: settings },
  homePage: { title: 'Home page (Membership)', data: home },
  intensivePage: { title: 'Live Patient Intensive page', data: intensive },
  oneOnOnePage: { title: 'One on One page', data: oneOnOne },
  aboutPage: { title: 'About Us page', data: about },
  testimonialsPage: { title: 'Testimonials page', data: testimonials },
  microlearningsPage: { title: 'Microlearnings page', data: microlearnings },
  termsPage: { title: 'Terms & Conditions page', data: terms },
  privacyPage: { title: 'Privacy Policy page', data: privacy },
};
