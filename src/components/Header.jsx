import ThemeToggle from './ThemeToggle.jsx';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 -mx-4 mb-6 border-b border-slate-200/80 bg-white/80 px-4 py-3.5 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-slate-900/80 sm:-mx-6 sm:px-6">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white shadow-sm">
            HP
          </span>
          <span>Nguyễn Võ Hoàng Phúc</span>
        </a>

        <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-300 sm:gap-5">
          <a href="#about" className="transition-colors hover:text-brand-700 dark:hover:text-brand-50">
            Giới thiệu
          </a>
          <a href="#projects" className="transition-colors hover:text-brand-700 dark:hover:text-brand-50">
            Dự án
          </a>
          <a href="#repos" className="transition-colors hover:text-brand-700 dark:hover:text-brand-50">
            GitHub
          </a>
          <a href="#lab" className="transition-colors hover:text-brand-700 dark:hover:text-brand-50">
            Phòng Lab
          </a>
          <a href="#measurements" className="transition-colors hover:text-brand-700 dark:hover:text-brand-50">
            Số liệu
          </a>
          <a href="#contact" className="transition-colors hover:text-brand-700 dark:hover:text-brand-50">
            Liên hệ
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}