import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useLang } from '../context/LangContext.jsx';
import { projects } from '../data/content.js';
import SectionHeading from './SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';

const FILTER_KEYS = ['all', 'fullstack', 'ai', 'qa', 'ux'];

export default function Projects() {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesFilter = filter === 'all' || p.categories.includes(filter);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        q === '' ||
        p.title[lang].toLowerCase().includes(q) ||
        p.desc[lang].toLowerCase().includes(q) ||
        p.tech.some((tc) => tc.toLowerCase().includes(q));
      return matchesFilter && matchesQuery;
    });
  }, [filter, query, lang]);

  return (
    <section id="projects" className="py-24 sm:py-28 bg-ink-light-dim/[0.025] dark:bg-white/[0.02]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow={t('projects.eyebrow')}
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {FILTER_KEYS.map((key) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`font-mono text-xs px-3.5 py-2 rounded-md border transition-colors ${
                  filter === key
                    ? 'bg-signal-500 border-signal-500 text-white'
                    : 'border-ink-light-dim/20 dark:border-ink-dim/20 text-ink-light-dim dark:text-ink-dim hover:border-signal-500/50 hover:text-signal-500'
                }`}
              >
                {t(`projects.filters.${key}`)}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-light-dim dark:text-ink-dim"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="grep..."
              className="w-full font-mono text-xs pl-9 pr-3 py-2.5 rounded-md bg-paper-50 dark:bg-navy-900 border border-ink-light-dim/20 dark:border-ink-dim/20 text-ink-light dark:text-ink-dark placeholder:text-ink-light-dim/60 dark:placeholder:text-ink-dim/50 focus:border-signal-500/60"
            />
          </div>
        </div>

        <motion.div layout className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center font-mono text-sm text-ink-light-dim dark:text-ink-dim">
            {t('projects.empty')}
          </p>
        )}
      </div>
    </section>
  );
}
