import Icon from './Icons';
import Reveal from './Reveal';
import { whyChoose } from '@/config/content';

export default function WhyChoose() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {whyChoose.map((item, i) => (
        <Reveal
          key={item.title}
          delay={(i % 3) * 90}
          className="flex gap-4 rounded-3xl border border-ink-100 bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-card"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_8px_20px_-8px_rgba(39,77,233,0.7)]">
            <Icon name={item.icon} className="h-6 w-6" strokeWidth={2} />
          </span>
          <div>
            <h3 className="text-base font-bold text-ink-900">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{item.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
