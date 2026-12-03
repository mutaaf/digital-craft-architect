import { CALENDLY } from '@/v3/verticals';

// The DigitalCraft AI offer, in one place (owner, 2026-12-03): we set up the AI automations, then it's a
// retainer: $500 or $1,000 a month, or a share of what we save you. Setup is included in the first month;
// 90-day minimum, then month to month. The share is agreed on the call, so no percentage is published.
// Every page that shows a price (home, industry pages, savings calculator, FAQs, compare pages) reads this.

export const OFFER = {
  core: { name: 'Core', price: 500, for: 'One automation, set up and run for you' },
  full: { name: 'Full', price: 1000, for: 'Every automation your business needs' },
  share: {
    name: 'Pay from results',
    price: 'A share',
    unit: 'of what we save you',
    for: 'No fixed fee. Agreed up front, paid from the savings',
    features: ['Same setup, included', 'We measure the savings with you', 'You pay a share of what we save', 'Nothing saved, nothing owed'],
  },
  setup: 'Setup included in your first month.',
  term: '90-day minimum, then month to month.',
} as const;

export const usd = (n: number) => '$' + n.toLocaleString('en-US');

/** One line for FAQs, the pricing lead, and chat answers. */
export const OFFER_LINE = `We set up your AI automations, then keep them running for ${usd(OFFER.core.price)} or ${usd(OFFER.full.price)} a month, or for a share of what we save you. ${OFFER.setup} ${OFFER.term}`;

export const CONTRACT_ANSWER = `${OFFER.term.replace(/\.$/, '')}. Setup is included in your first month, and after 90 days you can cancel any month. Prefer not to pay a fixed fee? We can take a share of what we save you instead, agreed up front.`;

/** schema.org offers for the JSON-LD on pages that show the plans. */
export const offerSchema = () => [OFFER.core, OFFER.full].map((p) => ({
  '@type': 'Offer', name: p.name, description: p.for, price: String(p.price), priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: CALENDLY,
  priceSpecification: { '@type': 'UnitPriceSpecification', price: String(p.price), priceCurrency: 'USD', unitText: 'MONTH' },
}));
