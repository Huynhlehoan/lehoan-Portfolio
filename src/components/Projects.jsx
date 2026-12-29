import { useState } from 'react';
import { useLang } from '../context/LangContext.jsx';
import { projects } from '../data/content.js';
import SectionHeading from './SectionHeading.jsx';
import FeaturedProject from './FeaturedProject.jsx';
import ProjectItem from './ProjectItem.jsx';

const FILTERS = ['all', 'fullstack', 'frontend', 'ai', 'qa', 'ux'];

export default function Projects() {
  const { t } = useLang();
  const [filter, setFilter] = useState('all');
  const shown = projects.filter((p) => filter === 'all' || p.categories.includes(filter));
  const featured = shown.filter((p) => p.featured);
  const rest = shown.filter((p) => !p.featured);

  return (
    <section id="projects" className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
      <SectionHeading title={t('projects.title')} />
      <div role="group" aria-label={t('projects.filterLabel')} className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((key) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            aria-pressed={filter === key}
            className={`rounded-md border px-4 py-2 text-[15px] font-medium ${
              filter === key ? 'bg-ink border-ink text-bg' : 'border-line text-dim hover:border-ink hover:text-ink'
            }`}
          >
            {t(`projects.filters.${key}`)}
          </button>
        ))}
      </div>

      {featured.length > 0 && (
        <div className="mt-8 space-y-6">
          {featured.map((p) => <FeaturedProject key={p.id} project={p} />)}
        </div>
      )}
      {rest.length > 0 && (
        <div className="mt-10 border-b border-line">
          {rest.map((p) => <ProjectItem key={p.id} project={p} />)}
        </div>
      )}
    </section>
  );
}
