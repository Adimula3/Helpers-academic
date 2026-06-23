import Link from 'next/link';
import Icon from './Icons';
import Reveal from './Reveal';
import { whatsappLink } from '@/config/site';

// Bold conversion band used near the bottom of pages.
export default function CTASection({
  title = 'Get your free quote in under a minute',
  subtitle = 'No commitment, no pressure just a clear estimate and a friendly consultation to see how we can help.',
  primaryLabel = 'Get Free Quote',
  primaryHref = '/#quote',
}) {
  return (
    <section className="container-wide py-16 sm:py-20">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink-mesh px-6 py-14 text-center shadow-lift sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-[size:40px_40px] opacity-[0.15]" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-gold-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-2xl">
          <span className="eyebrow border-white/15 bg-white/10 text-brand-100">
            <Icon name="sparkles" className="h-3.5 w-3.5" />
            Start today
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-200">{subtitle}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href={primaryHref} className="btn-gold">
              {primaryLabel}
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              WhatsApp Chat
            </a>
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-ink-300">
            <Icon name="lock" className="h-4 w-4" />
            Confidential · Secure · No obligation
          </p>
        </div>
      </Reveal>
    </section>
  );
}
