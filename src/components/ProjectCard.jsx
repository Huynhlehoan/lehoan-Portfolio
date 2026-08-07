import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, CircleDot, CircleCheck, CirclePlay, ArrowUpRight, PenTool } from 'lucide-react';
import { useLang } from '../context/LangContext.jsx';
import { GithubIcon } from './icons/BrandIcons.jsx';

const statusIcon = {
  shipped: CircleCheck,
  building: CirclePlay,
  designed: CircleDot,
};

const statusColor = {
  shipped: 'text-mint-500',
  building: 'text-signal-500',
  designed: 'text-ink-light-dim dark:text-ink-dim',
};

function initials(str) {
  return str
    .split(' ')
    .filter((w) => /[A-Za-zÀ-ỹ]/.test(w[0]))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

// Deterministic accent gradient per project id, mint/signal/indigo mix — avoids one flat repeated look
const gradients = {
  mindcare: 'from-signal-500/25 via-navy-700 to-navy-900',
  cosmetics: 'from-mint-500/20 via-navy-700 to-navy-900',
  zaloforedu: 'from-signal-500/20 via-navy-800 to-navy-900',
  'selenium-grid': 'from-mint-500/25 via-navy-800 to-navy-900',
  studysync: 'from-signal-500/15 via-mint-500/10 to-navy-900',
  taphoa: 'from-mint-500/20 via-signal-500/10 to-navy-900',
};

// Map project id → public image path (undefined = no image, use gradient fallback)
const projectImages = {
  mindcare: '/Mindcare.jpeg',
  cosmetics: '/comestic.jpeg',
  zaloforedu: '/zalo.jpeg',
  'selenium-grid': '/Selenium.png',
  taphoa: '/taphoa.jpeg',
};

export default function ProjectCard({ project, index }) {
  const { t, lang } = useLang();
  const StatusIcon = statusIcon[project.status];
  const imgSrc = projectImages[project.id];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, delay: (index % 6) * 0.05 }}
      whileHover={{ y: -4 }}
      className="group rounded-xl overflow-hidden border border-ink-light-dim/12 dark:border-ink-dim/12 bg-paper-50 dark:bg-navy-900 hover:border-signal-500/40 hover:shadow-lg hover:shadow-signal-500/5 transition-all"
    >
      <div className="relative h-44 overflow-hidden">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={project.title.en}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${gradients[project.id] || 'from-navy-700 to-navy-900'} flex items-center justify-center`}
          >
            <span className="font-display text-4xl font-bold text-white/25 select-none">
              {initials(project.title.en)}
            </span>
          </div>
        )}
        {/* Gradient overlay so status badge is always legible */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <span
          className={`absolute top-3 right-3 flex items-center gap-1.5 font-mono text-[11px] px-2 py-1 rounded-full bg-navy-950/60 backdrop-blur-sm ${statusColor[project.status]}`}
        >
          <StatusIcon size={11} />
          {t(`projects.status.${project.status}`)}
        </span>
      </div>


      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-ink-light dark:text-ink-dark">
            {project.title[lang]}
          </h3>
        </div>
        <p className="mt-1 font-mono text-[11px] text-signal-500">{project.subtitle[lang]}</p>

        <p className="mt-3 text-[13.5px] leading-relaxed text-ink-light-dim dark:text-ink-dim">
          {project.desc[lang]}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((tc) => (
            <span
              key={tc}
              className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-ink-light-dim/6 dark:bg-white/5 text-ink-light-dim dark:text-ink-dim"
            >
              {tc}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="font-mono text-[11px] text-ink-light-dim dark:text-ink-dim">
            {t('projects.role')}: {project.role}
          </span>
          <div className="flex items-center gap-3">
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
                className="text-ink-light-dim dark:text-ink-dim hover:text-signal-500 transition-colors"
                aria-label={t('projects.demo')}
                title={t('projects.demo')}
              >
                <ExternalLink size={16} />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="text-ink-light-dim dark:text-ink-dim hover:text-signal-500 transition-colors"
                aria-label={project.caseStudyPath ? 'Figma design file' : t('projects.source')}
                title={project.caseStudyPath ? 'Figma design file' : t('projects.source')}
              >
                {project.caseStudyPath ? <PenTool size={16} /> : <GithubIcon size={16} />}
              </a>
            )}
          </div>
        </div>

        {project.caseStudyPath && (
          <Link
            to={project.caseStudyPath}
            className="mt-4 flex items-center justify-between rounded-md bg-signal-500/10 hover:bg-signal-500/15 px-3.5 py-2.5 text-signal-600 dark:text-signal-400 transition-colors"
          >
            <span className="font-mono text-xs font-medium">
              {lang === 'vi' ? 'Xem Case Study' : 'View Case Study'}
            </span>
            <ArrowUpRight size={14} />
          </Link>
        )}
      </div>
    </motion.article>
  );
}
