import Icon from './Icons';
import Reveal from './Reveal';
import StarRating from './StarRating';
import { testimonials } from '@/config/testimonials';

const accentRing = {
  brand: 'bg-brand-500',
  gold: 'bg-gold-500',
  sage: 'bg-sage-600',
};

export default function Testimonials() {
  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
      {testimonials.map((t, i) => (
        <Reveal
          key={t.name}
          delay={(i % 3) * 80}
          className="break-inside-avoid rounded-3xl border border-ink-100 bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-card"
        >
          <div className="flex items-center justify-between">
            <StarRating value={t.rating} />
            <Icon name="quote" className="h-7 w-7 text-brand-100" />
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-700">“{t.quote}”</p>
          <div className="mt-5 flex items-center gap-3 border-t border-ink-100 pt-4">
            <span className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold text-white ${accentRing[t.accent] || 'bg-brand-500'}`}>
              {t.initials}
            </span>
            <div>
              <p className="text-sm font-bold text-ink-900">{t.name}</p>
              <p className="text-xs text-ink-500">{t.role}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
