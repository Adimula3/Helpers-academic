import Link from 'next/link';
import Logo from './Logo';
import Icon from './Icons';
import { site, footerNav, whatsappLink } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-200">
      {/* Top CTA band */}
      <div className="border-b border-white/10">
        <div className="container-wide flex flex-col items-center gap-6 py-12 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Ready to move your work forward?
            </h3>
            <p className="mt-2 max-w-xl text-ink-300">
              Get a free, no-obligation quote in seconds or talk to a specialist on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/#quote" className="btn-gold">
              Get Free Quote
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
        </div>
      </div>

      {/* Main footer */}
      <div className="container-wide grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo variant="light" />
          <p className="mt-5 text-sm leading-relaxed text-ink-300">
            {site.name} is a professional academic support consultancy. We provide research
            guidance, coaching, proofreading, editing and referencing support to help students
            learn, improve and succeed ethically.
          </p>
          <div className="mt-6 space-y-2.5 text-sm">
            <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 text-ink-300 transition-colors hover:text-white">
              <Icon name="mail" className="h-4 w-4 text-brand-300" />
              {site.email}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-ink-300 transition-colors hover:text-white">
              <Icon name="whatsapp" className="h-4 w-4 text-[#25D366]" />
              {site.whatsappDisplay}
            </a>
            <p className="flex items-center gap-2.5 text-ink-300">
              <Icon name="pin" className="h-4 w-4 text-brand-300" />
              {site.location}
            </p>
          </div>
        </div>

        {Object.entries(footerNav).map(([group, links]) => (
          <div key={group}>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/90">
              {group}
            </h4>
            <ul className="mt-4 space-y-3">
              {links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Integrity strip */}
      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col gap-4 py-6 text-xs text-ink-400 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. All rights reserved. {site.tagline}.
          </p>
          <p className="flex items-center gap-2">
            <Icon name="integrity" className="h-4 w-4 text-brand-300" />
            We provide academic support &amp; guidance not work to be submitted as your own.
          </p>
        </div>
      </div>
    </footer>
  );
}
