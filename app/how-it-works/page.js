import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import CTASection from '@/components/CTASection';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import { processSteps } from '@/config/content';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'How It Works',
  description:
    'See how Helpers works from submitting your requirements and receiving an estimate to consultation, progress reviews and final deliverables.',
  path: '/how-it-works',
});

const assurances = [
  { icon: 'lock', title: 'Confidential by default', text: 'Your identity and documents are protected at every step.' },
  { icon: 'refresh', title: 'Revisions included', text: 'We refine the guidance until you feel confident.' },
  { icon: 'integrity', title: 'Integrity guaranteed', text: 'Support and coaching only never work to submit as your own.' },
  { icon: 'clock', title: 'Always on time', text: 'We work to your deadline, with clear milestones along the way.' },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="How It Works"
        title="A simple, transparent process from enquiry to deliverables"
        subtitle="We’ve designed our workflow to be clear, supportive and stress-free so you always know exactly what happens next."
        breadcrumb={[{ label: 'How It Works' }]}
      />

      {/* Vertical step timeline */}
      <section className="container-tight py-16 sm:py-20">
        <ol className="relative flex flex-col gap-10">
          {/* vertical line */}
          <span className="pointer-events-none absolute left-[1.65rem] top-4 bottom-4 w-px bg-gradient-to-b from-brand-200 via-brand-200 to-transparent sm:left-[1.9rem]" />
          {processSteps.map((step, i) => (
            <Reveal
              key={step.number}
              as="li"
              delay={i * 70}
              className="relative flex gap-5 sm:gap-7"
            >
              <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-ink-100 bg-white shadow-soft">
                <Icon name={step.icon} className="h-6 w-6 text-brand-600" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-[11px] font-bold text-white">
                  {i + 1}
                </span>
              </div>
              <div className="flex-1 rounded-3xl border border-ink-100 bg-white p-6 shadow-soft sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold uppercase tracking-widest text-brand-500">
                    Step {step.number}
                  </span>
                </div>
                <h3 className="mt-1.5 text-xl font-bold text-ink-900">{step.title}</h3>
                <p className="mt-2.5 leading-relaxed text-ink-500">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Assurances */}
      <section className="bg-mesh py-20 sm:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="What to expect"
            title="Support you can rely on, every step of the way"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {assurances.map((a, i) => (
              <Reveal
                key={a.title}
                delay={i * 80}
                className="rounded-3xl border border-ink-100 bg-white p-6 text-center shadow-soft"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon name={a.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-bold text-ink-900">{a.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{a.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link href="/#quote" className="btn-primary">
              Start with a free quote
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection title="Ready to begin? It only takes a minute" />
    </>
  );
}
