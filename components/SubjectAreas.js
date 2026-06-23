import Icon from './Icons';
import Reveal from './Reveal';
import { subjectAreas } from '@/config/content';

export default function SubjectAreas() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {subjectAreas.map((subject, i) => (
        <Reveal
          key={subject.name}
          delay={(i % 4) * 70}
          className="group flex items-center gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-3.5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
            <Icon name={subject.icon} className="h-5 w-5" strokeWidth={2} />
          </span>
          <span className="text-sm font-semibold text-ink-800">{subject.name}</span>
        </Reveal>
      ))}
    </div>
  );
}
