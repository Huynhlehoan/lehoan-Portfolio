import { useLang } from '../context/LangContext.jsx';
import IslandMap from './IslandMap.jsx';
import ProjectLinks from './ProjectLinks.jsx';

export default function ProjectItem({ project }) {
  const { lang } = useLang();

  return (
    <article className="grid sm:grid-cols-[15rem_1fr] lg:grid-cols-[19rem_1fr] gap-5 sm:gap-8 py-8 border-t border-line">
      {project.image ? (
        <img
          src={project.image}
          alt={project.alt[lang]}
          width={project.imageSize[0]}
          height={project.imageSize[1]}
          loading="lazy"
          className={`w-full rounded border border-line bg-surface ${
            // Portrait phone screenshots sit whole inside a landscape frame.
            project.imageSize[0] < project.imageSize[1] ? 'aspect-[16/10] object-contain' : 'h-auto'
          }`}
        />
      ) : (
        <IslandMap />
      )}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <h3 className="font-display text-2xl font-bold tracking-tight">{project.title}</h3>
          <p className="text-[15px] text-dim">{project.role[lang]}</p>
        </div>
        <p className="mt-2 max-w-[68ch] leading-relaxed">{project.desc[lang]}</p>
        <p className="mt-3 text-sm text-dim">{project.tech.join(', ')}</p>
        <ProjectLinks project={project} className="mt-4 text-accent" />
      </div>
    </article>
  );
}
