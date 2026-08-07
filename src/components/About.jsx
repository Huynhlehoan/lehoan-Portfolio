import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function About() {
  const { t } = useLang();
  const facts = t('about.facts');

  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow={t('about.eyebrow')} title={t('about.title')} />

        <div className="mt-14 grid md:grid-cols-2 gap-12 items-start">

          {/* ── Bio paragraphs ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="space-y-5 text-[15px] leading-relaxed text-ink-light-dim dark:text-ink-dim"
          >
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>{t('about.p3')}</p>
          </motion.div>

          {/* ── Quick facts table ───────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-xl border border-ink-light-dim/12 dark:border-ink-dim/12 divide-y divide-ink-light-dim/10 dark:divide-ink-dim/10 overflow-hidden"
          >
            <p className="px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-signal-500 bg-ink-light-dim/[0.03] dark:bg-white/[0.03]">
              {t('about.factsTitle')}
            </p>
            {facts.map((f) => (
              <div key={f.label} className="flex items-center justify-between px-5 py-3.5">
                <span className="font-mono text-xs text-ink-light-dim dark:text-ink-dim">
                  {f.label}
                </span>
                <span className="text-sm text-ink-light dark:text-ink-dark text-right">
                  {f.value}
                </span>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
