import Link from 'next/link';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import SectionHeading from '@/components/SectionHeading';
import ServiceCards from '@/components/ServiceCards';
import WhyChoose from '@/components/WhyChoose';
import HowItWorks from '@/components/HowItWorks';
import SubjectAreas from '@/components/SubjectAreas';
import Testimonials from '@/components/Testimonials';
import Stats from '@/components/Stats';
import FAQAccordion from '@/components/FAQAccordion';
import CTASection from '@/components/CTASection';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import { whatsappLink } from '@/config/site';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />

      {/* Services overview */}
      <section className="container-wide py-20 sm:py-24">
        <SectionHeading
          eyebrow="What we do"
          title="Comprehensive academic support, end to end"
          subtitle="From first idea to final draft, our specialists guide you through every stage so you build the skills and confidence to do your best work."
        />
        <div className="mt-14">
          <ServiceCards />
        </div>
        <Reveal className="mt-12 text-center">
          <Link href="/services" className="btn-ghost">
            View all services
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      {/* Why choose Helpers */}
      <section className="bg-mesh py-20 sm:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Why Helpers"
            title="The academic partner students trust"
            subtitle="We combine subject expertise, genuine care for your learning, and a firm commitment to academic integrity."
          />
          <div className="mt-14">
            <WhyChoose />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container-wide py-20 sm:py-24">
        <SectionHeading
          eyebrow="How it works"
          title="A clear, supportive process"
          subtitle="Five simple steps from your first enquiry to confident, finished work."
        />
        <div className="mt-16">
          <HowItWorks />
        </div>
        <Reveal className="mt-14 text-center">
          <Link href="/how-it-works" className="btn-ghost">
            See the full process
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      {/* Stats band */}
      <section className="bg-ink-mesh py-16 sm:py-20">
        <div className="container-wide">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Trusted by students around the world
            </h2>
            <p className="mt-3 text-ink-200">
              Real results, built on guidance, expertise and integrity.
            </p>
          </Reveal>
          <Stats light />
        </div>
      </section>

      {/* Subject areas */}
      <section className="container-wide py-20 sm:py-24">
        <SectionHeading
          eyebrow="Subject areas"
          title="Specialists across every discipline"
          subtitle="Whatever you’re studying, we’ll match you with a consultant who understands your field and its academic conventions."
        />
        <div className="mt-14">
          <SubjectAreas />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-mesh py-20 sm:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Testimonials"
            title="What our students say"
            subtitle="Honest words from students we’ve supported across the world."
          />
          <div className="mt-14">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-wide py-20 sm:py-24">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          subtitle="Everything you need to know about working with Helpers."
        />
        <div className="mt-12">
          <FAQAccordion />
        </div>
        <Reveal className="mt-10 text-center text-sm text-ink-500">
          Still have a question?{' '}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-underline">
            Chat with us on WhatsApp
          </a>
        </Reveal>
      </section>

      <CTASection />
    </>
  );
}
