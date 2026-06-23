import { Suspense } from 'react';
import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/ContactForm';
import Icon from '@/components/Icons';
import { site, whatsappLink } from '@/config/site';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with Helpers for a free, no-obligation quote. Send us your requirements or chat with an academic consultant on WhatsApp.',
  path: '/contact',
});

const contactCards = [
  { icon: 'whatsapp', label: 'WhatsApp', value: site.whatsappDisplay, href: '__wa__', note: 'Fastest response' },
  { icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}`, note: 'We reply within hours' },
  { icon: 'clock', label: 'Availability', value: '24/7 Support', note: 'Mon–Sun, any time zone' },
  { icon: 'pin', label: 'Based in', value: 'United Kingdom', note: 'Serving students worldwide' },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s talk about how we can help"
        subtitle="Share your requirements and we’ll get back to you with a confirmed, no-obligation quote. Prefer to chat? Message us on WhatsApp for the fastest response."
        breadcrumb={[{ label: 'Contact' }]}
      />

      <section id="enquiry" className="container-wide scroll-mt-28 py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          {/* Left: contact info */}
          <div className="flex flex-col gap-4">
            <div className="rounded-3xl border border-ink-100 bg-gradient-to-br from-brand-50/70 to-white p-7 shadow-soft">
              <h2 className="font-display text-2xl font-semibold text-ink-900">Get in touch directly</h2>
              <p className="mt-2 text-sm text-ink-500">
                We’re here around the clock. Reach us whichever way suits you best.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                {contactCards.map((c) => {
                  const href = c.href === '__wa__' ? whatsappLink() : c.href;
                  const Wrapper = href ? 'a' : 'div';
                  const props = href
                    ? { href, ...(c.href === '__wa__' ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }
                    : {};
                  return (
                    <Wrapper
                      key={c.label}
                      {...props}
                      className={`flex items-start gap-3.5 rounded-2xl border border-ink-100 bg-white p-4 transition-all ${
                        href ? 'hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft' : ''
                      }`}
                    >
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${c.icon === 'whatsapp' ? 'bg-[#25D366]/10 text-[#25D366]' : 'bg-brand-50 text-brand-600'}`}>
                        <Icon name={c.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">{c.label}</p>
                        <p className="font-bold text-ink-900">{c.value}</p>
                        <p className="text-xs text-ink-500">{c.note}</p>
                      </div>
                    </Wrapper>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-sage-200 bg-sage-50/60 p-6">
              <div className="flex items-center gap-2.5 text-sage-800">
                <Icon name="integrity" className="h-5 w-5" />
                <p className="font-bold">Confidential & integrity-led</p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-sage-900/80">
                Everything you share is handled securely and never disclosed. We provide academic
                support and guidance not work to be submitted as your own.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink-900">Send us your enquiry</h2>
            <p className="mt-1.5 text-sm text-ink-500">
              Fields marked <span className="font-semibold text-brand-600">*</span> are required. We’ll
              reply with a confirmed quote.
            </p>
            <div className="mt-7">
              <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-ink-50" />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
