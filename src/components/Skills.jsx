import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext.jsx';
import { skillGroups } from '../data/content.js';
import SectionHeading from './SectionHeading.jsx';

export default function Skills() {
  const { t, lang } = useLang();

  return (
    <section id="skills" className="py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow={t('skills.eyebrow')}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.key}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group rounded-xl border border-ink-light-dim/12 dark:border-ink-dim/12 bg-paper-50 dark:bg-navy-900 p-5 hover:border-signal-500/50 transition-colors"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-signal-500 mb-3">
                0{i + 1} — {group.label[lang]}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="shimmer-on-hover font-mono text-xs px-2.5 py-1 rounded-md bg-ink-light-dim/6 dark:bg-white/5 text-ink-light dark:text-ink-dark group-hover:bg-signal-500/10 group-hover:text-signal-600 dark:group-hover:text-signal-400 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
