import { OFFER, CONTRACT_ANSWER } from './offer';
import type { IndustryKeynote } from '@/v3/IndustryLanding';

// The words for each industry page on the keynote template (src/v3/IndustryLanding.tsx).
// plans and faqs are carried over verbatim from the pages' old PricingTier and FAQ accordion; the
// phone threads are illustrations (prices kept inside src/data/<vertical>Pricing.ts where one exists);
// big is a capability, never a client result. No testimonials, no unsourced stats.
export const INDUSTRY_KEYNOTE: Record<string, IndustryKeynote> = {
  construction: {
    key: 'construction',
    name: 'Construction',
    audience: 'construction companies',
    business: 'company',
    headline: 'Every bid. Out the same day.',
    sub: 'Instant estimates, every lead captured, and no new software for your crew.',
    phone: {
      contact: 'Mike R.',
      initials: 'MR',
      inbound: 'Hi, we want to redo our kitchen, about 200 sq ft. Can someone come quote it?',
      reply: 'Happy to help. Our estimator can walk it Thursday at 9 or Saturday at 10. Which works?',
      followIn: 'Saturday works',
      confirm: 'You’re set for Saturday at 10. A 200 sq ft kitchen usually runs $24K–$50K; exact quote after the walk.',
      booked: 'Booked · Sat 10:00 AM',
      bookedDetail: 'Kitchen walkthrough · est. $24K–$50K · on your calendar',
    },
    big: { value: '60s', line: 'To answer a new lead.', muted: 'Before they call the next contractor.' },
    tiles: [
      { title: 'Answers every lead.', line: 'Qualifies project, budget, and timeline in a minute.', to: '/construction/demo/lead-responder', cta: 'Try it' },
      { title: 'Estimates in minutes.', line: 'Kitchens, baths, and additions, priced on the spot.', to: '/construction/demo/estimate', cta: 'Build one' },
      { title: 'Calls sellers for you.', line: 'A live AI voice that qualifies and negotiates.', to: '/construction/demo/voice-negotiator', cta: 'Talk to it' },
      { title: 'Reviews on autopilot.', line: 'Asks for Google reviews and answers them on-brand.', to: '/construction/demo/reviews', cta: 'Try it' },
    ],
    job: { label: 'Your average job', value: 15000 },
    plans: [
      {
        name: 'Starter',
        price: '$500',
        for: 'For solo contractors and small crews',
        features: ['AI Lead Responder chatbot', 'Review & reputation automation', 'AI social media content (8 posts/mo)', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Growth',
        price: '$1,000',
        for: 'For growing firms with 5-20 employees',
        features: ['Everything in Starter', 'Smart Estimate Generator', 'CRM integration & lead scoring', 'Lead qualification & routing', 'AI content pipeline (20 posts/mo)', 'Weekly strategy call'],
        highlight: true,
      },
    ],
    plansNote: `${OFFER.setup} ${OFFER.term}`,
    faqs: [
      {
        q: 'Will my crew need to learn new software?',
        a: 'No. The AI systems work behind the scenes. Your crew keeps doing what they do — the AI handles the admin, lead capture, and communication automatically. If a foreman needs to submit a project update, it\'s as simple as sending a text message.',
      },
      {
        q: 'How long until I see results?',
        a: 'Lead response time drops to under 60 seconds from day one. Estimate generation time drops immediately.',
      },
      {
        q: 'What if I already have a website?',
        a: 'Perfect — we integrate with your existing website. The AI chatbot is a simple widget that gets added to your current site. We don\'t rebuild what\'s already working.',
      },
      {
        q: 'Do you work with subcontractors too?',
        a: 'Yes. Whether you\'re a GC, a specialty sub, or a remodeling company, the AI tools adapt to your business. The lead responder and estimate tools are especially valuable for subs who need to quote fast and win jobs.',
      },
      {
        q: 'What\'s the contract length?',
        a: CONTRACT_ANSWER,
      },
      {
        q: 'What makes you different from a marketing agency?',
        a: 'We\'re engineers, not marketers. We build actual AI systems — custom software that automates your operations. A marketing agency runs your ads. We build the systems that capture, qualify, and convert those leads automatically, plus streamline your back-office operations.',
      },
    ],
  },
  realestate: {
    key: 'realestate',
    name: 'Real Estate',
    audience: 'real estate teams',
    business: 'brokerage',
    headline: 'Every lead. Answered first.',
    sub: 'Qualify every lead instantly and automate follow-up, without changing how your team works.',
    phone: {
      contact: 'Jenna P.',
      initials: 'JP',
      inbound: 'Saw the 3-bed on Maple. Is it still available? Could we see it this weekend?',
      reply: 'It is! I can show it Saturday at 11 or Sunday at 2. Which is better for you?',
      followIn: 'Sunday at 2',
      confirm: 'Done, Sunday at 2. It’s listed at $385K. I’ll text a pre-approval link before then.',
      booked: 'Booked · Sun 2:00 PM',
      bookedDetail: '3-bed on Maple · $385K · on your calendar',
    },
    big: { value: '24/7', line: 'Every buyer and seller answered.', muted: 'Showings, open houses, Sunday nights.' },
    tiles: [
      { title: 'Answers every buyer.', line: 'Captures budget and timeline, then books the showing.', to: '/realestate/demo/lead-responder', cta: 'Try it' },
      { title: 'Runs the deal numbers.', line: 'Comps, a max offer, and seller outreach, drafted.', to: '/realestate/demo/property-negotiator', cta: 'Run one' },
      { title: 'Calls sellers for you.', line: 'An AI voice that negotiates by phone.', to: '/realestate/demo/voice-negotiator', cta: 'Talk to it' },
      { title: 'Reads the market.', line: 'Local data, summarized for your next offer.', to: '/realestate/demo/market-analysis', cta: 'Try it' },
    ],
    job: { label: 'Your average commission', value: 9000 },
    plans: [
      {
        name: 'Solo Agent',
        price: '$500',
        for: 'For individual agents building their brand',
        features: ['AI Lead Qualifier chatbot', 'Review & reputation automation', 'Automated CMA reports', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Team',
        price: '$1,000',
        for: 'For teams with 3-10 agents',
        features: ['Everything in Solo Agent', 'Seller Outreach AI', 'CRM integration & lead routing', 'AI Voice Negotiator', 'Weekly strategy call', 'Priority support'],
        highlight: true,
      },
    ],
    plansNote: `${OFFER.setup} ${OFFER.term}`,
    faqs: [
      {
        q: 'Does it work with my MLS?',
        a: 'Yes. Our AI systems pull data from public listing sources and can integrate with most MLS feeds via IDX/RETS. We\'ll configure the connection during setup so your CMA reports and lead qualifier have access to real-time market data.',
      },
      {
        q: 'Can my whole team use it?',
        a: 'Absolutely. The Team and Brokerage plans include multi-agent support with individual lead routing, separate branded outputs, and performance tracking per agent. Each agent gets their own AI assistant configured to their style.',
      },
      {
        q: 'Does it integrate with my IDX website?',
        a: 'Yes. The AI chatbot is a lightweight widget that installs on any website — WordPress, Squarespace, custom IDX sites, or KVCore. It works alongside your existing site without any redesign needed.',
      },
      {
        q: 'How fast will I see results?',
        a: 'Lead response time drops to under 60 seconds from day one.',
      },
      {
        q: 'What\'s the contract length?',
        a: CONTRACT_ANSWER,
      },
      {
        q: 'How is this different from a marketing agency?',
        a: 'We build actual AI systems — custom software that automates your operations. A marketing agency runs your ads. We build the systems that capture, qualify, and convert those leads automatically, plus streamline your CMA process, follow-ups, and reputation management.',
      },
    ],
  },
  homeservices: {
    key: 'homeservices',
    name: 'Home Services',
    audience: 'home service companies',
    business: 'company',
    headline: 'Every service call. Booked.',
    sub: 'Capture every service call, send instant estimates, and keep your trucks busy.',
    phone: {
      contact: 'Dan K.',
      initials: 'DK',
      inbound: 'Water heater is leaking all over the garage floor. Can anyone come out tomorrow?',
      reply: 'Ugh, sorry. Shut the valve on top for now. I can get a plumber there at 8 or 1 tomorrow.',
      followIn: '8 please',
      confirm: 'Booked for 8:00 AM. The visit is $89; if it needs replacing, installs run $1,200–$3,500.',
      booked: 'Booked · Tue 8:00 AM',
      bookedDetail: 'Water heater visit · $89 · on your calendar',
    },
    big: { value: '2 AM', line: 'Emergency calls still get booked.', muted: 'No answering service required.' },
    tiles: [
      { title: 'Books the job.', line: 'Qualifies the request and books the right visit.', to: '/homeservices/demo/lead-responder', cta: 'Try it' },
      { title: 'Quotes on the spot.', line: 'Clear prices for common service jobs.', to: '/homeservices/demo/estimate', cta: 'Build one' },
      { title: 'Follows up by phone.', line: 'Chases open quotes and reschedules no-shows.', to: '/homeservices/demo/voice-followup', cta: 'Talk to it' },
    ],
    job: { label: 'Your average ticket', value: 650 },
    plans: [
      {
        name: 'Solo Operator',
        price: '$500',
        for: 'For one-truck operations',
        features: ['AI Service Call Qualifier', 'Review & follow-up automation', 'Basic appointment reminders (SMS)', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Growing Team',
        price: '$1,000',
        for: 'For companies with 3-10 technicians',
        features: ['Everything in Solo Operator', 'Smart Estimate Generator', 'Multi-touch appointment reminders', 'CRM integration & lead scoring', 'AI voice follow-up calls', 'Weekly strategy call'],
        highlight: true,
      },
    ],
    plansNote: `${OFFER.setup} ${OFFER.term}`,
    faqs: [
      {
        q: 'Does this work for HVAC, plumbing, and electrical?',
        a: 'Yes. Our AI systems are built for all home service trades including HVAC, plumbing, electrical, landscaping, roofing, and general handyman services. The lead qualifier and estimate tools adapt to your specific trade and pricing.',
      },
      {
        q: 'Will this replace my dispatcher?',
        a: 'No. The AI handles the initial call qualification, after-hours inquiries, and appointment confirmations. Your dispatcher still manages the schedule and handles complex situations. Think of it as giving your dispatcher a tireless assistant.',
      },
      {
        q: 'How fast does the AI respond to new leads?',
        a: 'Under 60 seconds, 24/7. Whether it\'s a midnight emergency or a Sunday afternoon AC breakdown, the AI qualifies the call, collects details, and books the appointment instantly.',
      },
      {
        q: 'What if a customer has an emergency?',
        a: 'The AI detects emergency keywords like "flooding", "no heat", or "gas smell" and escalates immediately — sending you a priority alert and offering the customer your emergency line. It never leaves emergencies in a queue.',
      },
      {
        q: 'What\'s the contract length?',
        a: CONTRACT_ANSWER,
      },
      {
        q: 'Can my technicians use this in the field?',
        a: 'Everything works from a phone. Techs get appointment details via text, can trigger review requests with one tap after a job, and the system auto-updates your schedule as jobs are completed.',
      },
    ],
  },
  events: {
    key: 'events',
    name: 'Events',
    audience: 'event vendors',
    business: 'business',
    headline: 'Every inquiry. A proposal tonight.',
    sub: 'Answer inquiries instantly and send proposals in seconds, for weddings, birthdays, and galas.',
    phone: {
      contact: 'Priya S.',
      initials: 'PS',
      inbound: 'Hi! We’re getting married Oct 10, about 120 guests. Is your DJ available that date?',
      reply: 'Congrats! Oct 10 is open. Want a quick planning call, Thursday at 6 or Saturday at noon?',
      followIn: 'Thursday at 6',
      confirm: 'Perfect, Thursday at 6. For 120 guests, DJ packages run $1,800–$5,400. Proposal is in your inbox.',
      booked: 'Booked · Thu 6:00 PM',
      bookedDetail: 'Wedding DJ call · from $1,800 · on your calendar',
    },
    big: { value: '1 min', line: 'From inquiry to itemized proposal.', muted: 'While they’re still shopping vendors.' },
    tiles: [
      { title: 'Qualifies every inquiry.', line: 'Date, headcount, budget, and venue, captured.', to: '/events/demo/inquiry', cta: 'Try it' },
      { title: 'Proposals in seconds.', line: 'Requirements in, an itemized proposal out.', to: '/events/demo/proposal', cta: 'Build one' },
      { title: 'Takes booking calls.', line: 'A voice agent that captures every event detail.', to: '/events/demo/voice-booking', cta: 'Talk to it' },
    ],
    job: { label: 'Your average booking', value: 3500 },
    plans: [
      {
        name: 'Solo Vendor',
        price: '$500',
        for: 'For individual DJs, photographers, and caterers',
        features: ['AI Inquiry Qualifier chatbot', 'Review & reputation automation', 'Smart Proposal Generator', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Growing Team',
        price: '$1,000',
        for: 'For event companies with a growing team',
        features: ['Everything in Solo Vendor', 'AI Voice Booking Agent', 'CRM integration & lead scoring', 'AI content pipeline (20 posts/mo)', 'Weekly strategy call'],
        highlight: true,
      },
    ],
    plansNote: `${OFFER.setup} ${OFFER.term}`,
    faqs: [
      {
        q: 'Does it work for all event types, not just weddings?',
        a: 'Absolutely. Our AI systems work for weddings, birthdays, corporate events, quinceañeras, galas, and any custom event. The inquiry qualifier and proposal generator automatically adapt to the event type, asking relevant questions and generating appropriate pricing.',
      },
      {
        q: 'Does it integrate with The Knot, WeddingWire, or Eventbrite?',
        a: 'Yes. We integrate with major event platforms including The Knot, WeddingWire, Eventbrite, and more. Leads from these platforms are automatically captured and qualified by your AI assistant. Review monitoring covers all major platforms too.',
      },
      {
        q: 'Can my whole team use it?',
        a: 'Yes. All team members get access to the dashboard, lead pipeline, and proposal tools. The AI works behind the scenes — your team keeps doing what they do best while the AI handles lead capture, follow-ups, and admin automatically.',
      },
      {
        q: 'How fast will I see results?',
        a: 'Inquiry response time drops to under 60 seconds from day one. Proposal generation time drops immediately to under a minute.',
      },
      {
        q: 'What\'s the contract length?',
        a: CONTRACT_ANSWER,
      },
      {
        q: 'How is this different from a marketing agency?',
        a: 'We\'re engineers, not marketers. We build actual AI systems — custom software that automates your operations. A marketing agency runs your ads. We build the systems that capture, qualify, and convert those leads automatically, plus generate proposals, manage reviews, and follow up with clients.',
      },
    ],
  },
  healthcare: {
    key: 'healthcare',
    name: 'Healthcare',
    audience: 'medical practices',
    business: 'practice',
    headline: 'Every appointment. Kept.',
    sub: 'Fewer no-shows, automated intake, and a full schedule, without more admin staff.',
    phone: {
      contact: 'Tom W.',
      initials: 'TW',
      inbound: 'I need a physical for work. Do you have anything this week?',
      reply: 'We do. Dr. Patel has Wednesday at 8:30 or Friday at 3:15. Which works?',
      followIn: 'Friday at 3:15',
      confirm: 'You’re booked Friday at 3:15. Self-pay wellness exam is $175. Intake forms are on their way.',
      booked: 'Booked · Fri 3:15 PM',
      bookedDetail: 'Annual physical · $175 · on your calendar',
    },
    big: { value: '24/7', line: 'Patients book and reschedule.', muted: 'Without waiting on hold.' },
    tiles: [
      { title: 'Intake, done before arrival.', line: 'Collects details and routes patients to the next step.', to: '/healthcare/demo/intake', cta: 'Try it' },
      { title: 'Books the visit.', line: 'Offers open slots and confirms in conversation.', to: '/healthcare/demo/scheduler', cta: 'Try it' },
      { title: 'Reminds by phone.', line: 'Appointment reminders and recall calls, by voice.', to: '/healthcare/demo/voice-followup', cta: 'Talk to it' },
    ],
    job: { label: 'Average new patient value', value: 600 },
    plans: [
      {
        name: 'Solo Practice',
        price: '$500',
        for: 'For solo practitioners and small clinics',
        features: ['AI Patient Intake Qualifier', 'Automated appointment reminders (SMS + email)', 'Basic recall outreach (quarterly)', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Group Practice',
        price: '$1,000',
        for: 'For multi-provider practices with 5-20 staff',
        features: ['Everything in Solo Practice', 'Smart Appointment Scheduler with EHR sync', 'AI Voice Appointment Reminders', 'Advanced recall system (monthly cadence)', 'Waitlist management & cancellation backfill', 'Weekly strategy call'],
        highlight: true,
      },
    ],
    plansNote: `HIPAA-compliant setup and a BAA on every plan. ${OFFER.term}`,
    faqs: [
      {
        q: 'Is the system HIPAA compliant?',
        a: 'Yes. All patient data is encrypted in transit and at rest. We sign a BAA (Business Associate Agreement) with every client. Our AI systems are designed to handle PHI in accordance with HIPAA regulations.',
      },
      {
        q: 'Does it integrate with our EHR/EMR system?',
        a: 'We integrate with most major EHR platforms including Epic, Cerner, athenahealth, eClinicalWorks, and DrChrono. For less common systems, we use HL7/FHIR standards to build custom integrations.',
      },
      {
        q: 'How long does setup take?',
        a: 'Most practices are fully live within 2-3 weeks. The AI intake system can go live in as little as 5 days. EHR integration and voice recall setup typically take the full 2-3 week window.',
      },
      {
        q: 'Will patients know they\'re talking to an AI?',
        a: 'Transparency is built in. The AI identifies itself as a virtual assistant for your practice. Patients appreciate the convenience of 24/7 availability.',
      },
      {
        q: 'What\'s the contract length?',
        a: CONTRACT_ANSWER,
      },
      {
        q: 'Can the AI handle appointment rescheduling?',
        a: 'Yes. The AI scheduler can book, confirm, reschedule, and cancel appointments based on your practice\'s availability rules. Patients can interact via chat, SMS, or voice — whichever they prefer.',
      },
    ],
  },
  legal: {
    key: 'legal',
    name: 'Legal',
    audience: 'law firms',
    business: 'firm',
    headline: 'Every inquiry. Screened by morning.',
    sub: 'Qualify every inquiry, automate intake, and never miss a consultation.',
    phone: {
      contact: 'Carlos D.',
      initials: 'CD',
      inbound: 'I was rear-ended last week and the insurer is lowballing me. Can someone look at it?',
      reply: 'Sorry to hear that. An attorney can review it with you Tuesday at 10 or Wednesday at 4. Which works?',
      followIn: 'Tuesday at 10',
      confirm: 'Done, Tuesday at 10. Your case evaluation is free. Bring the police report if you have it.',
      booked: 'Booked · Tue 10:00 AM',
      bookedDetail: 'Case evaluation · free · on your calendar',
    },
    big: { value: '60s', line: 'To screen a new inquiry.', muted: 'Before they call the next firm.' },
    tiles: [
      { title: 'Screens every inquiry.', line: 'Gathers matter details before the consult.', to: '/legal/demo/intake', cta: 'Try it' },
      { title: 'Books the consult.', line: 'Routes each intake to the right attorney.', to: '/legal/demo/consultation', cta: 'Try it' },
      { title: 'Calls back, every time.', line: 'Follows up on consults and missed calls.', to: '/legal/demo/voice-followup', cta: 'Talk to it' },
    ],
    job: { label: 'Your average case', value: 5000 },
    plans: [
      {
        name: 'Solo Attorney',
        price: '$500',
        for: 'For solo practitioners and small offices',
        features: ['AI Client Intake Qualifier', 'Smart Consultation Scheduler', 'Automated email follow-ups', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Small Firm',
        price: '$1,000',
        for: 'For firms with 2-10 attorneys',
        features: ['Everything in Solo Attorney', 'AI Voice Outreach Agent', 'CRM integration (Clio, MyCase, etc.)', 'Multi-touch SMS + email sequences', 'Conflict check automation', 'Weekly strategy call'],
        highlight: true,
      },
    ],
    plansNote: `${OFFER.setup} ${OFFER.term}`,
    faqs: [
      {
        q: 'Is the AI compliant with attorney-client privilege and confidentiality rules?',
        a: 'Yes. All data is encrypted in transit and at rest. The AI does not store conversation content beyond the active session. We follow ABA Model Rule 1.6 guidelines for technology competence and confidentiality, and we sign a BAA or NDA upon request.',
      },
      {
        q: 'Does the AI give legal advice to potential clients?',
        a: 'No. The AI is explicitly configured to qualify and screen inquiries — not to provide legal advice. It gathers case details, checks for basic conflicts, and books consultations. All legal guidance comes from you.',
      },
      {
        q: 'How does the AI handle conflict checks?',
        a: 'The intake qualifier collects opposing party names and cross-references them against your existing client list via CRM integration. Potential conflicts are flagged before you ever speak with the prospect, so you can decline or refer immediately.',
      },
      {
        q: 'Will this work with my existing case management software?',
        a: 'Yes. We integrate with Clio, MyCase, PracticePanther, Smokeball, and most popular legal CRMs. New intake records are automatically created in your system with all collected details attached.',
      },
      {
        q: 'Is this compliant with state bar advertising rules?',
        a: 'We design all client-facing AI interactions to comply with state bar advertising and solicitation rules. The AI identifies itself as an automated assistant, never claims to be an attorney, and includes required disclaimers. We review configurations with your compliance team before launch.',
      },
      {
        q: 'What\'s the contract length?',
        a: CONTRACT_ANSWER,
      },
    ],
  },
  restaurant: {
    key: 'restaurant',
    name: 'Restaurant',
    audience: 'restaurants',
    business: 'restaurant',
    headline: 'Every table. Spoken for.',
    sub: 'Reservations, every inquiry, and your reviews, handled without adding staff.',
    phone: {
      contact: 'Alyssa B.',
      initials: 'AB',
      inbound: 'Can you cater lunch for 40 at our office next Friday?',
      reply: 'We’d love to. We can deliver at 11:30 or noon next Friday. Which works better?',
      followIn: '11:30 please',
      confirm: 'Locked in for 11:30. Lunch for 40 comes to $1,400. I’ll email the menu to confirm.',
      booked: 'Booked · Fri 11:30 AM',
      bookedDetail: 'Catering for 40 · $1,400 · on your calendar',
    },
    big: { value: '0', line: 'Calls missed mid-rush.', muted: 'Reservations and catering, always answered.' },
    tiles: [
      { title: 'Takes reservations.', line: 'Books tables and answers guest questions.', to: '/restaurant/demo/reservations', cta: 'Try it' },
      { title: 'Quotes catering fast.', line: 'Headcount and menu in, a quote out.', to: '/restaurant/demo/catering', cta: 'Build one' },
      { title: 'Guards your reviews.', line: 'Requests reviews and replies to every one.', to: '/restaurant/demo/reviews', cta: 'Try it' },
    ],
    job: { label: 'Average catering order', value: 1200 },
    plans: [
      {
        name: 'Single Location',
        price: '$500',
        for: 'For independent restaurants and cafes',
        features: ['AI Reservation & Inquiry Handler', 'Review & reputation automation', 'Automated confirmation & reminder texts', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Multi-Location',
        price: '$1,000',
        for: 'For restaurant groups with 2-10 locations',
        features: ['Everything in Single Location', 'Smart Catering Estimator', 'AI Voice Ordering Agent', 'Cross-location analytics dashboard', 'CRM integration & guest profiles', 'Weekly strategy call'],
        highlight: true,
      },
    ],
    plansNote: `${OFFER.setup} ${OFFER.term}`,
    faqs: [
      {
        q: 'Will the AI work with my existing POS and reservation system?',
        a: 'Yes. We integrate with all major POS systems (Toast, Square, Clover) and reservation platforms (OpenTable, Resy, Yelp Reservations). The AI works alongside your current tools — no rip-and-replace required.',
      },
      {
        q: 'How does the AI reduce no-shows?',
        a: 'The AI sends automated confirmation texts when a reservation is made, a reminder 24 hours before, and a same-day nudge 2 hours before the reservation. It also offers easy rescheduling links, which converts cancellations into rebookings instead of empty tables.',
      },
      {
        q: 'Can the AI handle catering quotes accurately?',
        a: 'Absolutely. The Smart Catering Estimator uses your actual menu pricing, per-head costs, and add-on options to generate branded estimates in under 60 seconds. You control the pricing tiers and the AI does the math and formatting.',
      },
      {
        q: 'What happens if a customer asks something the AI can\'t answer?',
        a: 'The AI gracefully hands off to your staff. It collects the customer\'s contact info, summarizes their question, and sends an alert so your team can follow up personally. No customer ever hits a dead end.',
      },
      {
        q: 'How long does setup take?',
        a: 'Most restaurants are live within 2 weeks. We handle the technical setup, train the AI on your menu and policies, and test everything before launch. Your staff doesn\'t need to learn any new software.',
      },
      {
        q: 'Is there a long-term contract?',
        a: CONTRACT_ANSWER,
      },
    ],
  },
  kidsplay: {
    key: 'kidsplay',
    name: 'Kids Play',
    audience: 'kids play venues',
    business: 'venue',
    headline: 'Every weekend. Booked solid.',
    sub: 'Answer every parent, book every party, and fill your venue, without extra staff.',
    phone: {
      contact: 'Megan L.',
      initials: 'ML',
      inbound: 'Hi! My son turns 6 in May. Any Saturdays open for a party?',
      reply: 'Happy early birthday! May 17 has 11 AM or 2 PM open. Which would you like?',
      followIn: '2 PM!',
      confirm: 'Booked: Sat May 17 at 2, Premium Party for 15 kids, $399. Your deposit link is on its way.',
      booked: 'Booked · Sat 2:00 PM',
      bookedDetail: 'Premium Party · $399 · on your calendar',
    },
    big: { value: '500', line: 'Parents at once, all answered.', muted: 'Saturday morning, no hold music.' },
    tiles: [
      { title: 'Books the party.', line: 'Qualifies parents and captures every detail.', to: '/kidsplay/demo/party-booker', cta: 'Try it' },
      { title: 'Prices the package.', line: 'Recommends the right party and prices it.', to: '/kidsplay/demo/packages', cta: 'Build one' },
      { title: 'Answers the phone.', line: 'Takes booking calls and confirms party slots.', to: '/kidsplay/demo/voice-booking', cta: 'Talk to it' },
    ],
    job: { label: 'Your average party', value: 450 },
    plans: [
      {
        name: 'Single Venue',
        price: '$500',
        for: 'For single-location play places',
        features: ['AI Party Booking Qualifier chatbot', 'Automated parent follow-up sequences', 'Smart package pricing widget', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Multi-Venue',
        price: '$1,000',
        for: 'For operators with 2-5 locations',
        features: ['Everything in Single Venue', 'Smart Party Package Estimator', 'AI Voice Booking Agent', 'Multi-location booking management', 'Review & reputation automation', 'Weekly strategy call'],
        highlight: true,
      },
    ],
    plansNote: `${OFFER.setup} ${OFFER.term}`,
    faqs: [
      {
        q: 'Will parents be talking to a robot?',
        a: 'The AI is designed to feel natural and helpful, not robotic. It answers questions about party packages, pricing, and availability the same way your best front desk staff would — just faster and available 24/7. Parents can always reach a human if they prefer.',
      },
      {
        q: 'How does the AI handle party bookings?',
        a: 'The AI qualifies each inquiry by asking about party size, child\'s age, preferred date, and package preferences. It provides instant pricing, checks availability, and either books directly or hands off to your staff with all the details pre-filled.',
      },
      {
        q: 'Can the AI handle our seasonal busy periods?',
        a: 'Absolutely. Unlike human staff, the AI scales instantly. Whether you get 5 inquiries or 500 on a Saturday morning, every parent gets an immediate, personalized response. No hold times, no missed calls.',
      },
      {
        q: 'What if we already have a booking system?',
        a: 'We integrate with your existing booking system. The AI chatbot sits on top of your current website and feeds qualified leads directly into your calendar or POS system. We don\'t replace what\'s working — we make it smarter.',
      },
      {
        q: 'What\'s the contract length?',
        a: CONTRACT_ANSWER,
      },
      {
        q: 'How quickly can we get started?',
        a: 'Most venues are fully set up within 2 weeks. We configure the AI with your party packages, pricing, availability, and branding. Your staff doesn\'t need to learn anything new — the AI works behind the scenes.',
      },
    ],
  },
  fitness: {
    key: 'fitness',
    name: 'Fitness',
    audience: 'gyms and studios',
    business: 'gym',
    headline: 'Turn trials into members.',
    sub: 'Convert more trials, reduce churn, and fill every class, without adding sales staff.',
    phone: {
      contact: 'Chris N.',
      initials: 'CN',
      inbound: 'Do you do free trial classes? I work late, so evenings only.',
      reply: 'We do, and your first class is free. HIIT tomorrow at 6:30 or spin at 7:15?',
      followIn: 'HIIT at 6:30',
      confirm: 'You’re in for 6:30. After the trial, class plans start at $79/mo. See you tomorrow!',
      booked: 'Booked · Wed 6:30 PM',
      bookedDetail: 'HIIT trial · free · on your calendar',
    },
    big: { value: '30s', line: 'To answer a trial inquiry.', muted: 'While they’re still motivated.' },
    tiles: [
      { title: 'Qualifies every inquiry.', line: 'Goals, schedule, and budget, before they cool off.', to: '/fitness/demo/lead-qualifier', cta: 'Try it' },
      { title: 'Matches the plan.', line: 'The right membership, priced instantly.', to: '/fitness/demo/membership', cta: 'Build one' },
      { title: 'Wins members back.', line: 'Calls lapsed members and books them back in.', to: '/fitness/demo/voice-retention', cta: 'Talk to it' },
    ],
    job: { label: 'New member, first year', value: 900 },
    plans: [
      {
        name: 'Single Studio',
        price: '$500',
        for: 'For single-location gyms and boutique studios',
        features: ['AI Lead Qualifier chatbot', 'Trial member follow-up sequences', 'Class slot fill notifications', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Multi-Location',
        price: '$1,000',
        for: 'For gym chains with 2-10 locations',
        features: ['Everything in Single Studio', 'Smart Membership Estimator', 'AI Member Retention System', 'CRM integration & lead scoring', 'Cross-location member insights', 'Weekly strategy call'],
        highlight: true,
      },
    ],
    plansNote: `${OFFER.setup} ${OFFER.term}`,
    faqs: [
      {
        q: 'Will my front desk staff need to learn new software?',
        a: 'No. The AI works alongside your existing systems. Your front desk keeps doing what they do — the AI handles after-hours inquiries, follow-ups, and retention outreach automatically. Staff only see a simple dashboard with leads and insights.',
      },
      {
        q: 'How quickly will I see more trial-to-member conversions?',
        a: 'Lead response time drops to under 30 seconds from day one. Follow-up sequences start on every trial from week one.',
      },
      {
        q: 'Does this integrate with my gym management software?',
        a: 'Yes. We integrate with popular platforms like Mindbody, Zen Planner, Glofox, and ClubReady. The AI reads your class schedules, member data, and billing info to personalize every interaction.',
      },
      {
        q: 'Can the AI handle class bookings and cancellations?',
        a: 'Absolutely. The AI can book members into classes, manage waitlists, and automatically fill cancellation slots by reaching out to waitlisted members via text or voice call — all without staff intervention.',
      },
      {
        q: 'What\'s the contract length?',
        a: CONTRACT_ANSWER,
      },
      {
        q: 'How is this different from my CRM\'s built-in automation?',
        a: 'Your CRM sends generic templates. Our AI has real conversations — it qualifies leads, answers specific questions about your classes and pricing, handles objections, and books trials. It also makes outbound voice calls to retain at-risk members, something no CRM can do.',
      },
    ],
  },
  dental: {
    key: 'dental',
    name: 'Dental',
    audience: 'dental practices',
    business: 'practice',
    headline: 'Every chair. Filled.',
    sub: 'Fill your schedule, cut no-shows, and automate intake, without burdening your front desk.',
    phone: {
      contact: 'Ana G.',
      initials: 'AG',
      inbound: 'Hi, I just moved here and need a cleaning. Are you taking new patients?',
      reply: 'Welcome! We are. I have Thursday at 8 or Monday at 3:30. Which works for you?',
      followIn: 'Thursday at 8',
      confirm: 'You’re booked Thursday at 8:00 AM. New-patient cleaning and exam is $189 before insurance.',
      booked: 'Booked · Thu 8:00 AM',
      bookedDetail: 'Cleaning + exam · $189 · on your calendar',
    },
    big: { value: '24/7', line: 'New patients, booked.', muted: 'Nights, weekends, holidays.' },
    tiles: [
      { title: 'New patients, checked in.', line: 'Collects details and routes urgent cases first.', to: '/dental/demo/intake', cta: 'Try it' },
      { title: 'Treatment, priced plainly.', line: 'Costs and options in plain language.', to: '/dental/demo/estimate', cta: 'Build one' },
      { title: 'Recall, by phone.', line: 'Reminds patients and rebooks their cleanings.', to: '/dental/demo/voice-recall', cta: 'Talk to it' },
    ],
    job: { label: 'Average patient value', value: 900 },
    plans: [
      {
        name: 'Solo Practice',
        price: '$500',
        for: 'For single-location dental practices',
        features: ['AI Patient Intake Qualifier', 'Automated recall text sequences', 'AI appointment reminder calls', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Group Practice',
        price: '$1,000',
        for: 'For multi-provider practices with 5-15 operatories',
        features: ['Everything in Solo Practice', 'Smart Treatment Estimator', 'Insurance pre-verification AI', 'PMS integration (Dentrix, Eaglesoft, Open Dental)', 'Waitlist backfill automation', 'Weekly strategy call'],
        highlight: true,
      },
    ],
    plansNote: `${OFFER.setup} ${OFFER.term}`,
    faqs: [
      {
        q: 'Is your system HIPAA-compliant?',
        a: 'Yes. All patient data is encrypted in transit and at rest. We sign a Business Associate Agreement (BAA) with every practice. Our AI never stores PHI beyond the active session unless explicitly configured with your consent.',
      },
      {
        q: 'Does it integrate with my practice management software?',
        a: 'We integrate with Dentrix, Eaglesoft, Open Dental, and most cloud-based PMS platforms via API or HL7 feeds. If you use a less common system, we\'ll evaluate compatibility during your free audit.',
      },
      {
        q: 'How long does setup take?',
        a: 'Most practices are live within 2 weeks. The AI intake qualifier and treatment estimator can be operational in as little as 5 business days. Voice recall setup takes slightly longer due to phone system integration.',
      },
      {
        q: 'Will patients know they\'re talking to AI?',
        a: 'Transparency is built in. The AI identifies itself as a digital assistant for your practice. Patients appreciate the instant response and can always request to speak with a team member.',
      },
      {
        q: 'What\'s the contract length?',
        a: CONTRACT_ANSWER,
      },
      {
        q: 'Can the AI handle insurance verification questions?',
        a: 'The AI collects insurance information from patients during intake and can answer common coverage questions based on your fee schedule. For real-time eligibility checks, we integrate with insurance verification APIs to give patients instant coverage estimates.',
      },
    ],
  },
  salon: {
    key: 'salon',
    name: 'Salon',
    audience: 'salons and spas',
    business: 'salon',
    headline: 'Every client. Rebooked.',
    sub: 'Fill your chairs, cut no-shows, and rebook every client, without extra desk work.',
    phone: {
      contact: 'Lauren T.',
      initials: 'LT',
      inbound: 'Any balayage openings this week? Mine is way overdue.',
      reply: 'We do! Maya has Friday at 10 or Saturday at 1. Which would you like?',
      followIn: 'Saturday at 1',
      confirm: 'You’re booked with Maya, Saturday at 1. Balayage starts at $180; plan on about 3 hours.',
      booked: 'Booked · Sat 1:00 PM',
      bookedDetail: 'Balayage with Maya · $180 · on your calendar',
    },
    big: { value: '11 PM', line: 'Clients still book.', muted: 'While your phone is on silent.' },
    tiles: [
      { title: 'Books the chair.', line: 'Appointments and service questions, handled in chat.', to: '/salon/demo/booking', cta: 'Try it' },
      { title: 'Prices any service.', line: 'Cut, color, or package, quoted instantly.', to: '/salon/demo/services', cta: 'Build one' },
      { title: 'Rebooks every client.', line: 'Follows up after each visit to rebook.', to: '/salon/demo/voice-rebook', cta: 'Talk to it' },
    ],
    job: { label: 'Average client, per year', value: 600 },
    plans: [
      {
        name: 'Solo Stylist',
        price: '$500',
        for: 'For independent stylists and solo chairs',
        features: ['AI Booking Assistant chatbot', 'Automated rebooking reminders', 'No-show reduction system', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Salon',
        price: '$1,000',
        for: 'For salons with 3-10 stylists',
        features: ['Everything in Solo Stylist', 'Smart Service & Package Estimator', 'Retail product recommendation engine', 'Client retention scoring & alerts', 'AI voice outreach for lapsed clients', 'Weekly strategy call'],
        highlight: true,
      },
    ],
    plansNote: `${OFFER.setup} ${OFFER.term}`,
    faqs: [
      {
        q: 'Will my stylists need to learn new software?',
        a: 'No. The AI works behind the scenes with your existing booking system. Stylists keep doing what they do best — the AI handles appointment reminders, rebooking, and client follow-ups automatically.',
      },
      {
        q: 'How quickly will I see fewer no-shows?',
        a: 'Reminders and waitlist fills start the day it goes live. The AI sends smart reminders, offers easy rescheduling, and fills cancelled slots from the waitlist automatically.',
      },
      {
        q: 'Does it work with my booking system?',
        a: 'Yes. We integrate with all major salon booking platforms including Vagaro, Fresha, Booker, Boulevard, and Square Appointments. If you use a different system, we can usually build a custom integration.',
      },
      {
        q: 'Can the AI recommend services and products?',
        a: 'Absolutely. The AI analyzes each client\'s service history and preferences to suggest relevant add-ons, treatments, and retail products at the perfect moment — during booking, after their appointment, or via follow-up messages.',
      },
      {
        q: 'What\'s the contract length?',
        a: CONTRACT_ANSWER,
      },
      {
        q: 'How is this different from my booking platform\'s built-in reminders?',
        a: 'Built-in reminders send generic messages. Our AI personalizes every touchpoint — it knows which clients tend to cancel, which ones haven\'t rebooked, and what services to recommend. It also handles voice outreach, not just text, and actively fills gaps in your schedule.',
      },
    ],
  },
  autorepair: {
    key: 'autorepair',
    name: 'Auto Repair',
    audience: 'auto shops',
    business: 'shop',
    headline: 'Keep every bay busy.',
    sub: 'Transparent estimates, every inquiry captured, and customers who come back.',
    phone: {
      contact: 'Ray H.',
      initials: 'RH',
      inbound: 'My brakes are grinding pretty bad. Can you get me in tomorrow?',
      reply: 'Let’s get you in fast. I have a 7:30 AM drop-off or 1 PM. Which works?',
      followIn: '7:30 drop-off',
      confirm: 'Booked for 7:30. Front pads usually run $150–$400; we’ll call with the exact quote first.',
      booked: 'Booked · Wed 7:30 AM',
      bookedDetail: 'Brake inspection · $150–$400 · on your calendar',
    },
    big: { value: '3×', line: 'Follow-ups on every declined repair.', muted: 'At 7, 30 and 60 days.' },
    tiles: [
      { title: 'A service advisor, always on.', line: 'Triages repairs and captures vehicle details.', to: '/autorepair/demo/advisor', cta: 'Try it' },
      { title: 'Estimates in seconds.', line: 'A fair range for common repairs.', to: '/autorepair/demo/estimate', cta: 'Build one' },
      { title: 'Calls when service is due.', line: 'Reminders and overdue maintenance, by voice.', to: '/autorepair/demo/voice-reminder', cta: 'Talk to it' },
    ],
    job: { label: 'Your average repair order', value: 600 },
    plans: [
      {
        name: 'Single Shop',
        price: '$500',
        for: 'For independent shops and single-bay operations',
        features: ['AI Service Advisor chatbot', 'Review & reputation automation', 'Basic declined-service follow-up', 'Monthly performance report', 'Email support'],
      },
      {
        name: 'Multi-Bay',
        price: '$1,000',
        for: 'For multi-bay shops and growing service centers',
        features: ['Everything in Single Shop', 'Transparent Estimate Generator', 'Advanced declined-service recovery (7/30/60 day)', 'Shop management system integration', 'AI voice service reminders', 'Weekly strategy call'],
        highlight: true,
      },
    ],
    plansNote: `${OFFER.setup} ${OFFER.term}`,
    faqs: [
      {
        q: 'Will my service advisors need to learn new software?',
        a: 'No. The AI works alongside your existing shop management system. Service advisors keep doing what they do — the AI handles after-hours inquiries, follow-ups, and review requests automatically. No training required.',
      },
      {
        q: 'How does the AI estimate compare to my shop rates?',
        a: 'The AI uses your actual labor rates, parts markup, and service pricing. Estimates are branded to your shop and match what your service advisors would quote. You control the pricing — the AI just delivers it faster.',
      },
      {
        q: 'Can it integrate with my shop management software?',
        a: 'Yes. We integrate with major shop management systems including Mitchell, ShopWare, Tekmetric, and dealer DMS platforms. Customer data and repair orders sync automatically.',
      },
      {
        q: 'How does the declined-service follow-up work?',
        a: 'When a customer declines a recommended service, the AI sends a personalized follow-up via text at 7, 30, and 60 days with a reminder about the recommended repair, why it matters for safety, and an easy link to schedule.',
      },
      {
        q: 'What\'s the contract length?',
        a: CONTRACT_ANSWER,
      },
      {
        q: 'What makes this different from a CRM or marketing tool?',
        a: 'We build actual AI systems — not templates or drip campaigns. The AI understands automotive repair, can answer technical questions, generate accurate estimates, and have natural voice conversations with your customers. It\'s a service advisor that never sleeps.',
      },
    ],
  },
};

// The page-level FAQPage JSON-LD, built from the same answers the page shows, so the two can't drift.
export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
