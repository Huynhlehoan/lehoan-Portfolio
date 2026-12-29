import { useLang } from '../context/LangContext.jsx';
import ProjectLinks from './ProjectLinks.jsx';

export default function FeaturedProject({ project }) {
  const { lang } = useLang();

  return (
    <article
      className="on-panel rounded-md overflow-hidden text-white grid lg:grid-cols-[1fr_1.45fr]"
      style={{ backgroundColor: project.color }}
    >
      <div className="p-6 sm:p-9">
        <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">{project.title}</h3>
        <p className="mt-2 text-[15px] text-white/85">
          {project.role[lang]}
          <br />
          {project.when[lang]}
        </p>
        <p className="mt-5 leading-relaxed">{project.desc[lang]}</p>
        <ul className="mt-5 space-y-2 list-disc pl-5 marker:text-white/60">
          {project.points[lang].map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-relaxed text-white/85">{project.tech.join(', ')}</p>
        <ProjectLinks project={project} className="mt-6" />
      </div>
      <div className="px-6 pb-6 sm:px-9 sm:pb-9 lg:p-8 lg:pl-0 flex items-center">
          <img
            src={project.image}
            alt={project.alt[lang]}
            width={project.imageSize[0]}
            height={project.imageSize[1]}
            loading="lazy"
            className="w-full h-auto rounded"
          />
        </div>
    </article>
  );
}
