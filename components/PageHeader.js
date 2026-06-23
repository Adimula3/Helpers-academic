import Link from 'next/link';
import Icon from './Icons';

// Reusable inner-page hero band with breadcrumb.
export default function PageHeader({ eyebrow, title, subtitle, breadcrumb = [] }) {
  return (
    <section className="relative overflow-hidden bg-ink-mesh pt-28 lg:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-[size:44px_44px] opacity-[0.12]" />
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="container-wide relative pb-14 lg:pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-300">
            <li>
              <Link href="/" className="transition-colors hover:text-white">Home</Link>
            </li>
            {breadcrumb.map((crumb) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                <Icon name="arrow" className="h-3.5 w-3.5 text-ink-400" />
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-white">{crumb.label}</Link>
                ) : (
                  <span className="font-medium text-white">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {eyebrow && (
          <span className="eyebrow border-white/15 bg-white/10 text-brand-100">{eyebrow}</span>
        )}
        <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-200">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
