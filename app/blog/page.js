import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import CTASection from '@/components/CTASection';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import { articles } from '@/config/blog';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'Blog & Resources',
  description:
    'Practical study guides and academic writing resources from Helpers covering assignment structure, referencing, dissertations and more.',
  path: '/blog',
});

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function BlogPage() {
  const [featured, ...rest] = articles;

  return (
    <>
      <PageHeader
        eyebrow="Blog & Resources"
        title="Guides to help you study smarter"
        subtitle="Free, practical advice on academic writing, referencing and research written by our team of academic specialists."
        breadcrumb={[{ label: 'Blog' }]}
      />

      <section className="container-wide py-16 sm:py-20">
        {/* Featured article */}
        <Reveal>
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid overflow-hidden rounded-[2rem] border border-ink-100 bg-white shadow-card transition-shadow hover:shadow-lift lg:grid-cols-2"
          >
            <div className={`relative min-h-[16rem] bg-gradient-to-br ${featured.cover} p-8`}>
              <div className="absolute inset-0 bg-grid-faint bg-[size:32px_32px] opacity-20" />
              <div className="relative flex h-full flex-col justify-between">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">
                  Featured
                </span>
                <Icon name="books" className="h-16 w-16 text-white/40" strokeWidth={1.2} />
              </div>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <div className="flex items-center gap-3 text-xs font-semibold text-brand-600">
                <span className="rounded-full bg-brand-50 px-2.5 py-1">{featured.category}</span>
                <span className="text-ink-400">{featured.readTime}</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold leading-tight text-ink-900 transition-colors group-hover:text-brand-700 sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 leading-relaxed text-ink-500">{featured.excerpt}</p>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-700">
                Read article
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </Reveal>

        {/* Rest of articles */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((article, i) => (
            <Reveal key={article.slug} delay={(i % 3) * 90}>
              <Link
                href={`/blog/${article.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className={`relative h-36 bg-gradient-to-br ${article.cover}`}>
                  <div className="absolute inset-0 bg-grid-faint bg-[size:28px_28px] opacity-20" />
                  <span className="absolute bottom-3 left-4 rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-ink-400">
                    {formatDate(article.date)} · {article.readTime}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-ink-900 transition-colors group-hover:text-brand-700">
                    {article.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{article.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                    Read more
                    <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection title="Need help putting this into practice?" />
    </>
  );
}
