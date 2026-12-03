import React from 'react';
import { trackCTAClick } from '@/utils/analytics';
import { OFFER, usd } from '@/data/offer';
import { CALENDLY } from './verticals';

/** The third way to pay: no fixed fee, a share of the savings (the share is agreed on the call). */
export const ShareCard: React.FC<{ where: string }> = ({ where }) => (
  <div className="flex flex-col rounded-[28px] bg-[#f5f5f7] p-8 text-left ring-1 ring-inset ring-[#d2d2d7] md:p-10">
    <div className="mb-1 text-[15px] font-semibold text-aurora">Or</div>
    <h3 className="text-[24px] font-semibold tracking-[-0.02em]">{OFFER.share.name}</h3>
    <p className="mb-6 text-[15px] text-[#6e6e73]">{OFFER.share.for}</p>
    <div className="mb-6">
      <span className="text-[40px] font-semibold leading-none tracking-[-0.04em]">{OFFER.share.price}</span>
      <span className="mt-1 block text-[15px] text-[#86868b]">{OFFER.share.unit}</span>
    </div>
    <ul className="mb-8 space-y-2.5 text-[15px] text-[#424245]">
      {OFFER.share.features.map((f) => <li key={f}>{f}</li>)}
    </ul>
    <a href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={() => trackCTAClick('tier_share', where)} className="k-pill k-pill-dark mt-auto">Talk about a share</a>
  </div>
);

const CORE = ['One automation: answering, quoting, booking, or follow-up', 'Set up and run for you', 'Monthly results report', 'Fixes and changes included'];
const FULL = ['Everything in Core', 'Chat, voice, quotes, reviews, and follow-ups', 'Tuned every month as you grow', 'Priority support'];

/** The home page's plans: the two retainers and the share of savings. */
export const OfferCards: React.FC<{ where: string }> = ({ where }) => (
  <div className="grid gap-4 text-left md:grid-cols-3 md:gap-5">
    {([[OFFER.core, CORE, false], [OFFER.full, FULL, true]] as const).map(([p, features, hi]) => (
      <div key={p.name} className={`flex flex-col rounded-[28px] p-8 md:p-10 ${hi ? 'bg-[#1d1d1f] text-white' : 'bg-white'}`}>
        <div className={`mb-1 text-[15px] font-semibold ${hi ? 'text-[#7BE3C3]' : 'text-aurora'}`}>{hi ? 'Most popular' : ' '}</div>
        <h3 className="text-[24px] font-semibold tracking-[-0.02em]">{p.name}</h3>
        <p className={`mb-6 text-[15px] ${hi ? 'text-[#a1a1a6]' : 'text-[#6e6e73]'}`}>{p.for}</p>
        <div className="mb-6">
          <span className="v3-num text-[48px] font-semibold leading-none tracking-[-0.045em]">{usd(p.price)}</span>
          <span className={hi ? 'text-[#a1a1a6]' : 'text-[#86868b]'}>/mo</span>
        </div>
        <ul className={`mb-8 space-y-2.5 text-[15px] ${hi ? 'text-[#d2d2d7]' : 'text-[#424245]'}`}>
          {features.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <a href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={() => trackCTAClick(`tier_${p.name.toLowerCase()}`, where)} className={`k-pill mt-auto ${hi ? 'bg-white text-[#1d1d1f] hover:bg-[#f5f5f7]' : 'k-pill-dark'}`}>Start with {p.name}</a>
      </div>
    ))}
    <ShareCard where={where} />
  </div>
);
