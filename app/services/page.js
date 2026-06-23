import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import CTASection from '@/components/CTASection';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import SubjectAreas from '@/components/SubjectAreas';
import { services } from '@/config/services';
import { buildMetadata } from '@/config/seo';
import { whatsappLink } from '@/config/site';

export const metadata = buildMetadata({
  title: 'Our Services',
  description:
    'Explore Helpers’ academic support services: assignment guidance, dissertation support, proofreading, editing, referencing, research support and more.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Academic support tailored to every stage of your studies"
        subtitle="Guidance, feedback and expert support across nine core services all delivered with a firm commitment to your learning and academic integrity."
        breadcrumb={[{ label: 'Services' }]}
      />

      {/* Quick service nav */}
      <section className="border-b border-ink-100 bg-white/80">
        <div className="container-wide flex gap-2 overflow-x-auto py-4 no-scrollbar">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="flex shrink-0 items-center gap-2 rounded-full border border-ink-100 bg-white px-4 py-2 text-sm font-semibold text-ink-700 transition-colors hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
            >
              <Icon name={s.icon} className="h-4 w-4 text-brand-500" />
              {s.title}
            </a>
          ))}
        </div>
      </section>

      {/* Detailed service sections */}
      <div className="container-wide py-16 sm:py-20">
        <div className="flex flex-col gap-16 sm:gap-20">
          {services.map((service, i) => (
            <Reveal
              key={service.slug}
              id={service.slug}
              as="section"
              className="scroll-mt-28 grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              {/* Text */}
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_10px_24px_-8px_rgba(39,77,233,0.7)]">
                  <Icon name={service.icon} className="h-7 w-7" />
                </span>
                <h2 className="mt-5 font-display text-3xl font-semibold text-ink-900">{service.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-500">{service.long}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/#quote" className="btn-primary">
                    Get a Quote
                    <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <Icon name="whatsapp" className="h-5 w-5 text-[#25D366]" />
                    Ask a question
                  </a>
                </div>
              </div>

              {/* Feature list card */}
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="rounded-3xl border border-ink-100 bg-gradient-to-br from-brand-50/60 to-white p-7 shadow-soft sm:p-8">
                  <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
                    What’s included
                  </p>
                  <ul className="mt-5 space-y-4">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700">
                          <Icon name="check" className="h-4 w-4" strokeWidth={2.5} />
                        </span>
                        <span className="text-[15px] font-medium text-ink-800">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Subject areas */}
      <section className="bg-mesh py-20 sm:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Disciplines"
            title="Support across every subject"
            subtitle="Our consultants hold advanced degrees across a wide range of fields."
          />
          <div className="mt-14">
            <SubjectAreas />
          </div>
        </div>
      </section>

      <CTASection
        title="Not sure which service you need?"
        subtitle="Tell us about your task and we’ll recommend the right support with a free, no-obligation quote."
      />
    </>
  );
}
