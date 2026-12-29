import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';

const base = 'font-medium underline underline-offset-4 decoration-1 hover:decoration-2';

export default function ProjectLinks({ project, className = '' }) {
  const { t } = useLang();
  const links = Object.entries(project.links);
  if (!project.caseStudyPath && links.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-x-6 gap-y-2 ${className}`}>
      {project.caseStudyPath && (
        <Link to={project.caseStudyPath} aria-label={`${t('projects.caseStudy')}: ${project.title}`} className={base}>
          {t('projects.caseStudy')}
        </Link>
      )}
      {links.map(([key, href]) => (
        <a key={key} href={href} target="_blank" rel="noreferrer" aria-label={`${t(`projects.links.${key}`)}: ${project.title}`} className={base}>
          {t(`projects.links.${key}`)}
        </a>
      ))}
    </div>
  );
}
