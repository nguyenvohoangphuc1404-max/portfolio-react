import { useRepos } from '../hooks/useRepos.js';
import RepoSkeleton from './RepoSkeleton.jsx';

export default function GitHubRepos({ username }) {
  const { repos, loading, error } = useRepos(username);

  if (loading) return <RepoSkeleton />;
  if (error) return <p role="alert">Lỗi tải repo.</p>;
  if (repos.length === 0) return <p>Chưa có repo.</p>;

  return (
    <ul className="repo-list grid gap-3 sm:grid-cols-2">
      {repos.slice(0, 6).map((repo) => (
        <li
          key={repo.id}
          className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800"
        >
          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-brand-700 hover:underline dark:text-brand-50"
          >
            {repo.name}
          </a>
          {repo.description && (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {repo.description}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}