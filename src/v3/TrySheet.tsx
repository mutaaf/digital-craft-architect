import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, X, Globe } from 'lucide-react';
import { VERTICALS, domainOf, tryUrl } from './verticals';
import { useFold } from './fold';
import Aurora from './Aurora';
import { trackCTAClick } from '@/utils/analytics';

// "Try it on your company": a website and an industry, then that industry's demo hub runs every
// demo personalized to the company (the hubs read ?site=). Opened from anywhere with openTry():
// the phone dock's centre key, the landing, the app's "Try it" shortcut, and links shared into
// the installed app. On the Duo open it's a two-page spread with nothing on the hinge.

const EVENT = 'v3:try';
export function openTry(detail: { site?: string | null; vertical?: string } = {}) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail }));
}

const LAST = 'dc_v3_try_vertical';

const TrySheet: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [site, setSite] = useState('');
  const [vertical, setVertical] = useState<string>(() => { try { return localStorage.getItem(LAST) || 'construction'; } catch { return 'construction'; } });
  const [touched, setTouched] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { form } = useFold();

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ site?: string | null; vertical?: string }>).detail || {};
      if (d.site) setSite(d.site);
      if (d.vertical) setVertical(d.vertical);
      setTouched(false);
      setOpen(true);
      trackCTAClick('v3_try_open', 'try_sheet');
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', key);
    // phones don't auto-focus (the keyboard would cover the industries); everything else does
    if (form !== 'phone') window.setTimeout(() => input.current?.focus(), 60);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', key); };
  }, [open, form]);

  if (!open) return null;
  const domain = domainOf(site);
  const bad = touched && site.trim() !== '' && !domain;

  const go = (e?: React.FormEvent) => {
    e?.preventDefault();
    setTouched(true);
    if (site.trim() && !domain) return;
    try { localStorage.setItem(LAST, vertical); } catch { /* storage blocked */ }
    trackCTAClick('v3_try_go', domain ? `site:${vertical}` : `nosite:${vertical}`);
    setOpen(false);
    navigate(tryUrl(vertical, domain));
  };

  const spread = form === 'open';
  return createPortal(
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-labelledby="v3-try-title">
      <button aria-label="Close" className="absolute inset-0 h-full w-full cursor-default bg-black/50 backdrop-blur-md" onClick={() => setOpen(false)} />
      <div
        className={
          spread
            ? 'absolute inset-y-0 right-0 flex'
            : 'absolute inset-x-0 bottom-0 md:inset-auto md:left-1/2 md:top-1/2 md:w-[600px] md:-translate-x-1/2 md:-translate-y-1/2'
        }
        style={spread ? { left: 0 } : undefined}
      >
        {spread && (
          // the left page: what happens, so the right page can be all form
          <div className="hidden flex-col justify-end p-10 text-gray-700 sm:flex" style={{ width: 'var(--v3-hinge-l)', marginRight: 'var(--v3-hinge-w)' }}>
            <div className="mb-4 text-[15px] font-semibold text-aurora">How it works</div>
            <ol className="space-y-4 text-lg">
              <li><span className="v3-mono text-aurora">01</span> We read your website.</li>
              <li><span className="v3-mono text-aurora">02</span> The AI learns your services, tone and area.</li>
              <li><span className="v3-mono text-aurora">03</span> Every demo answers as your company.</li>
            </ol>
          </div>
        )}
        <form
          onSubmit={go}
          className={`relative overflow-hidden bg-white shadow-[0_40px_120px_-40px_rgba(0,0,0,0.55)] ${spread ? 'flex-1 overflow-y-auto' : 'max-h-[92vh] overflow-y-auto rounded-t-[28px] md:rounded-[28px]'}`}
        >
          {/* the header: a window onto the aurora */}
          <div className="relative isolate overflow-hidden bg-[#06110d] px-6 pb-7 pt-5 text-white md:px-8 md:pb-8 md:pt-7">
            <Aurora tone="dark" className="-z-10" motes={140} />
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/30 md:hidden" aria-hidden />
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-h-[28px] items-center gap-2 text-[13px] font-medium text-[#7BE3C3]">
                <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping rounded-full bg-[#7BE3C3] opacity-60" /><span className="relative h-2 w-2 rounded-full bg-[#7BE3C3]" /></span>
                Live, personalized
              </div>
              <button type="button" onClick={() => setOpen(false)} className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white" aria-label="Close">
                <X size={20} aria-hidden />
              </button>
            </div>
            <h2 id="v3-try-title" className="mt-3 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[34px]">
              Watch it work on <span className="v3-serif italic text-[#7BE3C3]">your</span> company.
            </h2>
            <p className="mt-2 max-w-[42ch] text-[16px] leading-snug text-[#b8c7c0]">Give us your website. Every demo answers as your business, in about twenty seconds.</p>
          </div>

          <div className="px-6 pb-[calc(24px+env(safe-area-inset-bottom))] pt-6 md:px-8 md:pb-8">
            <label htmlFor="v3-try-site" className="mb-2 block text-[14px] font-semibold text-[#1d1d1f]">Your website</label>
            <div className="relative">
              <Globe size={18} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#86868b]" />
              <input
                id="v3-try-site"
                ref={input}
                className="v3-input !min-h-[52px] !rounded-full !pl-11 !pr-5 !text-[17px]"
                inputMode="url"
                autoComplete="url"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="yourcompany.com"
                value={site}
                onChange={(e) => setSite(e.target.value)}
                onBlur={() => setTouched(true)}
                aria-invalid={bad}
                aria-describedby="v3-try-hint"
              />
            </div>
            <p id="v3-try-hint" className={`mb-5 mt-2 min-h-[20px] pl-4 text-[14px] ${bad ? 'text-[#b25000]' : 'text-[#6e6e73]'}`}>
              {bad ? 'That doesn’t look like a website. Try something like acmeroofing.com.' : domain ? `We’ll read ${domain}.` : 'No site handy? Leave it empty and try ours.'}
            </p>

            <fieldset>
              <legend className="mb-2 text-[14px] font-semibold text-[#1d1d1f]">Your industry</legend>
              <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {VERTICALS.map((v) => {
                  const on = vertical === v.key;
                  return (
                    <button
                      key={v.key}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setVertical(v.key)}
                      className={`flex h-11 items-center gap-2.5 rounded-full border px-3.5 text-left text-[15px] transition ${on ? 'border-aurora bg-[var(--v3-aurora-wash)] font-medium text-[#1d1d1f] ring-1 ring-aurora' : 'border-[#d2d2d7] text-[#424245] hover:border-[#86868b]'}`}
                    >
                      <span className="grid h-5 w-5 shrink-0 place-items-center"><v.icon size={16} aria-hidden className={on ? 'text-aurora' : 'text-[#86868b]'} /></span>
                      <span className="truncate leading-none">{v.short}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <button type="submit" className="k-pill k-pill-brand w-full">
              <span className="truncate">{domain ? `Run the demos on ${domain}` : 'Run the demos'}</span> <ArrowRight size={18} aria-hidden className="shrink-0" />
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
};

export default TrySheet;
