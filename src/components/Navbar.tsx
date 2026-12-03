import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Phone, X, Download, Share2 } from 'lucide-react';
import { trackCTAClick } from '@/utils/analytics';
import AppLauncher from '@/components/AppLauncher';
import Mark from '@/v3/Mark';
import { openTry } from '@/v3/TrySheet';
import { CtaFace } from '@/v3/Cta';
import { CALENDLY, VERTICALS } from '@/v3/verticals';
import { install, share, isStandalone } from '@/v3/pwa';
import { showIosSteps } from '@/v3/PwaBar';
import { useFold } from '@/v3/fold';
import { isCTOHost } from '@/utils/hostVariant';
import Aurora from '@/v3/Aurora';

interface NavbarProps {
  /** kept for the pages that pass it; every page is on the night deck now */
  darkHero?: boolean;
}

// v3 header (the beta overhaul): one hairline bar on the polar night, after mutaafaziz.com's
// Mission Control. Desktop: Demos (a panel of every industry + "try it on your company"),
// Industries, Pricing, Fractional CTO, Blog, the ⌘K app launcher and Book a call. Phones: the
// mark, the launcher and a full-screen menu; the bottom dock (src/v3/MobileDock.tsx) carries the
// rest. On the Duo open it keeps to the right page's edge.
const Navbar: React.FC<NavbarProps> = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [demos, setDemos] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { form } = useFold();
  const cto = React.useMemo(() => isCTOHost(), []);
  // on the Duo open the header lives on one page: the compact layout, whatever the window width
  const compact = form === 'open';
  const wide = compact ? 'hidden' : 'hidden items-center lg:flex';
  const narrow = compact ? '' : 'lg:hidden';

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    const out = (e: MouseEvent) => { if (panel.current && !panel.current.contains(e.target as Node)) setDemos(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDemos(false); setMenu(false); } };
    document.addEventListener('mousedown', out);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('keydown', esc); };
  }, []);

  useEffect(() => { setMenu(false); setDemos(false); }, [pathname]);
  useEffect(() => {
    if (!menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [menu]);

  const toSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenu(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else navigate(`/#${id}`);
  };

  const link = 'k-bar-link';
  const doInstall = async () => { const r = await install(); if (r === 'ios') showIosSteps(); };
  const here = (to: string) => (pathname === to ? 'page' : undefined);

  return (
    <header
      className="v3-header pointer-events-none fixed left-0 right-0 z-50 px-3 md:px-5"
      style={{ top: 'var(--dca-banner-offset, 0px)', left: form === 'open' ? 'calc(var(--v3-hinge-l) + var(--v3-hinge-w))' : undefined }}
    >
      <div className="k-bar pointer-events-auto" data-scrolled={scrolled || menu ? '' : undefined}>
        <Link to="/" className="group flex items-center gap-2.5 rounded-full pr-2 text-[#1d1d1f]" aria-label="DigitalCraft AI, home">
          <span className="k-bar-tile transition-transform duration-300 group-hover:rotate-[-8deg]"><Mark size={30} cto={cto} night /></span>
          <span className="text-[17px] font-semibold tracking-[-0.02em]">
            DigitalCraft{cto ? <span className="ml-1.5 text-[var(--v3-copper-ink)]">CTO</span> : <span className="ml-1 font-medium text-aurora">AI</span>}
          </span>
        </Link>

        {cto ? (
          <nav className={wide} aria-label="Main">
            <a href="#outcomes" onClick={toSection('outcomes')} className={link}>Outcomes</a>
            <a href="#mandate" onClick={toSection('mandate')} className={link}>Mandate</a>
            <Link to="/case-studies" className={link} aria-current={here('/case-studies')}>Case studies</Link>
            <a href="https://digitalcraftai.com" className={link}>The company <ArrowUpRight size={13} className="opacity-60" /></a>
          </nav>
        ) : (
        <nav className={wide} aria-label="Main">
          <div ref={panel} className="relative">
            <button
              className={link}
              aria-expanded={demos}
              aria-haspopup="true"
              onClick={() => setDemos((o) => !o)}
            >
              Demos <ChevronDown size={15} className={`transition-transform ${demos ? 'rotate-180' : ''}`} />
            </button>
            {demos && (
              <div className="absolute left-1/2 top-full mt-4 w-[700px] -translate-x-1/2 overflow-hidden rounded-[24px] bg-white shadow-[0_40px_100px_-30px_rgba(18,24,28,0.35)] ring-1 ring-black/5 animate-fade-in">
                <div className="grid grid-cols-[1fr_1.55fr]">
                  <div className="relative isolate flex flex-col justify-between overflow-hidden bg-[#06110d] p-6 text-white">
                    <Aurora tone="dark" className="-z-10" motes={80} />
                    <div>
                      <div className="mb-3 flex items-center gap-2 text-[13px] font-medium text-[#7BE3C3]"><span className="h-2 w-2 rounded-full bg-[#7BE3C3]" /> Live</div>
                      <p className="mb-5 text-[19px] font-semibold leading-snug">Every demo, answering as <span className="v3-serif italic text-[#7BE3C3]">your</span> company.</p>
                    </div>
                    <div className="space-y-2">
                      <button onClick={() => { setDemos(false); openTry(); }} className="k-cta w-full"><CtaFace size={16}>Try it on my company</CtaFace></button>
                      <Link to="/demos" className="k-pill w-full !min-h-[44px] bg-white/10 text-[15px] text-white hover:bg-white/20">All live demos</Link>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 content-start gap-1 p-3">
                    {VERTICALS.map((v) => (
                      <Link key={v.key} to={v.hub} className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[15px] text-[#424245] transition-colors hover:bg-[#f5f5f7] hover:text-[#1d1d1f]">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f5f5f7]"><v.icon size={15} aria-hidden className="text-aurora" /></span>
                        <span className="truncate">{v.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          <Link to="/industries" className={link} aria-current={here('/industries')}>Industries</Link>
          <a href="/#pricing" onClick={toSection('pricing')} className={link}>Pricing</a>
          <a href="https://cto.digitalcraftai.com" className={link} onClick={() => trackCTAClick('fractional_cto_nav', 'navbar')}>
            Fractional CTO <ArrowUpRight size={13} className="opacity-60" />
          </a>
          <Link to="/blog" className={link} aria-current={here('/blog')}>Blog</Link>
        </nav>
        )}

        <div className="flex items-center gap-1">
          <AppLauncher site={cto ? 'cto' : 'root'} className="h-10 w-10 rounded-full text-gray-700 hover:bg-black/5 hover:text-gray-900" />
          {cto ? (
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="k-cta k-cta-sm k-cta-copper !hidden md:!inline-flex" onClick={() => trackCTAClick('book_a_call', 'navbar_cto')}>
              <CtaFace size={15}>Book a call</CtaFace>
            </a>
          ) : (
            <>
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className={`${link} !hidden xl:!inline-flex`} onClick={() => trackCTAClick('book_a_call', 'navbar')}>
                <Phone size={14} aria-hidden /> Book a call
              </a>
              <button type="button" onClick={() => { trackCTAClick('v3_try', 'navbar'); openTry(); }} className="k-cta k-cta-sm !hidden md:!inline-flex">
                <CtaFace size={15}>Build my demo</CtaFace>
              </button>
            </>
          )}
          <button
            onClick={() => setMenu((m) => !m)}
            className={`grid h-11 w-11 place-items-center rounded-full text-gray-800 hover:bg-black/5 ${narrow}`}
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
          >
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* phones and tablets: a full-screen menu on the night */}
      {/* a portal: the header's backdrop-filter would otherwise trap this fixed panel inside it */}
      {menu && createPortal(
        <div className={`fixed inset-x-0 bottom-0 top-0 z-[49] overflow-y-auto bg-night pt-[calc(84px+var(--dca-banner-offset,0px))] px-4 pb-[calc(var(--v3-dock-h,0px)+24px)] ${narrow}`} style={{ left: form === 'open' ? 'calc(var(--v3-hinge-l) + var(--v3-hinge-w))' : 0 }}>
          {cto ? (
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="k-cta k-cta-copper mb-6 !min-h-[54px] w-full"><CtaFace>Book a discovery call</CtaFace></a>
          ) : (
          <button onClick={() => { setMenu(false); openTry(); }} className="k-cta mb-6 !min-h-[54px] w-full">
            <CtaFace>Try it on my company</CtaFace>
          </button>
          )}
          {!cto && <>
          <h2 className="mb-3 text-[15px] font-semibold text-[#6e6e73]">Industries</h2>
          <div className="mb-8 grid grid-cols-2 gap-2">
            {VERTICALS.map((v) => (
              <Link key={v.key} to={v.path} className="flex min-h-[52px] items-center gap-3 rounded-2xl bg-[#f5f5f7] px-3.5 text-[15px] font-medium text-[#1d1d1f] active:bg-[#ececf0]">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white"><v.icon size={15} aria-hidden className="text-aurora" /></span>
                <span className="truncate">{v.short}</span>
              </Link>
            ))}
          </div>
          </>}
          <nav className="mb-8 divide-y divide-night-hair border-y border-night-hair" aria-label="Menu">
            {(cto ? [
              { to: '#outcomes', label: 'Outcomes', section: 'outcomes' },
              { to: '#mandate', label: 'The mandate', section: 'mandate' },
              { to: '/case-studies', label: 'Case studies' },
              { to: 'https://digitalcraftai.com', label: 'The company', ext: true },
            ] : [
              { to: '/demos', label: 'All live demos' },
              { to: '/#pricing', label: 'Pricing', section: 'pricing' },
              { to: 'https://cto.digitalcraftai.com', label: 'Fractional CTO', ext: true },
              { to: '/blog', label: 'Blog' },
              { to: '/quiz', label: 'AI readiness quiz' },
              { to: '/#contact', label: 'Contact', section: 'contact' },
            ] as { to: string; label: string; section?: string; ext?: boolean }[]).map((l) =>
              l.section ? (
                <a key={l.label} href={l.to} onClick={toSection(l.section)} className="flex min-h-[56px] items-center justify-between text-xl text-gray-900">{l.label} <ArrowRight size={18} className="text-gray-500" /></a>
              ) : l.ext ? (
                <a key={l.label} href={l.to} className="flex min-h-[56px] items-center justify-between text-xl text-gray-900">{l.label} <ArrowUpRight size={18} className="text-gray-500" /></a>
              ) : (
                <Link key={l.label} to={l.to} className="flex min-h-[56px] items-center justify-between text-xl text-gray-900">{l.label} <ArrowRight size={18} className="text-gray-500" /></Link>
              ),
            )}
          </nav>
          <div className="grid grid-cols-2 gap-2">
            {!isStandalone() && (
              <button onClick={doInstall} className="v3-btn v3-btn-ghost text-sm"><Download size={16} /> Install app</button>
            )}
            <button onClick={() => share()} className="v3-btn v3-btn-ghost text-sm"><Share2 size={16} /> Share</button>
          </div>
        </div>,
        document.body,
      )}
    </header>
  );
};

export default Navbar;
