
import { useEffect, useState } from 'react';
import RepoSkeleton from './RepoSkeleton.jsx';

const CACHE_KEY = 'hp_github_repos_v2';
const CACHE_TTL = 1000 * 60 * 30;

const customDescriptions = {
  'portfolio-next': 'Trang Portfolio cá nhân sử dụng Next.js, TypeScript và shadcn/ui.',
  'portfolio-react': 'Trang Portfolio cá nhân xây dựng bằng React, Vite và Tailwind CSS, triển khai trên Vercel.',
  'finance-planner': 'Ứng dụng Web quản lý tài chính cá nhân Full-Stack (Next.js, TypeScript, Neon PostgreSQL).',
  'portfolio': 'Phiên bản Portfolio tĩnh giới thiệu hồ sơ học thuật và các dự án nghiên cứu Vật lý Tin học.',
  'game-tu-tien': 'Nguyên mẫu game nhập vai hành động 2D phát triển trên nền tảng HTML5 Canvas và JavaScript.',
  'Game-Trial': 'Dự án thử nghiệm cơ chế điều khiển nhân vật và hệ thống chiến đấu trên trình duyệt Web.',
};

export default function GitHubRepos({ username }) {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;
    const cacheKey = `${CACHE_KEY}:${username}`;

    async function loadRepos() {
      try {
        const cached = localStorage.getItem(cacheKey);

        if (cached) {
          const parsed = JSON.parse(cached);

          if (
            Date.now() - parsed.time < CACHE_TTL &&
            Array.isArray(parsed.data)
          ) {
            return parsed.data;
          }
        }
      } catch {
        // Bỏ qua cache không hợp lệ.
      }

      const res = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
      );

      if (!res.ok) {
        throw new Error('GitHub API error');
      }

      const data = await res.json();
      const filtered = data.filter((r) => !r.fork).slice(0, 6);

      try {
        localStorage.setItem(
          cacheKey,
          JSON.stringify({
            time: Date.now(),
            data: filtered,
          })
        );
      } catch {
        // Vẫn hiển thị nếu không lưu được cache.
      }

      return filtered;
    }

    loadRepos()
      .then((data) => {
        if (!active) return;

        setRepos(data);
        setStatus('success');
      })
      .catch(() => {
        if (active) {
          setStatus('error');
        }
      });

    return () => {
      active = false;
    };
  }, [username]);

  if (status === 'loading') {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <RepoSkeleton />
        <RepoSkeleton />
        <RepoSkeleton />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-[#0b1120] dark:text-slate-300">
        Không thể tải danh sách kho mã nguồn lúc này. Xem trực tiếp tại{' '}
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-blue-600 underline dark:text-cyan-400"
        >
          github.com/{username}
        </a>
        .
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repos.map((repo) => (
        <a
          key={repo.id}
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all hover:border-blue-500/60 dark:border-slate-800 dark:bg-[#0b1120] dark:hover:border-cyan-400/50"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-mono text-base font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-cyan-400">
                {repo.name}
              </h3>

              <span className="rounded-full border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
                Công khai
              </span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {customDescriptions[repo.name] ||
                repo.description ||
                'Kho mã nguồn dự án kỹ thuật và lập trình trên GitHub.'}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
              {repo.language || 'Code'}
            </span>

            <span>★ {repo.stargazers_count}</span>
          </div>
        </a>
      ))}
    </div>
  );
}
