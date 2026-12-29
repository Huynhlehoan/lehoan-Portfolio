import { useLang } from '../context/LangContext.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function About() {
  const { t } = useLang();
  return (
    <section id="about" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 grid lg:grid-cols-[1fr_2fr] gap-8">
      <SectionHeading title={t('about.title')} />
      <div>
        <div className="max-w-[62ch] space-y-4 text-lg leading-relaxed">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
        </div>
        <dl className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-5">
          {t('about.facts').map((f) => (
            <div key={f.label}>
              <dt className="text-sm text-dim">{f.label}</dt>
              <dd className="mt-0.5 font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
