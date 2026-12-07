import avatarImg from '../assets/avatar.png';

const skills = [
  { name: 'ESP32 / IoT', color: 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300' },
  { name: 'Python', color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' },
  { name: 'MATLAB', color: 'border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-300' },
  { name: 'Đo lường Quang học', color: 'border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300' },
  { name: 'React & Tailwind', color: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300' },
  { name: 'C / C++', color: 'border-slate-500/30 bg-slate-500/10 text-slate-700 dark:text-slate-300' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/80 p-8 shadow-xl shadow-slate-200/40 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-black/40 sm:p-11">
      {/* Vệt sáng trang trí góc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-brand-500/20 to-accent-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gradient-to-tr from-brand-700/15 to-cyan-500/15 blur-3xl"
      />

      <div className="relative flex flex-col-reverse items-center justify-between gap-9 md:flex-row">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3.5 py-1 text-xs font-semibold text-brand-700 dark:text-blue-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            Vật lý học – Vật lý Tin học · ĐH Khoa học Tự nhiên, ĐHQG-HCM
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.15]">
            Xin chào, mình là{' '}
            <span className="bg-gradient-to-r from-brand-700 via-brand-500 to-accent-500 bg-clip-text text-transparent">
              Nguyễn Võ Hoàng Phúc
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Nghiên cứu & phát triển hệ thống nhúng IoT (ESP32), đo lường phổ quang học, mô phỏng dữ liệu khoa học và xây dựng ứng dụng Web hiện đại.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
            {skills.map((skill) => (
              <span
                key={skill.name}
                className={`rounded-lg border px-3 py-1 text-xs font-semibold transition-transform hover:-translate-y-0.5 ${skill.color}`}
              >
                {skill.name}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 md:justify-start">
            <a
              href="#projects"
              className="rounded-xl bg-gradient-to-r from-brand-700 to-brand-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-all hover:-translate-y-0.5 hover:shadow-brand-500/40"
            >
              Khám phá dự án
            </a>
            <a
              href="https://github.com/nguyenvohoangphuc1404-max"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-300 bg-white/90 px-6 py-3 text-sm font-bold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:text-white"
            >
              GitHub Cá nhân ↗
            </a>
          </div>
        </div>

        {/* Khung Avatar có vòng hào quang gradient */}
        <div className="relative shrink-0">
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-brand-700 via-brand-500 to-accent-500 opacity-75 blur-sm" />
          <div className="relative h-44 w-44 overflow-hidden rounded-full border-4 border-white bg-slate-900 shadow-2xl dark:border-slate-900 sm:h-52 sm:w-52">
            <img
              src={avatarImg}
              alt="Ảnh chân dung Nguyễn Võ Hoàng Phúc"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}