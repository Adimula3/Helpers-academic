import Reveal from './Reveal';
import { stats } from '@/config/content';

export default function Stats({ light = false }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <Reveal
          key={stat.label}
          delay={i * 80}
          className={`rounded-3xl border p-6 text-center ${
            light
              ? 'border-white/10 bg-white/5'
              : 'border-ink-100 bg-white shadow-soft'
          }`}
        >
          <p className={`font-display text-4xl font-bold tracking-tight ${light ? 'text-white' : 'text-brand-600'}`}>
            {stat.value}
          </p>
          <p className={`mt-1.5 text-sm font-medium ${light ? 'text-ink-300' : 'text-ink-500'}`}>
            {stat.label}
          </p>
        </Reveal>
      ))}
    </div>
  );
}
