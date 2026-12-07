export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md dark:border-slate-700 dark:bg-slate-800">
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold text-brand-700 dark:text-brand-50">
            {project.title}
          </h3>
          {project.year && (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {project.year}
            </span>
          )}
        </div>
        {project.description && (
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {project.description}
          </p>
        )}
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-slate-300 px-2 py-0.5 text-xs dark:border-slate-600"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={onOpen}
        className="mt-4 self-start text-sm font-medium text-brand-700 underline hover:opacity-80 dark:text-brand-50"
      >
        Xem chi tiết
      </button>
    </article>
  );
}