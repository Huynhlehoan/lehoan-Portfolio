import { useLang } from '../context/LangContext.jsx';
import { skillGroups } from '../data/content.js';
import SectionHeading from './SectionHeading.jsx';

export default function Skills() {
  const { t, lang } = useLang();
  return (
    <section id="skills" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 grid lg:grid-cols-[1fr_2fr] gap-8">
      <SectionHeading title={t('skills.title')} />
      <dl>
        {skillGroups.map((group) => (
          <div key={group.key} className="grid sm:grid-cols-[12rem_1fr] gap-x-6 gap-y-1 py-3.5 border-b border-line first:border-t">
            <dt className="font-semibold">{group.label[lang]}</dt>
            <dd className="text-dim leading-relaxed">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
