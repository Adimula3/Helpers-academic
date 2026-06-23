import Icon from './Icons';

// Slim reassurance strip shown directly beneath the hero.
const items = [
  { icon: 'users', text: '100+ students supported' },
  { icon: 'shield', text: 'Confidential & secure' },
  { icon: 'integrity', text: 'Academic-integrity led' },
  { icon: 'clock', text: '24/7 expert support' },
  { icon: 'refresh', text: 'Free revisions included' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-ink-100 bg-white/70">
      <div className="container-wide py-5">
        <div className="mx-auto flex w-fit flex-col items-start gap-3 sm:w-full sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-8 sm:gap-y-3 md:justify-between">
          {items.map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-sm font-semibold text-ink-600">
              <Icon name={item.icon} className="h-5 w-5 shrink-0 text-brand-500" strokeWidth={2} />
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
