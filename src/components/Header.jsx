import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle.jsx';

const navLinks = [
  { href: '#projects', label: 'Dự án' },
  { href: '#about', label: 'Kỹ năng' },
  { href: '#research', label: 'Nghiên cứu' },
  { href: '#lab', label: 'Phòng Lab' },
  { href: '#analytics', label: 'Số liệu' },
  { href: '#contact', label: 'Liên hệ' },
];

export default function Header() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.round((window.scrollY / total) * 100)));
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl transition-colors dark:border-slate-800/80 dark:bg-[#060913]/85">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
        <a href="#" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/40 bg-blue-600/15 font-mono text-xs font-black text-blue-600 dark:text-cyan-400">
            {'</>'}
          </span>
          <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-500 bg-clip-text font-mono font-black text-transparent dark:from-blue-400 dark:via-cyan-400 dark:to-violet-400">
            HP.DEV
          </span>
        </a>

        <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-300 sm:gap-6">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-blue-600 dark:hover:text-cyan-400"
            >
              {item.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
      </div>

      {/* Thanh tiến trình cuộn trang */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-violet-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}