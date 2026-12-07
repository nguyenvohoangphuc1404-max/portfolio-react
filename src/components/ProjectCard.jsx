import ProjectVisual from './ProjectVisual.jsx';

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all hover:border-blue-500/60 dark:border-slate-800 dark:bg-[#0b1120] dark:hover:border-cyan-400/50">
      <div>
        <ProjectVisual id={project.id} image={project.image} title={project.title} />

        <div className="font-mono text-[11px] font-bold tracking-wider text-blue-600 uppercase dark:text-cyan-400">
          {project.code}
        </div>

        <h3 className="mt-1.5 text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-cyan-400">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800/90 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          GitHub ↗
        </a>
        <button
          type="button"
          onClick={onOpen}
          className="cursor-pointer text-sm font-bold text-blue-600 hover:text-blue-500 dark:text-cyan-400"
        >
          Chi tiết ↗
        </button>
      </div>
    </article>
  );
}