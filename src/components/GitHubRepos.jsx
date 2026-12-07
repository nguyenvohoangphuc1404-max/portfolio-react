import { useRepos } from '../hooks/useRepos.js';
import RepoSkeleton from './RepoSkeleton.jsx';

export default function GitHubRepos({ username }) {
  const { repos, loading, error } = useRepos(username);

  if (loading) return <RepoSkeleton />;
  if (error)
    return (
      <p
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300"
      >
        Không thể tải danh sách repo từ GitHub. Vui lòng thử lại sau.
      </p>
    );
  if (repos.length === 0) return <p>Chưa có repo công khai nào.</p>;

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {repos.slice(0, 6).map((repo) => (
        <li
          key={repo.id}
          className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/80"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-slate-900 transition-colors group-hover:text-brand-700 dark:text-white dark:group-hover:text-brand-50"
              >
                {repo.name}
              </a>
              <span className="rounded-full border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
                Public
              </span>
            </div>
            <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
              {repo.description || 'Kho mã nguồn dự án trên GitHub.'}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            {repo.language ? (
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />
                {repo.language}
              </span>
            ) : (
              <span>Repository</span>
            )}
            <span>★ {repo.stargazers_count}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}