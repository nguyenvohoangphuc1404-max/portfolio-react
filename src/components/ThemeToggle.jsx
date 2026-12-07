import { useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export default function ThemeToggle() {
  const [dark, setDark] = useLocalStorage('dark', false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <button
      type="button"
      aria-pressed={dark}
      onClick={() => setDark(!dark)}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-brand-700 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-brand-50 dark:hover:text-brand-50"
    >
      <span aria-hidden="true">{dark ? '☀️' : '🌙'}</span>
      <span>{dark ? 'Sáng' : 'Tối'}</span>
    </button>
  );
}