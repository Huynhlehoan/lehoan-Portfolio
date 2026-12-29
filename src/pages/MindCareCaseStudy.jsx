import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, X } from 'lucide-react';
import { useLang } from '../context/LangContext.jsx';
import { projects } from '../data/content.js';
import { mindcare } from '../data/mindcareCaseStudy.js';

const project = projects.find((p) => p.id === 'mindcare');
const h2 = 'font-display text-3xl font-bold tracking-tight';

export default function MindCareCaseStudy() {
  const { lang, t } = useLang();
  const c = mindcare[lang];

  useEffect(() => {
    document.title = 'MindCare, Huynh Le Hoan';
  }, []);

  return (
    <main>
      <div className="on-panel pt-16 text-white" style={{ backgroundColor: project.color }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10">
          <Link to="/#projects" className="inline-flex items-center gap-2 py-2 underline-offset-4 hover:underline">
            <ArrowLeft size={18} aria-hidden="true" /> {t('caseStudy.back')}
          </Link>
          <h1 className="mt-6 font-display text-5xl sm:text-7xl font-extrabold tracking-[-0.03em]">MindCare</h1>
          <p className="mt-5 max-w-[56ch] text-lg sm:text-xl leading-relaxed">{c.lead}</p>
          <img
            src={project.image}
            alt={c.imageAlt}
            width={project.imageSize[0]}
            height={project.imageSize[1]}
            className="mt-10 w-full h-auto rounded-t-md"
          />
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
          <h2 className={h2}>{c.problemTitle}</h2>
          <div className="mt-4 max-w-[68ch] space-y-4 text-lg leading-relaxed">
            {c.problem.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>

        <section>
          <h2 className={h2}>{c.accessTitle}</h2>
          <p className="mt-4 max-w-[68ch] leading-relaxed text-dim">{c.accessIntro}</p>
          <table className="mt-6 w-full text-left bg-surface border border-line text-[15px] sm:text-base">
            <thead>
              <tr>
                {c.accessHead.map((label) => (
                  <th key={label} scope="col" className="p-3 sm:p-4 border-b border-line font-semibold">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.accessRows.map(([role, ...cells]) => (
                <tr key={role} className="border-b border-line last:border-0">
                  <th scope="row" className="p-3 sm:p-4 font-medium">{role}</th>
                  {cells.map((can, i) => {
                    const Icon = can ? Check : X;
                    return (
                      <td key={c.accessHead[i + 1]} className={`p-3 sm:p-4 ${can ? 'text-pass font-medium' : 'text-dim'}`}>
                        <Icon size={18} strokeWidth={2.5} aria-hidden="true" className="inline mr-2 -mt-0.5" />
                        {can ? c.yes : c.no}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 max-w-[68ch] leading-relaxed text-dim">{c.accessNote}</p>
        </section>

        <section>
          <h2 className={h2}>{c.reportTitle}</h2>
          <p className="mt-4 max-w-[68ch] leading-relaxed text-dim">{c.reportIntro}</p>
          <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.steps.map(([name, body], i) => (
              <li key={name} className="border-t-4 border-pass pt-4">
                <h3 className="font-display text-xl font-bold">{i + 1}. {name}</h3>
                <p className="mt-2 leading-relaxed text-dim">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className={h2}>{c.decisionsTitle}</h2>
          <div className="mt-4">
            {c.decisions.map(([name, body]) => (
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
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={project.links.demo} target="_blank" rel="noreferrer" className="rounded-md bg-accent text-on-accent px-5 py-3 font-medium hover:opacity-90">
              {c.demo}
            </a>
            <a href={project.links.gitlab} target="_blank" rel="noreferrer" className="rounded-md border border-ink px-5 py-3 font-medium hover:bg-ink hover:text-bg">
              {c.source}
            </a>
            <Link to="/#projects" className="rounded-md border border-ink px-5 py-3 font-medium hover:bg-ink hover:text-bg">
              {t('caseStudy.back')}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
