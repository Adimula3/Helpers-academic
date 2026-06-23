import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import CTASection from '@/components/CTASection';
import Stats from '@/components/Stats';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'About Us',
  description:
    'Helpers is a professional academic support consultancy built on academic excellence, confidentiality, research quality and student success.',
  path: '/about',
});

const values = [
  {
    icon: 'cap',
    title: 'Academic Excellence',
    text: 'We hold our guidance to the highest scholarly standards, with consultants who are experts in their fields.',
  },
  {
    icon: 'users',
    title: 'Professional Support',
    text: 'Responsive, respectful and reliable. We treat every student as a valued partner in their success.',
  },
  {
    icon: 'lock',
    title: 'Confidentiality',
    text: 'Your privacy is sacred. Your identity and work are protected with strict, secure handling.',
  },
  {
    icon: 'search',
    title: 'Research Quality',
    text: 'Rigorous, credible, well-sourced. We help you build research that stands up to scrutiny.',
  },
  {
    icon: 'target',
    title: 'Student Success',
    text: 'Everything we do is designed to help you learn, grow in confidence and achieve your goals.',
  },
  {
    icon: 'integrity',
    title: 'Academic Integrity',
    text: 'We support learning the right way coaching and guidance, never academic dishonesty.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Helpers"
        title="Empowering students to do their best, most authentic work"
        subtitle="Helpers is a professional academic support consultancy. We exist to make high-quality guidance, research support and editing accessible to students everywhere ethically and with care."
        breadcrumb={[{ label: 'About' }]}
      />

      {/* Mission */}
      <section className="container-wide py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow">Our mission</span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-ink-900 sm:text-4xl">
              Guidance that builds skills, confidence and integrity
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-500">
              <p>
                Academic life can be overwhelming. Deadlines pile up, expectations are high, and it
                isn’t always clear where to turn for help. Helpers was founded to change that to be
                the trusted, knowledgeable partner every student deserves.
              </p>
              <p>
                We provide research guidance, structural feedback, proofreading, editing and
                referencing support. Think of us as a writing centre, study-skills mentor and
                research coach combined available whenever you need us.
              </p>
              <p>
                Crucially, we help you do <span className="font-semibold text-ink-800">your</span> best
                work. You remain the author. We help you understand, plan, refine and improve so the
                skills you build stay with you long after the assignment is done.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.2rem] bg-gradient-to-br from-brand-200/50 to-gold-200/40 blur-2xl" />
            <div className="rounded-[2rem] border border-ink-100 bg-white p-8 shadow-card">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white">
                  <Icon name="sparkles" className="h-6 w-6" />
                </span>
                <p className="font-display text-xl font-semibold text-ink-900">Why we’re different</p>
              </div>
              <ul className="mt-6 space-y-4">
                {[
                  'Subject specialists with advanced degrees',
                  'A strict, transparent academic-integrity policy',
                  'Confidential, secure handling of everything you share',
                  '24/7 availability across time zones',
                  'Clear pricing with no hidden fees',
                  'Free revisions until the guidance is clear',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700">
                      <Icon name="check" className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                    <span className="text-[15px] font-medium text-ink-800">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="container-wide pb-4">
        <Stats />
      </section>

      {/* Values */}
      <section className="py-20 sm:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Our values"
            title="The principles behind everything we do"
            subtitle="Six commitments that define how we support every student who works with us."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, i) => (
              <Reveal
                key={value.title}
                delay={(i % 3) * 90}
                className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft transition-shadow hover:shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon name={value.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink-900">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Join thousands of students who trust Helpers" />
    </>
  );
}
