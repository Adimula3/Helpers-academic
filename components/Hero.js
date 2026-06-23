import Link from 'next/link';
import Icon from './Icons';
import QuoteCalculator from './QuoteCalculator';
import StarRating from './StarRating';
import { reviewStats } from '@/config/testimonials';
import { trustBadges } from '@/config/content';

export default function Hero() {
  return (
    <section id="quote" className="relative overflow-hidden bg-mesh pt-28 lg:pt-32">
      {/* faint grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      <div className="container-wide relative grid items-start gap-12 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24">
        {/* Left: messaging */}
        <div className="flex flex-col pt-4 lg:pt-8">
          <div className="animate-fade-up">
            <span className="eyebrow">
              <Icon name="sparkles" className="h-3.5 w-3.5" />
              Trusted academic support consultancy
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink-900 text-balance animate-fade-up [animation-delay:80ms] sm:text-5xl lg:text-[3.6rem]">
            Expert academic{' '}
            <span className="relative whitespace-nowrap">
              <span className="text-gradient">research &amp; writing</span>
              <svg className="absolute -bottom-2 left-0 h-3 w-full text-brand-300" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 9c60-6 130-6 296-3" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{' '}
            support, the right way.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500 animate-fade-up [animation-delay:160ms]">
            From assignments and dissertations to proofreading and referencing Helpers gives you
            guidance, structure and feedback from subject specialists. You stay the author; we help
            you do your best work.
          </p>

          {/* Trust badges */}
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 animate-fade-up [animation-delay:240ms]">
            {trustBadges.map((b) => (
              <li key={b.label} className="flex items-center gap-1.5 text-sm font-semibold text-ink-700">
                <Icon name={b.icon} className="h-4 w-4 text-sage-600" strokeWidth={2.2} />
                {b.label}
              </li>
            ))}
          </ul>

          {/* Social proof */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 animate-fade-up [animation-delay:320ms]">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {['AO', 'JW', 'PS', 'DK'].map((init, i) => (
                  <span
                    key={init}
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white ring-2 ring-white ${
                      ['bg-brand-500', 'bg-gold-500', 'bg-sage-600', 'bg-ink-700'][i]
                    }`}
                  >
                    {init}
                  </span>
                ))}
              </div>
              <div>
                <StarRating value={reviewStats.averageRating} />
                <p className="text-xs font-medium text-ink-500">
                  <span className="font-bold text-ink-800">{reviewStats.averageRating}/5</span> from{' '}
                  {reviewStats.totalReviews.toLocaleString()}+ students
                </p>
              </div>
            </div>
            <Link href="/services" className="link-underline inline-flex items-center gap-1.5 text-sm">
              Explore our services
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Right: the calculator */}
        <div className="relative animate-scale-in [animation-delay:200ms] lg:pt-2">
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-200/40 via-transparent to-gold-200/30 blur-2xl" />
          <QuoteCalculator variant="hero" />
        </div>
      </div>
    </section>
  );
}
