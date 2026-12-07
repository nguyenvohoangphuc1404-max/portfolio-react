import ThemeToggle from './ThemeToggle.jsx';

export default function Header() {
  return (
    <header className="sticky top-3 z-40 mb-8 rounded-2xl border border-slate-200/80 bg-white/75 px-5 py-3.5 shadow-sm backdrop-blur-xl transition-colors dark:border-slate-800/80 dark:bg-slate-900/75">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-center gap-3 text-base font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-700 via-brand-500 to-accent-500 text-sm font-black text-white shadow-md shadow-brand-500/20">
            HP
          </span>
          <span>Nguyễn Võ Hoàng Phúc</span>
        </a>

        <nav className="flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-600 dark:text-slate-300 sm:gap-6">
          <a href="#about" className="transition-colors hover:text-brand-700 dark:hover:text-brand-500">
            Giới thiệu
          </a>
          <a href="#projects" className="transition-colors hover:text-brand-700 dark:hover:text-brand-500">
            Dự án
          </a>
          <a href="#repos" className="transition-colors hover:text-brand-700 dark:hover:text-brand-500">
            GitHub
          </a>
          <a href="#lab" className="transition-colors hover:text-brand-700 dark:hover:text-brand-500">
            Phòng Lab
          </a>
          <a href="#measurements" className="transition-colors hover:text-brand-700 dark:hover:text-brand-500">
            Số liệu
          </a>
          <a href="#contact" className="transition-colors hover:text-brand-700 dark:hover:text-brand-500">
            Liên hệ
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}