'use client';

import { useState } from 'react';
import Icon from './Icons';
import { faqs } from '@/config/faq';

function FAQItem({ item, isOpen, onToggle, index }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
        isOpen ? 'border-brand-200 bg-brand-50/40' : 'border-ink-100 bg-white'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${index}`}
      >
        <span className="text-base font-bold text-ink-900">{item.q}</span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            isOpen ? 'rotate-180 bg-brand-600 text-white' : 'bg-ink-100 text-ink-600'
          }`}
        >
          <Icon name={isOpen ? 'minus' : 'plus'} className="h-4 w-4" />
        </span>
      </button>
      <div
        id={`faq-panel-${index}`}
        className="grid transition-all duration-300 ease-in-out"
        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-600 sm:px-6">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQAccordion({ items = faqs }) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3">
      {items.map((item, i) => (
        <FAQItem
          key={item.q}
          item={item}
          index={i}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
        />
      ))}
    </div>
  );
}
