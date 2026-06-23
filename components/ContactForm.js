'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Icon from './Icons';
import { whatsappLink } from '@/config/site';
import {
  assignmentTypes,
  academicLevels,
  deadlines,
  referencingStyles,
} from '@/config/pricing';
import { subjectAreas } from '@/config/content';

const empty = {
  name: '',
  email: '',
  whatsapp: '',
  subject: '',
  level: '',
  type: '',
  words: '',
  deadline: '',
  ref: '',
  fileName: '',
  notes: '',
};

export default function ContactForm() {
  const params = useSearchParams();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [estimate, setEstimate] = useState('');

  // Pre-fill from the quote calculator (query params).
  useEffect(() => {
    if (!params) return;
    const next = {};
    if (params.get('type')) next.type = params.get('type');
    if (params.get('level')) next.level = params.get('level');
    if (params.get('deadline')) next.deadline = params.get('deadline');
    if (params.get('words')) next.words = params.get('words');
    if (params.get('ref')) next.ref = params.get('ref');
    if (Object.keys(next).length) {
      setForm((f) => ({ ...f, ...next }));
    }
    if (params.get('estimate')) setEstimate(params.get('estimate'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const update = (key) => (e) => {
    const value = e.target.type === 'file' ? (e.target.files[0]?.name || '') : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((errs) => ({ ...errs, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!form.email.trim()) next.email = 'Please enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.type) next.type = 'Select an assignment type';
    if (!form.notes.trim()) next.notes = 'Tell us a little about what you need';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      // Focus the first error field.
      const firstError = document.querySelector('[aria-invalid="true"]');
      firstError?.focus();
      return;
    }
    // No backend in this starter confirm receipt and surface a WhatsApp option.
    // Wire a real endpoint in handleSubmit (see README) to capture leads.
    setSubmitted(true);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: document.getElementById('enquiry')?.offsetTop - 100 || 0, behavior: 'smooth' });
    }
  };

  // Build a WhatsApp summary from the current form values.
  const waSummary = () => {
    const lines = [
      'Hello Helpers, here are my enquiry details:',
      form.name && `Name: ${form.name}`,
      form.email && `Email: ${form.email}`,
      form.subject && `Subject: ${form.subject}`,
      form.type && `Type: ${assignmentTypes.find((x) => x.id === form.type)?.label || form.type}`,
      form.level && `Level: ${academicLevels.find((x) => x.id === form.level)?.label || form.level}`,
      form.words && `Word count: ${form.words}`,
      form.deadline && `Deadline: ${deadlines.find((x) => x.id === form.deadline)?.label || form.deadline}`,
      form.ref && `Referencing: ${referencingStyles.find((x) => x.id === form.ref)?.label || form.ref}`,
      estimate && `Estimate: ${estimate}`,
      form.notes && `Notes: ${form.notes}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-sage-200 bg-sage-50/60 p-8 text-center sm:p-12">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage-500 text-white shadow-[0_10px_30px_-8px_rgba(34,197,107,0.7)]">
          <Icon name="check" className="h-8 w-8" strokeWidth={2.5} />
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold text-ink-900">
          Thank you, {form.name.split(' ')[0] || 'there'}!
        </h3>
        <p className="mx-auto mt-3 max-w-md text-ink-600">
          Your enquiry has been received. One of our academic consultants will get back to you
          shortly with a confirmed, no-obligation quote. For a faster response, message us on
          WhatsApp with your details.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={whatsappLink(waSummary())} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <Icon name="whatsapp" className="h-5 w-5" />
            Send details on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm(empty);
              setEstimate('');
            }}
            className="btn-ghost"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {estimate && (
        <div className="flex items-center gap-3 rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3.5">
          <Icon name="receipt" className="h-5 w-5 shrink-0 text-brand-600" />
          <p className="text-sm text-ink-700">
            Your estimated quote is <span className="font-bold text-brand-700">{estimate}</span>. We’ve
            pre-filled your details below just add your contact info.
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full Name" required error={errors.name}>
          <input id="name" type="text" autoComplete="name" placeholder="Jane Doe" className="field" value={form.name} onChange={update('name')} aria-invalid={!!errors.name} />
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          <input id="email" type="email" autoComplete="email" placeholder="you@example.com" className="field" value={form.email} onChange={update('email')} aria-invalid={!!errors.email} />
        </Field>
        <Field id="whatsapp" label="WhatsApp Number">
          <input id="whatsapp" type="tel" autoComplete="tel" placeholder="+44 7000 000000" className="field" value={form.whatsapp} onChange={update('whatsapp')} />
        </Field>
        <Field id="subject" label="Subject Area">
          <select id="subject" className="select-field" value={form.subject} onChange={update('subject')}>
            <option value="">Select subject area</option>
            {subjectAreas.map((s) => (
              <option key={s.name} value={s.name}>{s.name}</option>
            ))}
            <option value="Other">Other</option>
          </select>
        </Field>
        <Field id="level" label="Academic Level">
          <select id="level" className="select-field" value={form.level} onChange={update('level')}>
            <option value="">Select level</option>
            {academicLevels.map((l) => (
              <option key={l.id} value={l.id}>{l.label}</option>
            ))}
          </select>
        </Field>
        <Field id="type" label="Assignment Type" required error={errors.type}>
          <select id="type" className="select-field" value={form.type} onChange={update('type')} aria-invalid={!!errors.type}>
            <option value="">Select type</option>
            {assignmentTypes.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </select>
        </Field>
        <Field id="words" label="Word Count">
          <input id="words" type="number" min="0" step="50" placeholder="e.g. 2000" className="field" value={form.words} onChange={update('words')} />
        </Field>
        <Field id="deadline" label="Deadline">
          <select id="deadline" className="select-field" value={form.deadline} onChange={update('deadline')}>
            <option value="">Select deadline</option>
            {deadlines.map((d) => (
              <option key={d.id} value={d.id}>{d.label}</option>
            ))}
          </select>
        </Field>
        <Field id="ref" label="Referencing Style">
          <select id="ref" className="select-field" value={form.ref} onChange={update('ref')}>
            <option value="">Select style</option>
            {referencingStyles.map((r) => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
        </Field>
        <Field id="file" label="Upload File (optional)">
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-ink-300 bg-ink-50/50 px-4 py-3 transition-colors hover:border-brand-400 hover:bg-brand-50/50">
            <Icon name="upload" className="h-5 w-5 text-brand-600" />
            <span className="truncate text-sm text-ink-600">
              {form.fileName || 'Attach brief, draft or marking criteria'}
            </span>
            <input type="file" className="sr-only" onChange={update('fileName')} />
          </label>
        </Field>
      </div>

      <Field id="notes" label="Additional Instructions" required error={errors.notes}>
        <textarea id="notes" rows={5} placeholder="Tell us about your task, your goals, and any guidance from your tutor…" className="field resize-y" value={form.notes} onChange={update('notes')} aria-invalid={!!errors.notes} />
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-ink-500">
          <Icon name="lock" className="h-4 w-4 text-sage-600" />
          Your information is confidential and never shared.
        </p>
        <button type="submit" className="btn-primary w-full sm:w-auto">
          Send Enquiry
          <Icon name="arrow" className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="ml-0.5 text-brand-600">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
          <Icon name="close" className="h-3.5 w-3.5" strokeWidth={2.5} />
          {error}
        </p>
      )}
    </div>
  );
}
