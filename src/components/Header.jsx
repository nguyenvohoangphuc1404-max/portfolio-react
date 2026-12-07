import ThemeToggle from './ThemeToggle.jsx';

export default function Header() {
  return (
    <header className="header">
      <div className="brand dark:text-white">Nguyễn Võ Hoàng Phúc</div>
      <nav className="nav items-center">
        <a href="#projects">Dự án</a>
        <a href="#repos">Repo GitHub</a>
        <a href="#measurements">Số liệu đo</a>
        <a href="#contact">Liên hệ</a>
        <ThemeToggle />
      </nav>
    </header>
  );
}