import Link from 'next/link';
import { site } from '@/config/site';

// Brand logo: a graduation-cap mark + the wordmark "Helpers".
// `variant` controls colour for light vs dark backgrounds.
export default function Logo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light';
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-[0_6px_16px_-6px_rgba(39,77,233,0.7)] transition-transform duration-300 group-hover:-translate-y-0.5">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c0 1 2.5 3 6 3s6-2 6-3v-5" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold-400 ring-2 ring-white" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-xl font-extrabold tracking-tight ${
            isLight ? 'text-white' : 'text-ink-900'
          }`}
        >
          {site.name}
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] ${
            isLight ? 'text-brand-100/80' : 'text-brand-600'
          }`}
        >
          Academic Support
        </span>
      </span>
    </Link>
  );
}
