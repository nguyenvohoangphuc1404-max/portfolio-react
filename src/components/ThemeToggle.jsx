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
      className="rounded border border-slate-300 px-3 py-1 text-sm dark:border-slate-600"
    >
      {dark ? 'Chế độ sáng' : 'Chế độ tối'}
    </button>
  );
}