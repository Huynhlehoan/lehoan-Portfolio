import { useEffect } from 'react';
import { ArrowLeft, ExternalLink, PenTool, CircleDot } from 'lucide-react';
import { useLang } from '../context/LangContext.jsx';
import { studysync, images, app } from '../data/studysyncCaseStudy.js';
import Figure from '../components/Figure.jsx';
import PersonaCard from '../components/PersonaCard.jsx';

function Eyebrow({ children }) {
  return (
    <p className="text-xs text-accent mb-3">
      {children}
    </p>
  );
}

function SectionTitle({ eyebrow, title, intro }) {
  return (
    <div className="max-w-2xl mb-10">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
        {title}
      </h2>
      {intro && (
        <p className="mt-3 text-[15px] leading-relaxed text-dim">
          {intro}
        </p>
      )}
    </div>
  );
}

export default function StudySyncCaseStudy() {
  const { lang, t } = useLang();
  const c = studysync[lang];

  useEffect(() => {
    document.title = `${c.title} — UX Case Study | Huynh Le Hoan`;
    window.scrollTo(0, 0);
  }, [c.title]);

  return (
    <main className="pt-28 pb-24">
      {/* Back link */}
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <a
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-xs text-dim hover:text-accent transition-colors"
        >
          <ArrowLeft size={13} /> {c.backToPortfolio}
        </a>
      </div>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 pt-8">
        <div>
          <Eyebrow>{c.kicker}</Eyebrow>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
            {c.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-dim max-w-xl leading-relaxed">
            {c.subtitle}
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-5 border-y border-line py-5">
            {[
              [t('projects.role'), c.role],
              [lang === 'vi' ? 'Nhóm' : 'Team', c.team],
              [lang === 'vi' ? 'Thời gian' : 'Duration', c.duration],
              [lang === 'vi' ? 'Công cụ' : 'Tools', c.tools],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[13px] text-dim">
                  {label}
                </p>
                <p className="mt-1 text-sm text-ink">{value}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[15px] leading-relaxed text-dim">
            {c.myRole}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={studysync.meta.prototype}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-accent text-on-accent hover:opacity-90 px-4 py-2.5 text-sm font-medium transition-colors"
            >
              <ExternalLink size={14} /> {c.viewPrototype}
            </a>
            <a
              href={studysync.meta.figmaDesign}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line hover:border-accent hover:text-accent text-ink px-4 py-2.5 text-sm font-medium transition-colors"
            >
              <PenTool size={14} /> {c.viewDesignFile}
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 mt-16 space-y-20">
        {/* The working app */}
        <section id="app">
          <SectionTitle eyebrow="2026" title={app[lang].title} intro={app[lang].intro} />
          <div className="space-y-10">
            {app[lang].shots.map(([src, alt, caption]) => (
              <Figure key={src} src={src} alt={alt} caption={caption} />
            ))}
          </div>
          <ul className="mt-10 space-y-3 list-disc pl-5 text-[15px] leading-relaxed text-dim">
            {app[lang].notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </section>

        {/* Overview */}
        <section id="overview">
          <SectionTitle eyebrow="01" title={c.overviewTitle} />
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="rounded-md border border-line p-5 bg-surface">
              <p className="text-[13px] text-accent mb-2">
                {c.problemTitle}
              </p>
              <p className="text-[14.5px] leading-relaxed text-dim">{c.problem}</p>
            </div>
            <div className="rounded-md border border-line p-5 bg-surface">
              <p className="text-[13px] text-pass mb-2">
                {c.goalTitle}
              </p>
              <p className="text-[14.5px] leading-relaxed text-dim">{c.goal}</p>
            </div>
          </div>
        </section>

        {/* Understand */}
        <section id="understand">
          <SectionTitle eyebrow="02" title={c.understandTitle} intro={c.understandIntro} />

          <p className="text-xs text-dim mb-3">
            {c.painPointsTitle}
          </p>
          <Figure src={images.painPoints} alt="Four recurring pain points from user research" caption={c.painPointsCaption} />

          <div className="mt-14">
            <p className="font-display text-xl font-semibold text-ink">
              {c.personasTitle}
            </p>
            <p className="mt-2 mb-6 text-[14.5px] leading-relaxed text-dim">
              {c.personasIntro}
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              <PersonaCard persona={c.persona1} image={images.personaNga} />
              <PersonaCard persona={c.persona2} image={images.personaHuy} />
              <PersonaCard persona={c.persona3} image={images.personaNam} />
            </div>
          </div>
        </section>

        {/* Define */}
        <section id="define">
          <SectionTitle eyebrow="03" title={c.defineTitle} intro={c.defineIntro} />

          <div className="rounded-md border border-accent/25 bg-accent/5 p-6 mb-8">
            <p className="text-[13px] text-accent mb-3">
              Goal Statement
            </p>
            <p className="text-[15px] leading-relaxed text-ink">
              <strong>{c.goalStatement.product}</strong> {c.goalStatement.action}, {c.goalStatement.benefit}. {c.goalStatement.measure}.
            </p>
          </div>

          <div className="space-y-3 mb-10">
            {c.problemStatements.map((p, i) => (
              <div key={i} className="flex gap-3 text-[14.5px] leading-relaxed text-dim">
                <span className="text-accent shrink-0">0{i + 1}</span>
                <p>{p}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-dim mb-4">
            {c.userStoriesTitle}
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {c.userStories.map((s, i) => (
              <div key={i} className="rounded-md border border-line p-4 bg-surface">
                <p className="text-[13px] leading-relaxed text-dim">
                  <span className="text-[13px] text-accent">as a</span><br />
                  {s.as}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-dim">
                  <span className="text-[13px] text-accent">i want</span><br />
                  {s.want}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-dim">
                  <span className="text-[13px] text-accent">so that</span><br />
                  {s.so}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Ideate */}
        <section id="ideate">
          <SectionTitle eyebrow="04" title={c.ideateTitle} intro={c.ideateIntro} />
          <div className="space-y-10">
            <Figure src={images.informationArchitecture} alt="Information architecture diagram" caption={c.iaCaption} />
            <Figure src={images.userFlow} alt="User flow for the Schedule module" caption={c.flowCaption} />
          </div>
        </section>

        {/* Design */}
        <section id="design">
          <SectionTitle eyebrow="05" title={c.designTitle} intro={c.designIntro} />
          <div className="space-y-10">
            <Figure src={images.storyboard} alt="UX storyboard" caption={c.storyboardCaption} />
            <div className="grid sm:grid-cols-2 gap-8">
              <Figure src={images.paperWireframes} alt="Paper wireframes" caption={c.paperCaption} wide={false} />
              <Figure src={images.digitalWireframes} alt="Digital wireframes v2" caption={c.digitalCaption} wide={false} />
            </div>
            <Figure src={images.lowFiPrototype} alt="Low-fidelity prototype overview" caption={c.lowfiCaption} />
          </div>
        </section>

        {/* Test */}
        <section id="test">
          <SectionTitle eyebrow="06" title={c.testTitle} intro={c.testIntro} />

          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            <div className="rounded-md border border-line p-5">
              <p className="text-[13px] text-accent mb-3">
                {c.round1Title}
              </p>
              <ul className="space-y-2">
                {c.round1.map((f, i) => (
                  <li key={i} className="flex gap-2 text-[13.5px] leading-relaxed text-dim">
                    <CircleDot size={13} className="mt-1 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-line p-5">
              <p className="text-[13px] text-accent mb-3">
                {c.round2Title}
              </p>
              <ul className="space-y-2">
                {c.round2.map((f, i) => (
                  <li key={i} className="flex gap-2 text-[13.5px] leading-relaxed text-dim">
                    <CircleDot size={13} className="mt-1 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-14">
            {[
              { img: images.mockupTags, title: c.mockupTagsTitle, before: c.mockupTagsBefore, after: c.mockupTagsAfter },
              { img: images.mockupShare, title: c.mockupShareTitle, before: c.mockupShareBefore, after: c.mockupShareAfter },
              { img: images.mockupAnalytics, title: c.mockupAnalyticsTitle, before: c.mockupAnalyticsBefore, after: c.mockupAnalyticsAfter },
            ].map((m, i) => (
              <div key={i}>
                <p className="font-display text-base font-semibold text-ink mb-4">
                  {m.title}
                </p>
                <Figure src={m.img} alt={m.title} />
                <div className="mt-4 grid sm:grid-cols-2 gap-4">
                  <div className="rounded-lg bg-surface p-4">
                    <p className="text-[13px] text-dim mb-1.5">
                      Before
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-dim">{m.before}</p>
                  </div>
                  <div className="rounded-lg bg-surface p-4">
                    <p className="text-[13px] text-pass mb-1.5">
                      After
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-dim">{m.after}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Refine */}
        <section id="refine">
          <SectionTitle eyebrow="07" title={c.refineTitle} />
          <Figure src={images.hiFiPrototype} alt="High-fidelity prototype" caption={c.hifiCaption} />

          <div className="mt-12">
            <p className="font-display text-xl font-semibold text-ink mb-2">
              {c.accessibilityTitle}
            </p>
            <p className="mb-6 text-[14.5px] leading-relaxed text-dim">
              {c.accessibilityIntro}
            </p>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {c.accessibilityPoints.map((p, i) => (
                <div key={i} className="rounded-md border border-line p-4">
                  <p className="text-[13px] text-accent mb-2">0{i + 1}</p>
                  <p className="font-display text-sm font-semibold text-ink mb-1.5">
                    {p.title}
                  </p>
                  <p className="text-[13px] leading-relaxed text-dim">{p.body}</p>
                </div>
              ))}
            </div>
            <Figure src={images.accessibility} alt="Accessibility considerations slide" wide={false} />
          </div>
        </section>

        {/* Reflect */}
        <section id="reflect">
          <SectionTitle eyebrow="08" title={c.reflectTitle} />

          <div className="space-y-8">
            <div>
              <p className="text-[13px] text-accent mb-2">
                {c.impactTitle}
              </p>
              <p className="text-[14.5px] leading-relaxed text-dim">{c.impact}</p>
            </div>
            <div>
              <p className="text-[13px] text-accent mb-2">
                {c.learnedTitle}
              </p>
              <p className="text-[14.5px] leading-relaxed text-dim">{c.learned}</p>
            </div>
            <div>
              <p className="text-[13px] text-accent mb-3">
                {c.nextStepsTitle}
              </p>
              <ol className="space-y-2">
                {c.nextSteps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-[14.5px] leading-relaxed text-dim">
                    <span className="text-accent shrink-0">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="pt-6 border-t border-line flex flex-wrap gap-3">
          <a
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-md border border-line hover:border-accent hover:text-accent text-ink px-4 py-2.5 text-sm font-medium transition-colors"
          >
            <ArrowLeft size={14} /> {c.backToPortfolio}
          </a>
          <a
            href={studysync.meta.prototype}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-accent text-on-accent hover:opacity-90 px-4 py-2.5 text-sm font-medium transition-colors"
          >
            <ExternalLink size={14} /> {c.viewPrototype}
          </a>
        </div>
      </div>
    </main>
  );
}
