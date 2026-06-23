import PageHeader from './PageHeader';
import CTASection from './CTASection';

// Renders a legal/policy page from structured `sections` data.
// Each section: { heading, body: [strings or {list: [...]}] }.
export default function LegalLayout({ title, updated, intro, sections, breadcrumb }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} breadcrumb={breadcrumb} />

      <article className="container-tight py-14 sm:py-16">
        <p className="text-sm font-medium text-ink-400">Last updated: {updated}</p>
        {intro && <p className="mt-4 text-lg leading-relaxed text-ink-600">{intro}</p>}

        <div className="mt-10 flex flex-col gap-9">
          {sections.map((section, i) => (
            <section key={section.heading} className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-ink-900">
                <span className="mr-2 text-brand-400">{String(i + 1).padStart(2, '0')}</span>
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4">
                {section.body.map((item, j) =>
                  typeof item === 'string' ? (
                    <p key={j} className="leading-[1.8] text-ink-600">{item}</p>
                  ) : (
                    <ul key={j} className="space-y-2 pl-1">
                      {item.list.map((li) => (
                        <li key={li} className="flex items-start gap-2.5 leading-relaxed text-ink-600">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                          {li}
                        </li>
                      ))}
                    </ul>
                  )
                )}
              </div>
            </section>
          ))}
        </div>
      </article>

      <CTASection />
    </>
  );
}
