'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from './Icons';
import { whatsappLink } from '@/config/site';
import {
  assignmentTypes,
  academicLevels,
  deadlines,
  referencingStyles,
  currencies,
  calculatorDefaults,
  calculateEstimate,
  formatPrice,
} from '@/config/pricing';

const currencyOrder = ['GBP', 'USD', 'NGN'];

export default function QuoteCalculator({ variant = 'hero' }) {
  const router = useRouter();
  const [form, setForm] = useState(calculatorDefaults);
  const [customDate, setCustomDate] = useState('');

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const setCurrency = (code) => setForm((f) => ({ ...f, currency: code }));

  const estimate = useMemo(
    () =>
      calculateEstimate({
        assignmentType: form.assignmentType,
        deadline: form.deadline,
        wordCount: form.wordCount,
        customDate,
        currency: form.currency,
      }),
    [form, customDate]
  );

  const pages = Math.max(1, Math.round((Number(form.wordCount) || 0) / 275));

  // Adjust word count via the +/- steppers.
  const stepWords = (delta) =>
    setForm((f) => ({
      ...f,
      wordCount: Math.max(0, (Number(f.wordCount) || 0) + delta),
    }));

  // Build the contact URL with the quote pre-filled.
  const goToContact = () => {
    const params = new URLSearchParams({
      type: form.assignmentType,
      level: form.academicLevel,
      deadline: form.deadline,
      words: String(form.wordCount || ''),
      ref: form.referencingStyle,
      currency: form.currency,
    });
    if (form.deadline === 'custom' && customDate) params.set('date', customDate);
    if (estimate.valid) params.set('estimate', formatPrice(estimate.total, form.currency));
    router.push(`/contact?${params.toString()}#enquiry`);
  };

  // WhatsApp message with the quote details.
  const waMessage = useMemo(() => {
    const t = assignmentTypes.find((x) => x.id === form.assignmentType)?.label;
    const l = academicLevels.find((x) => x.id === form.academicLevel)?.label;
    const d = deadlines.find((x) => x.id === form.deadline)?.label;
    const price = estimate.valid ? ` Estimated ${formatPrice(estimate.total, form.currency)}.` : '';
    return `Hello Helpers, I'd like a quote for a ${l} ${t} (${form.wordCount} words, due ${d}).${price}`;
  }, [form, estimate]);

  return (
    <div
      className={`card overflow-hidden ${
        variant === 'hero' ? 'shadow-glow' : 'shadow-card'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-ink-100 bg-gradient-to-r from-brand-50 to-white px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-[0_6px_16px_-6px_rgba(39,77,233,0.7)]">
            <Icon name="receipt" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-ink-900">Instant Quote Calculator</p>
            <p className="flex items-center gap-1 text-xs font-medium text-sage-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sage-500" />
              </span>
              Live estimate · No obligation
            </p>
          </div>
        </div>

        {/* Currency switcher */}
        <div className="flex rounded-full bg-ink-100 p-0.5">
          {currencyOrder.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setCurrency(code)}
              className={`rounded-full px-2.5 py-1 text-xs font-bold transition-all ${
                form.currency === code
                  ? 'bg-white text-brand-700 shadow-sm'
                  : 'text-ink-500 hover:text-ink-800'
              }`}
              aria-pressed={form.currency === code}
            >
              {currencies[code].symbol}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="space-y-4 px-5 py-5 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="qc-type" className="field-label">Assignment Type</label>
            <select id="qc-type" className="select-field" value={form.assignmentType} onChange={update('assignmentType')}>
              {assignmentTypes.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="qc-level" className="field-label">Academic Level</label>
            <select id="qc-level" className="select-field" value={form.academicLevel} onChange={update('academicLevel')}>
              {academicLevels.map((l) => (
                <option key={l.id} value={l.id}>{l.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="qc-deadline" className="field-label">Deadline</label>
            <select id="qc-deadline" className="select-field" value={form.deadline} onChange={update('deadline')}>
              {deadlines.map((d) => (
                <option key={d.id} value={d.id}>{d.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="qc-ref" className="field-label">Referencing Style</label>
            <select id="qc-ref" className="select-field" value={form.referencingStyle} onChange={update('referencingStyle')}>
              {referencingStyles.map((r) => (
                <option key={r.id} value={r.id}>{r.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Custom date appears when chosen */}
        {form.deadline === 'custom' && (
          <div className="animate-fade-in">
            <label htmlFor="qc-date" className="field-label">Choose your date</label>
            <input
              id="qc-date"
              type="date"
              className="field"
              value={customDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setCustomDate(e.target.value)}
            />
          </div>
        )}

        {/* Word count with steppers */}
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="qc-words" className="field-label">Word Count</label>
            <span className="text-xs font-medium text-ink-400">≈ {pages} page{pages > 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-stretch gap-2">
            <button
              type="button"
              onClick={() => stepWords(-250)}
              className="flex w-12 items-center justify-center rounded-xl border border-ink-200 text-ink-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              aria-label="Decrease word count"
            >
              <Icon name="minus" className="h-4 w-4" />
            </button>
            <input
              id="qc-words"
              type="number"
              inputMode="numeric"
              min="0"
              step="50"
              className="field text-center font-semibold"
              value={form.wordCount}
              onChange={update('wordCount')}
            />
            <button
              type="button"
              onClick={() => stepWords(250)}
              className="flex w-12 items-center justify-center rounded-xl border border-ink-200 text-ink-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              aria-label="Increase word count"
            >
              <Icon name="plus" className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Estimate panel */}
        <div className="relative overflow-hidden rounded-2xl bg-ink-950 p-5 text-white">
          <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-brand-500/30 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-gold-400/20 blur-2xl" />
          <div className="relative flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-200">
                Estimated Price
              </p>
              <p className="mt-1 text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">
                {estimate.valid ? formatPrice(estimate.total, form.currency) : '—'}
              </p>
            </div>
            <div className="hidden shrink-0 rounded-xl bg-white/10 px-3 py-2 text-right sm:block">
              <p className="text-[10px] uppercase tracking-wider text-ink-300">Turnaround</p>
              <p className="text-sm font-bold">
                {deadlines.find((d) => d.id === form.deadline)?.label}
              </p>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="grid gap-2.5 sm:grid-cols-2">
          <button type="button" onClick={goToContact} className="btn-primary w-full">
            Get Free Quote
            <Icon name="arrow" className="h-4 w-4" />
          </button>
          <a
            href={whatsappLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full"
          >
            <Icon name="whatsapp" className="h-5 w-5" />
            WhatsApp Chat
          </a>
        </div>
        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-ink-400">
          <Icon name="lock" className="h-3.5 w-3.5" />
          Estimate only · Final quote confirmed after a free consultation
        </p>
      </div>
    </div>
  );
}
