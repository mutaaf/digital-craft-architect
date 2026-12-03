// The overhaul runs at beta.digitalcraftai.com (root) and cto-beta.digitalcraftai.com (CTO), both
// served from the `beta` branch, while digitalcraftai.com stays on main. `?beta` fakes it anywhere.
export const BETA_HOSTS = ['beta.digitalcraftai.com', 'cto-beta.digitalcraftai.com'] as const;

export const isBetaHost = (): boolean => {
  if (typeof window === 'undefined') return false;
  const h = window.location.hostname;
  return (BETA_HOSTS as readonly string[]).includes(h) || /[?&]beta\b/.test(window.location.search);
};

// The site as it was before the v3 redesign went live (2026-12-03), frozen on the `classic` branch at
// classic.digitalcraftai.com / cto-classic.digitalcraftai.com (noindex). `?classic` on any page of the
// live site redirects there (vercel.json), and classic pages carry a pill back to the same page here.
export const classicUrl = (): string => {
  if (typeof window === 'undefined') return 'https://classic.digitalcraftai.com';
  const cto = window.location.hostname.startsWith('cto');
  return `https://${cto ? 'cto-' : ''}classic.digitalcraftai.com${window.location.pathname}`;
};
