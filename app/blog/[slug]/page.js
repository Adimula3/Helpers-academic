import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import CTASection from '@/components/CTASection';
import Icon from '@/components/Icons';
import { articles, getArticle } from '@/config/blog';
import { buildMetadata } from '@/config/seo';

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return buildMetadata({ title: 'Article not found' });
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
  });
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// Render a single content block by type.
function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="mt-12 font-display text-2xl font-semibold text-ink-900 sm:text-[1.7rem]">{block.text}</h2>;
    case 'h3':
      return <h3 className="mt-8 text-xl font-bold text-ink-900">{block.text}</h3>;
    case 'p':
      return <p className="mt-4 leading-[1.8] text-ink-600">{block.text}</p>;
    case 'ul':
      return (
        <ul className="mt-5 space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-ink-600">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="mt-5 space-y-3">
          {block.items.map((item, i) => (
            <li key={item} className="flex items-start gap-3 text-ink-600">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                {i + 1}
              </span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ol>
      );
    case 'quote':
      return (
        <blockquote className="mt-6 rounded-2xl border-l-4 border-brand-400 bg-ink-50/70 px-5 py-4 font-mono text-sm leading-relaxed text-ink-700">
          {block.text}
        </blockquote>
      );
    case 'callout':
      return (
        <div className="mt-6 flex gap-3 rounded-2xl border border-gold-200 bg-gold-50 px-5 py-4">
          <Icon name="sparkles" className="h-5 w-5 shrink-0 text-gold-600" />
          <p className="text-sm leading-relaxed text-ink-700">{block.text}</p>
        </div>
      );
    default:
      return null;
  }
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <PageHeader
        eyebrow={article.category}
        title={article.title}
        subtitle={article.excerpt}
        breadcrumb={[{ label: 'Blog', href: '/blog' }, { label: article.category }]}
      />

      <article className="container-tight py-14 sm:py-16">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 border-b border-ink-100 pb-6 text-sm text-ink-500">
          <span className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">H</span>
            <span className="font-semibold text-ink-800">{article.author}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Icon name="clock" className="h-4 w-4" />
            {article.readTime}
          </span>
          <span>{formatDate(article.date)}</span>
        </div>

        {/* Body */}
        <div className="mt-2">
          {article.content.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>

        {/* Inline CTA */}
        <div className="mt-12 rounded-3xl border border-brand-100 bg-brand-50/60 p-7 text-center">
          <p className="font-display text-xl font-semibold text-ink-900">
            Want expert help with your own work?
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-600">
            Get personalised academic support and a free quote in under a minute.
          </p>
          <Link href="/#quote" className="btn-primary mt-5">
            Get Your Free Quote
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </article>

      {/* Related */}
      <section className="container-wide pb-8">
        <h2 className="font-display text-2xl font-semibold text-ink-900">Keep reading</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {related.map((a) => (
            <Link
              key={a.slug}
              href={`/blog/${a.slug}`}
              className="group flex items-center gap-5 rounded-3xl border border-ink-100 bg-white p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
            >
              <div className={`h-20 w-20 shrink-0 rounded-2xl bg-gradient-to-br ${a.cover}`} />
              <div>
                <p className="text-xs font-semibold text-brand-600">{a.category}</p>
                <h3 className="mt-1 font-bold leading-snug text-ink-900 transition-colors group-hover:text-brand-700">
                  {a.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
