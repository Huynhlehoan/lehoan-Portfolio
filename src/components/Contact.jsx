import { useState } from 'react';
import { useLang } from '../context/LangContext.jsx';
import { socials } from '../data/content.js';
import { validateContact } from '../lib/validate.js';
import SectionHeading from './SectionHeading.jsx';

// Set VITE_FORMSPREE_ID (see README) to receive messages by email.
// Without it, the button opens the visitor's email app with the message filled in.
const FORM_ID = import.meta.env.VITE_FORMSPREE_ID;
const EMPTY = { name: '', email: '', subject: '', message: '' };
const FIELDS = [
  { name: 'name', type: 'text', autoComplete: 'name' },
  { name: 'email', type: 'email', autoComplete: 'email' },
  { name: 'subject', type: 'text', wide: true },
  { name: 'message', wide: true, rows: 5 },
];

export default function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | opened | failed

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validateContact(form);
    setErrors(errs);
    const first = FIELDS.find((f) => errs[f.name]);
    if (first) {
      e.currentTarget.elements[first.name].focus();
      return;
    }

    if (!FORM_ID) {
      const body = `${form.message}\n\n${form.name} (${form.email})`;
      window.location.href = `mailto:${socials.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
      setStatus('opened');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Formspree answered ${res.status}`);
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      setStatus('failed');
    }
  }

  const direct = [
    [socials.email, `mailto:${socials.email}`],
    [socials.phone, `tel:${socials.phone.replace(/\s/g, '')}`],
    ['GitHub', socials.github],
    ['LinkedIn', socials.linkedin],
  ];

  return (
    <section id="contact" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 grid lg:grid-cols-[1fr_2fr] gap-8">
      <div>
        <SectionHeading title={t('contact.title')}>{t('contact.subtitle')}</SectionHeading>
        <ul className="mt-6">
          {direct.map(([label, href]) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="inline-block py-1.5 font-medium underline underline-offset-4 decoration-line hover:decoration-ink"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid sm:grid-cols-2 gap-5">
        {FIELDS.map(({ name, wide, rows, ...input }) => {
          const Tag = rows ? 'textarea' : 'input';
          const error = errors[name];
          return (
            <div key={name} className={wide ? 'sm:col-span-2' : ''}>
              <label htmlFor={name} className="block mb-1.5 text-[15px] font-medium">{t(`contact.${name}`)}</label>
              <Tag
                id={name}
                name={name}
                rows={rows}
                {...input}
                value={form[name]}
                onChange={handleChange}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${name}-error` : undefined}
                className={`w-full rounded-md bg-surface border px-3.5 py-3 ${error ? 'border-accent' : 'border-dim/60'}`}
              />
              {error && <p id={`${name}-error`} className="mt-1 text-sm text-accent">{t(`contact.${error}`)}</p>}
            </div>
          );
        })}
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-md bg-accent text-on-accent px-6 py-3 font-medium hover:opacity-90 disabled:opacity-60"
          >
            {status === 'sending' ? t('contact.sending') : t(FORM_ID ? 'contact.send' : 'contact.openMail')}
          </button>
          <p role="status" className={`mt-3 ${status === 'failed' ? 'text-accent' : 'text-pass'}`}>
            {['sent', 'opened', 'failed'].includes(status) && t(`contact.${status}`)}
          </p>
        </div>
      </form>
    </section>
  );
}
