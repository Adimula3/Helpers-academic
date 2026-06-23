import Icon from './Icons';
import Reveal from './Reveal';
import { processSteps } from '@/config/content';

export default function HowItWorks({ showAll = true }) {
  const steps = showAll ? processSteps : processSteps.slice(0, 4);
  return (
    <div className="relative">
      {/* Connecting line on desktop */}
      <div className="pointer-events-none absolute left-0 right-0 top-[2.4rem] hidden h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent lg:block" />

      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        {steps.map((step, i) => (
          <Reveal key={step.number} as="li" delay={i * 100} className="relative flex flex-col items-start lg:items-center lg:text-center">
            <div className="relative z-10 flex h-[4.8rem] w-[4.8rem] items-center justify-center rounded-2xl border border-ink-100 bg-white shadow-soft">
              <Icon name={step.icon} className="h-7 w-7 text-brand-600" strokeWidth={1.75} />
              <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white shadow-[0_4px_12px_-4px_rgba(39,77,233,0.8)]">
                {i + 1}
              </span>
            </div>
            <h3 className="mt-5 text-base font-bold text-ink-900">{step.title}</h3>
            <p className="mt-1.5 max-w-[15rem] text-sm leading-relaxed text-ink-500">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
