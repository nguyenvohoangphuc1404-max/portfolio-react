import { useEffect, useRef } from 'react';

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="dlg-title"
      className="m-auto w-[94%] max-w-2xl rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/70 backdrop:backdrop-blur-xs dark:border-slate-800 dark:bg-[#0b1120] dark:text-slate-100"
    >
      {project && (
        <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <span className="font-mono text-xs font-bold text-blue-600 dark:text-cyan-400">
                {project.code} · {project.year}
              </span>
              <h3 id="dlg-title" className="mt-1 text-xl font-extrabold">
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="rounded-lg border border-slate-200 px-3 py-1 text-sm font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              ✕
            </button>
          </div>

          <div className="mt-5 space-y-4 text-sm leading-relaxed">
            <div>
              <h4 className="font-bold text-blue-600 dark:text-cyan-400">1. Tổng quan bài toán</h4>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{project.overview}</p>
            </div>
            <div>
              <h4 className="font-bold text-blue-600 dark:text-cyan-400">2. Vai trò cá nhân</h4>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{project.role}</p>
            </div>
            <div>
              <h4 className="font-bold text-blue-600 dark:text-cyan-400">3. Công nghệ & Phần cứng</h4>
              <p className="mt-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                {project.techStack}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
              <h4 className="font-bold text-violet-600 dark:text-violet-400">4. Kiến trúc hệ thống</h4>
              <p className="mt-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                {project.architecture}
              </p>
            </div>
            <div>
              <h4 className="font-bold text-emerald-600 dark:text-emerald-400">5. Kết quả đạt được</h4>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{project.results}</p>
            </div>
            <div>
              <h4 className="font-bold text-amber-600 dark:text-amber-400">6. Hạn chế & Hướng phát triển</h4>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{project.limitations}</p>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-500"
            >
              Xem mã nguồn GitHub ↗
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold dark:border-slate-700"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}