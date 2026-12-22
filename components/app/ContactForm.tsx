'use client';
/**
 * ContactForm.tsx — five numbered floating-label fields + honeypot.
 * The reference posts to PHP; here we compose a mailto: handoff (no backend,
 * nothing pretend). Labels lift via .not-empty — research §A 29.
 */
import { useRef, useState, type FormEvent } from 'react';
import { site } from '@/content/site';
import { ArrowIcon } from '@/components/icons';

const FIELDS = [
  { id: 'name', label: "What's your name?", type: 'text', index: '01', autoComplete: 'name', required: true },
  { id: 'email', label: "What's your email?", type: 'email', index: '02', autoComplete: 'email', required: true },
  { id: 'organization', label: "What's your organization? (optional)", type: 'text', index: '03', autoComplete: 'organization', required: false },
  { id: 'looking-for', label: 'What are you looking for?', type: 'text', index: '04', autoComplete: 'off', required: false },
  { id: 'message', label: 'Your message', type: 'textarea', index: '05', autoComplete: 'off', required: true },
] as const;

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    // honeypot — silently drop bots
    const hp = form.querySelector<HTMLInputElement>('#form-tel');
    if (hp && hp.value) return;

    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const org = String(data.get('organization') ?? '').trim();
    const looking = String(data.get('looking-for') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const subject = `New project inquiry — ${name}${org ? ` (${org})` : ''}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      org && `Organization: ${org}`,
      looking && `Looking for: ${looking}`,
      '',
      message,
    ]
      .filter(Boolean)
      .join('\n');

    setSent(true);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const toggle = (input: HTMLElement) => {
    const wrap = input.closest('.field-wrap');
    if (!wrap) return;
    const notEmpty = (input as HTMLInputElement).value !== '';
    const hasFocus = document.activeElement === input;
    wrap.classList.toggle('not-empty', notEmpty || hasFocus);
  };

  return (
    <form className="form" ref={formRef} onSubmit={onSubmit} noValidate={false}>
      {FIELDS.map((f) => (
        <div className="field-wrap" key={f.id}>
          <span className="h5-label field-index" aria-hidden="true">
            {f.index}
          </span>
          {f.type === 'textarea' ? (
            <textarea
              id={f.id}
              name={f.id}
              placeholder=" "
              required={f.required}
              rows={4}
              autoComplete={f.autoComplete}
              aria-label={f.label}
              onInput={(e) => toggle(e.currentTarget)}
              onFocus={(e) => toggle(e.currentTarget)}
            />
          ) : (
            <input
              id={f.id}
              name={f.id}
              type={f.type}
              placeholder=" "
              required={f.required}
              autoComplete={f.autoComplete}
              aria-label={f.label}
              onInput={(e) => toggle(e.currentTarget)}
              onFocus={(e) => toggle(e.currentTarget)}
              onBlur={(e) => toggle(e.currentTarget)}
            />
          )}
          <label htmlFor={f.id}>{f.label}</label>
        </div>
      ))}

      {/* honeypot — hidden from humans, irresistible to bots */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="form-tel">Telephone (leave empty)</label>
        <input type="tel" id="form-tel" name="form-tel" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <button
          type="submit"
          className="btn-click"
          data-magnetic="pill"
          data-fill
          data-transition-label=""
        >
          <span className="btn-fill" aria-hidden="true" />
          <span data-magnetic-label>{sent ? 'Opening your mail app…' : 'Send it!'}</span>
          <ArrowIcon />
        </button>
        {sent && (
          <p className="p-small text-soft" style={{ marginTop: '1em' }}>
            Didn&apos;t open? Write to {site.email} directly.
          </p>
        )}
      </div>
    </form>
  );
}
