import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import PricingCards from '@/components/PricingCards';
import QuoteCalculator from '@/components/QuoteCalculator';
import FAQAccordion from '@/components/FAQAccordion';
import CTASection from '@/components/CTASection';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import { buildMetadata } from '@/config/seo';
import { calculateEstimate, formatPrice, assignmentTypes } from '@/config/pricing';

export const metadata = buildMetadata({
  title: 'Pricing',
  description:
    'Transparent, fair pricing for academic support. Use the instant quote calculator and see example prices for essays, dissertations, proofreading and more.',
  path: '/pricing',
});

const factors = [
  { icon: 'pencil', title: 'Assignment Type', text: 'More complex work like dissertations and research proposals involves more specialist input.' },
  { icon: 'cap', title: 'Academic Level', text: 'Higher academic levels require deeper expertise and more detailed guidance.' },
  { icon: 'clock', title: 'Deadline', text: 'The sooner you need support, the more we prioritise your work. Longer deadlines cost less.' },
  { icon: 'layout', title: 'Word Count', text: 'Pricing scales fairly with the length and scope of the work involved.' },
];

// A few illustrative scenarios, priced live from the config.
const examples = [
  { label: 'Essay (or coursework / report)', sample: { assignmentType: 'essay', deadline: '14d', wordCount: 2000 } },
  { label: 'Essay (urgent turnaround)', sample: { assignmentType: 'essay', deadline: '5d', wordCount: 2000 } },
  { label: 'Assignment over 3,000 words', sample: { assignmentType: 'assignment', deadline: '5d', wordCount: 4000 } },
  { label: 'Research Proposal (flat fee)', sample: { assignmentType: 'research-proposal', deadline: '14d', wordCount: 2000 } },
  { label: 'Dissertation', sample: { assignmentType: 'dissertation', deadline: '14d', wordCount: 10000 } },
  { label: 'Dissertation (urgent)', sample: { assignmentType: 'dissertation', deadline: '3d', wordCount: 10000 } },
  { label: 'Dissertation Chapter', sample: { assignmentType: 'dissertation-chapter', deadline: '14d', wordCount: 2500 } },
  { label: 'Proofreading (up to 5,000 words)', sample: { assignmentType: 'proofreading', deadline: '7d', wordCount: 3000 } },
  { label: 'Editing (flat fee)', sample: { assignmentType: 'editing', deadline: '14d', wordCount: 3000 } },
];

const deadlineLabels = { '3d': '3 days', '5d': '5 days', '7d': '7 days', '14d': '14 days', '30d': '30 days' };

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Fair, transparent pricing with no surprises"
        subtitle="Every quote is tailored to your task. Use our instant calculator for a real-time estimate, then receive a confirmed price after a free consultation."
        breadcrumb={[{ label: 'Pricing' }]}
      />

      {/* How pricing works */}
      <section className="container-wide py-16 sm:py-20">
        <SectionHeading
          eyebrow="How pricing works"
          title="Four factors shape every quote"
          subtitle="We believe in honest pricing you can understand. Here’s exactly what your estimate is based on."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {factors.map((f, i) => (
            <Reveal
              key={f.title}
              delay={i * 80}
              className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <Icon name={f.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-bold text-ink-900">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{f.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pricing tiers */}
      <section className="bg-mesh py-20 sm:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Service packages"
            title="Support to match your needs"
            subtitle="Starting prices for our most popular services. Your exact quote depends on your specific requirements."
          />
          <div className="mt-16">
            <PricingCards />
          </div>
        </div>
      </section>

      {/* Examples table */}
      <section className="container-wide py-20 sm:py-24">
        <SectionHeading
          eyebrow="Example estimates"
          title="A few worked examples"
          subtitle="Illustrative estimates in GBP. Switch currency in the calculator below for USD or NGN."
        />
        <Reveal className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-ink-100 bg-ink-50/60 text-xs uppercase tracking-wider text-ink-500">
                <th className="px-5 py-4 font-bold sm:px-6">Scenario</th>
                <th className="px-5 py-4 font-bold">Words</th>
                <th className="hidden px-5 py-4 font-bold sm:table-cell">Deadline</th>
                <th className="px-5 py-4 text-right font-bold sm:px-6">From</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {examples.map((ex) => {
                const est = calculateEstimate({ ...ex.sample, currency: 'GBP' });
                const deadlineLabel = deadlineLabels[ex.sample.deadline] || ex.sample.deadline;
                return (
                  <tr key={ex.label} className="text-sm transition-colors hover:bg-brand-50/40">
                    <td className="px-5 py-4 font-semibold text-ink-900 sm:px-6">{ex.label}</td>
                    <td className="px-5 py-4 text-ink-600">{ex.sample.wordCount.toLocaleString()}</td>
                    <td className="hidden px-5 py-4 text-ink-600 sm:table-cell">{deadlineLabel}</td>
                    <td className="px-5 py-4 text-right font-bold text-brand-700 sm:px-6">
                      {formatPrice(est.total, 'GBP')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Reveal>
        <p className="mx-auto mt-4 max-w-3xl text-center text-xs text-ink-400">
          Estimates are indicative. Your final, fixed quote is confirmed after a free consultation with no obligation.
        </p>
      </section>

      {/* Interactive calculator */}
      <section className="bg-ink-mesh py-20 sm:py-24">
        <div className="container-tight">
          <SectionHeading
            light
            eyebrow="Instant quote"
            title="Calculate your estimate now"
            subtitle="Adjust the details below and watch your estimate update live. Switch between GBP, USD and NGN."
          />
          <Reveal className="mx-auto mt-12 max-w-xl">
            <QuoteCalculator variant="page" />
          </Reveal>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="container-wide py-20 sm:py-24">
        <SectionHeading
          eyebrow="Pricing FAQ"
          title="Common pricing questions"
        />
        <div className="mt-12">
          <FAQAccordion />
        </div>
      </section>

      <CTASection />
    </>
  );
}
