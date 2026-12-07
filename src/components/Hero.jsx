import avatarImg from '../assets/avatar.png';

const skills = [
  'ESP32 / IoT',
  'Python',
  'MATLAB',
  'Đo lường Quang học',
  'React & Tailwind',
  'C++',
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-brand-50/70 via-white to-slate-50 p-7 shadow-sm dark:border-slate-800 dark:from-slate-800/90 dark:via-slate-900 dark:to-slate-900 sm:p-10">
      <div className="flex flex-col-reverse items-center justify-between gap-8 md:flex-row">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-700 dark:border-brand-500/40 dark:bg-brand-700/20 dark:text-brand-50">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            Vật lý học – Chuyên ngành Vật lý Tin học · ĐH Khoa học Tự nhiên, ĐHQG-HCM
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Xin chào, mình là{' '}
            <span className="bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text text-transparent dark:from-brand-50 dark:to-brand-500">
              Nguyễn Võ Hoàng Phúc
            </span>
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Đam mê thiết kế hệ thống nhúng IoT (ESP32), đo lường phổ quang học, mô phỏng dữ liệu khoa học và xây dựng ứng dụng Web hiện đại.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-slate-200 bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 shadow-2xs dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <a
              href="#projects"
              className="rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-500"
            >
              Khám phá dự án
            </a>
            <a
              href="https://github.com/nguyenvohoangphuc1404-max"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-brand-700 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-brand-50 dark:hover:text-brand-50"
            >
              GitHub Cá nhân ↗
            </a>
          </div>
        </div>

        <div className="shrink-0">
          <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg ring-2 ring-brand-500/30 dark:border-slate-800 sm:h-48 sm:w-48">
            <img
              src={avatarImg}
              alt="Ảnh chân dung Nguyễn Võ Hoàng Phúc"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}