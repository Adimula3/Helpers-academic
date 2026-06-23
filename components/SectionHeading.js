import Reveal from './Reveal';

// Consistent section header: eyebrow + title + optional subtitle.
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignment =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-4 ${alignment} ${className}`}>
      {eyebrow && (
        <span className={light ? 'eyebrow border-white/20 bg-white/10 text-brand-100' : 'eyebrow'}>
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl lg:text-[2.6rem] ${
          light ? 'text-white' : 'text-ink-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg leading-relaxed ${light ? 'text-brand-100/80' : 'text-ink-500'}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
