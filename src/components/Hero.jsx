import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import PageChecks from './PageChecks.jsx';

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-20 grid lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-16 items-center">
      <div>
        <h1 className="font-display text-[2.6rem] sm:text-6xl lg:text-[4.1rem] leading-[1.1] font-extrabold tracking-[-0.03em]">
          {t('hero.title')}
        </h1>
        <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-dim">{t('hero.bio')}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/#projects" className="rounded-md bg-accent text-on-accent px-6 py-3 font-medium hover:opacity-90">
            {t('hero.ctaProjects')}
          </Link>
          <Link to="/#contact" className="rounded-md border border-ink px-6 py-3 font-medium hover:bg-ink hover:text-bg">
            {t('hero.ctaContact')}
          </Link>
        </div>
      </div>
      <PageChecks />
    </section>
  );
}
