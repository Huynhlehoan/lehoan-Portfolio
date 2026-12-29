import { useLang } from '../context/LangContext.jsx';
import { experience } from '../data/content.js';
import SectionHeading from './SectionHeading.jsx';

export default function Experience() {
  const { t, lang } = useLang();
  return (
    <section id="experience" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 grid lg:grid-cols-[1fr_2fr] gap-8">
      <SectionHeading title={t('experience.title')} />
      <div className="space-y-8">
        {experience.map((job) => (
          <article key={job.id}>
            <h3 className="font-display text-2xl font-bold tracking-tight">{job.role}</h3>
            <p className="mt-1 text-dim">{job.company}, {job.when[lang]}</p>
            <p className="mt-3 max-w-[68ch] leading-relaxed">{job.desc[lang]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
