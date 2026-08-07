import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons.jsx';
import { useLang } from '../context/LangContext.jsx';
import { socials } from '../data/content.js';
import SectionHeading from './SectionHeading.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const [subEmail, setSubEmail] = useState('');
  const [subDone, setSubDone] = useState(false);
  const [subError, setSubError] = useState('');

  function validate(values) {
    const errs = {};
    if (!values.name.trim()) errs.name = t('contact.errRequired');
    if (!values.email.trim()) errs.email = t('contact.errRequired');
    else if (!EMAIL_RE.test(values.email)) errs.email = t('contact.errEmail');
    if (!values.subject.trim()) errs.subject = t('contact.errRequired');
    if (!values.message.trim()) errs.message = t('contact.errRequired');
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus('sending');
    // No backend wired up — simulate submission so the flow can be tested end to end.
    // Replace this block with a real API call (e.g. fetch('/api/contact', ...)) when ready.
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 900);
  }

  function handleSubscribe(e) {
    e.preventDefault();
    if (!EMAIL_RE.test(subEmail)) {
      setSubError(t('contact.errEmail'));
      return;
    }
    setSubError('');
    setSubDone(true);
    setSubEmail('');
  }

  const fields = [
    { name: 'name', type: 'text', ph: t('contact.namePh') },
    { name: 'email', type: 'email', ph: t('contact.emailPh') },
    { name: 'subject', type: 'text', ph: t('contact.subjectPh') },
  ];

  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow={t('contact.eyebrow')} title={t('contact.title')} subtitle={t('contact.subtitle')} />

        <div className="mt-12 grid md:grid-cols-[1.2fr_0.8fr] gap-10">
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-ink-light-dim/12 dark:border-ink-dim/12 bg-paper-50 dark:bg-navy-900 p-6 sm:p-7"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              {fields.slice(0, 2).map((f) => (
                <div key={f.name}>
                  <label htmlFor={f.name} className="block font-mono text-[11px] uppercase tracking-wide text-ink-light-dim dark:text-ink-dim mb-1.5">
                    {t(`contact.${f.name}`)}
                  </label>
                  <input
                    id={f.name}
                    name={f.name}
                    type={f.type}
                    value={form[f.name]}
                    onChange={handleChange}
                    placeholder={f.ph}
                    className={`w-full rounded-md bg-transparent border px-3.5 py-2.5 text-sm text-ink-light dark:text-ink-dark placeholder:text-ink-light-dim/50 dark:placeholder:text-ink-dim/40 transition-colors ${
                      errors[f.name]
                        ? 'border-signal-500'
                        : 'border-ink-light-dim/20 dark:border-ink-dim/20 focus:border-signal-500/60'
                    }`}
                  />
                  {errors[f.name] && (
                    <p className="mt-1 text-xs text-signal-500">{errors[f.name]}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="block font-mono text-[11px] uppercase tracking-wide text-ink-light-dim dark:text-ink-dim mb-1.5">
                {t('contact.subject')}
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder={t('contact.subjectPh')}
                className={`w-full rounded-md bg-transparent border px-3.5 py-2.5 text-sm text-ink-light dark:text-ink-dark placeholder:text-ink-light-dim/50 dark:placeholder:text-ink-dim/40 transition-colors ${
                  errors.subject
                    ? 'border-signal-500'
                    : 'border-ink-light-dim/20 dark:border-ink-dim/20 focus:border-signal-500/60'
                }`}
              />
              {errors.subject && <p className="mt-1 text-xs text-signal-500">{errors.subject}</p>}
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="block font-mono text-[11px] uppercase tracking-wide text-ink-light-dim dark:text-ink-dim mb-1.5">
                {t('contact.message')}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder={t('contact.messagePh')}
                className={`w-full rounded-md bg-transparent border px-3.5 py-2.5 text-sm text-ink-light dark:text-ink-dark placeholder:text-ink-light-dim/50 dark:placeholder:text-ink-dim/40 resize-none transition-colors ${
                  errors.message
                    ? 'border-signal-500'
                    : 'border-ink-light-dim/20 dark:border-ink-dim/20 focus:border-signal-500/60'
                }`}
              />
              {errors.message && <p className="mt-1 text-xs text-signal-500">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-signal-500 hover:bg-signal-600 disabled:opacity-60 text-white px-5 py-3 text-sm font-medium transition-colors"
            >
              {status === 'sent' ? (
                <>
                  <CheckCircle2 size={15} /> {t('contact.sent')}
                </>
              ) : (
                <>
                  <Send size={15} /> {status === 'sending' ? t('contact.sending') : t('contact.send')}
                </>
              )}
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5"
          >
            <div className="rounded-xl border border-ink-light-dim/12 dark:border-ink-dim/12 bg-paper-50 dark:bg-navy-900 p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-signal-500 mb-4">
                {t('contact.directTitle')}
              </p>
              <div className="space-y-3 text-sm">
                <a href={`mailto:${socials.email}`} className="flex items-center gap-3 text-ink-light dark:text-ink-dark hover:text-signal-500 transition-colors">
                  <Mail size={16} /> {socials.email}
                </a>
                <a href={`tel:${socials.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-ink-light dark:text-ink-dark hover:text-signal-500 transition-colors">
                  <Phone size={16} /> {socials.phone}
                </a>
                <a href={socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-ink-light dark:text-ink-dark hover:text-signal-500 transition-colors">
                  <GithubIcon size={16} /> github.com/Huynhlehoan
                </a>
                <a href={socials.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-ink-light dark:text-ink-dark hover:text-signal-500 transition-colors">
                  <LinkedinIcon size={16} /> linkedin.com/in/huỳnh-lệ-hoan
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-ink-light-dim/12 dark:border-ink-dim/12 bg-paper-50 dark:bg-navy-900 p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-signal-500 mb-3">
                {t('contact.subscribeTitle')}
              </p>
              {subDone ? (
                <p className="flex items-center gap-2 text-sm text-mint-500">
                  <CheckCircle2 size={15} /> {t('contact.subscribed')}
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    placeholder={t('contact.subscribePh')}
                    className="flex-1 min-w-0 rounded-md bg-transparent border border-ink-light-dim/20 dark:border-ink-dim/20 px-3 py-2 text-sm text-ink-light dark:text-ink-dark placeholder:text-ink-light-dim/50 dark:placeholder:text-ink-dim/40 focus:border-signal-500/60"
                  />
                  <button
                    type="submit"
                    className="rounded-md bg-signal-500 hover:bg-signal-600 text-white px-3.5 py-2 text-xs font-medium whitespace-nowrap"
                  >
                    {t('contact.subscribeBtn')}
                  </button>
                </form>
              )}
              {subError && <p className="mt-1.5 text-xs text-signal-500">{subError}</p>}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
