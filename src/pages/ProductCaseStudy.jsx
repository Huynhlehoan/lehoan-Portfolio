import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLang } from '../context/LangContext.jsx';
import { projects } from '../data/content.js';
import { hiennang } from '../data/hiennangCaseStudy.js';
import { mistwing } from '../data/mistwingCaseStudy.js';
import ProjectLinks from '../components/ProjectLinks.jsx';

// Case studies that share one layout. To add one, write its data file and add a route in App.jsx.
const COPY = { hiennang, mistwing };
const h2 = 'font-display text-3xl font-bold tracking-tight';

export default function ProductCaseStudy({ id }) {
  const { lang, t } = useLang();
  const project = projects.find((p) => p.id === id);
  const c = COPY[id][lang];
  const [wide, left, right] = c.shots;

  useEffect(() => {
    document.title = `${project.title}, Huynh Le Hoan`;
  }, [project.title]);

  return (
    <main>
      <div className="on-panel pt-16 text-white" style={{ backgroundColor: project.color }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10">
          <Link to="/#projects" className="inline-flex items-center gap-2 py-2 underline-offset-4 hover:underline">
            <ArrowLeft size={18} aria-hidden="true" /> {t('caseStudy.back')}
          </Link>
          <h1 className="mt-6 font-display text-5xl sm:text-7xl font-extrabold tracking-[-0.03em]">{project.title}</h1>
          <p className="mt-5 max-w-[56ch] text-lg sm:text-xl leading-relaxed">{c.lead}</p>
          {/* The case study link would point back to this page, so only outside links are shown. */}
          <ProjectLinks project={{ ...project, caseStudyPath: undefined }} className="mt-6" />
          <img src={project.image} alt={c.heroAlt} width={1400} height={850} className="mt-10 w-full h-auto rounded-t-md" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 space-y-20">
        <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-5">
          {c.facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-dim">{label}</dt>
              <dd className="mt-0.5 font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        <section>
          <h2 className={h2}>{c.playTitle}</h2>
          <ol className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {c.play.map(([name, body], i) => (
              <li key={name}>
                <h3 className="font-display text-xl font-bold">{i + 1}. {name}</h3>
                <p className="mt-2 leading-relaxed text-dim">{body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            <img src={wide[0]} alt={wide[1]} width={1400} height={850} loading="lazy" className="sm:col-span-2 w-full h-auto rounded-md" />
            <img src={left[0]} alt={left[1]} width={1400} height={850} loading="lazy" className="w-full h-auto rounded-md" />
            <img src={right[0]} alt={right[1]} width={1400} height={850} loading="lazy" className="w-full h-auto rounded-md" />
          </div>
        </section>

        <section>
          <h2 className={h2}>{c.problemsTitle}</h2>
          <div className="mt-4">
            {c.problems.map(([name, body]) => (
              <div key={name} className="grid sm:grid-cols-[1fr_1.7fr] gap-x-8 gap-y-2 py-5 border-b border-line">
                <h3 className="font-semibold text-lg">{name}</h3>
                <p className="leading-relaxed text-dim">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={h2}>{c.limitsTitle}</h2>
          <ul className="mt-4 max-w-[68ch] space-y-3 list-disc pl-5 leading-relaxed">
            {c.limits.map((l) => <li key={l}>{l}</li>)}
          </ul>
          <Link to="/#projects" className="mt-10 inline-block rounded-md border border-ink px-5 py-3 font-medium hover:bg-ink hover:text-bg">
            {t('caseStudy.back')}
          </Link>
        </section>
      </div>
    </main>
  );
}
