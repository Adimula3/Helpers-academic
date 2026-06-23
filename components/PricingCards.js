import Link from 'next/link';
import Icon from './Icons';
import Reveal from './Reveal';
import { calculateEstimate, formatPrice } from '@/config/pricing';

// Representative starting prices, computed from the live pricing config
// so they always stay in sync with config/pricing.js.
const tiers = [
  {
    name: 'Proofreading & Editing',
    tagline: 'Polish work you’ve already written.',
    icon: 'check-doc',
    sample: { assignmentType: 'proofreading', deadline: '14d', wordCount: 2000 },
    note: 'Proofreading up to 5,000 words',
    features: [
      'Grammar, spelling & punctuation',
      'Clarity, flow & readability',
      'Consistency & academic tone',
      'Formatting & presentation check',
      'Tracked-changes feedback',
    ],
    featured: false,
  },
  {
    name: 'Academic Support',
    tagline: 'Guidance for essays, assignments & reports.',
    icon: 'pencil',
    sample: { assignmentType: 'essay', deadline: '14d', wordCount: 2000 },
    note: 'Essay · 14+ day delivery',
    features: [
      'Brief & structure planning',
      'Research & source guidance',
      'Argument development support',
      'Referencing assistance',
      'Free revisions included',
      'Dedicated subject specialist',
    ],
    featured: true,
  },
  {
    name: 'Dissertation & Research',
    tagline: 'Full dissertation support, end to end.',
    icon: 'cap',
    sample: { assignmentType: 'dissertation', deadline: '14d', wordCount: 3000 },
    note: 'Full dissertation · 14+ day delivery',
    features: [
      'Topic & proposal refinement',
      'Methodology guidance',
      'Literature review support',
      'Chapter structural feedback',
      'Data & discussion guidance',
      'Priority specialist matching',
    ],
    featured: false,
  },
];

export default function PricingCards({ currency = 'GBP' }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {tiers.map((tier, i) => {
        const est = calculateEstimate({ ...tier.sample, currency });
        return (
          <Reveal
            key={tier.name}
            delay={i * 100}
            className={`relative flex flex-col rounded-3xl border p-7 transition-all duration-300 ${
              tier.featured
                ? 'border-brand-300 bg-white shadow-glow lg:-translate-y-3'
                : 'border-ink-100 bg-white shadow-soft hover:-translate-y-1 hover:shadow-card'
            }`}
          >
            {tier.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-400 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-ink-900 shadow-sm">
                Most Popular
              </span>
            )}
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                tier.featured ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-600'
              }`}
            >
              <Icon name={tier.icon} className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-ink-900">{tier.name}</h3>
            <p className="mt-1.5 text-sm text-ink-500">{tier.tagline}</p>

            <div className="mt-5 flex items-baseline gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-400">from</span>
              <span className="font-display text-4xl font-bold text-ink-900">
                {formatPrice(est.total, currency)}
              </span>
            </div>
            <p className="mt-1 text-xs text-ink-400">{tier.note}</p>

            <ul className="mt-6 flex-1 space-y-3">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="/#quote"
              className={`mt-7 w-full ${tier.featured ? 'btn-primary' : 'btn-ghost'}`}
            >
              Get Your Quote
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
