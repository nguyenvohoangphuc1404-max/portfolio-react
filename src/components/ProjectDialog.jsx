import { useEffect, useRef } from 'react';

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (project && !dlg.open) dlg.showModal();
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="dlg-title"
      className="m-auto max-w-lg rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl backdrop:bg-slate-900/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="dlg-title" className="text-xl font-bold text-brand-700 dark:text-brand-50">
          {project?.title}
        </h2>
        {project?.year && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {project.year}
          </span>
        )}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {project?.description}
      </p>

      {project?.tags && (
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
      )}

      <form method="dialog" className="mt-6 flex justify-end">
        <button className="rounded bg-brand-700 px-4 py-1.5 text-sm font-medium text-white hover:opacity-90">
          Đóng
        </button>
      </form>
    </dialog>
  );
}