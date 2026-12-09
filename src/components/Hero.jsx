import avatarImg from '../assets/avatar.png';

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-7 shadow-sm dark:border-slate-800 dark:bg-[#0b1120]/90 sm:p-12">
      <div className="flex flex-col-reverse items-center justify-between gap-10 lg:flex-row">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 font-mono text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-cyan-400 sm:text-sm lg:justify-start">
            <span>VẬT LÝ TIN HỌC · HỆ THỐNG NHÚNG & QUANG HỌC</span>
            <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              ● Sẵn sàng thực tập
            </span>
          </div>

          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl sm:leading-[1.1]">
            Nguyễn Võ Hoàng Phúc
          </h1>

          <p className="mt-3 text-xl font-extrabold text-blue-600 dark:text-cyan-400 sm:text-2xl">
            Kỹ thuật Hệ thống Nhúng IoT & Mô phỏng Vật lý
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Sinh viên ngành Vật lý học – Chuyên ngành Vật lý Tin học tại Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM. Kết nối thực nghiệm vật lý, lập trình vi điều khiển và phát triển ứng dụng Web hiện đại.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold lg:justify-start">
            <a
              href="tel:0342385910"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
            >
              <span>📞</span>
              <span>0342 385 910</span>
            </a>
            <a
              href="mailto:nguyenvohoangphuc1404@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
            >
              <span>✉️</span>
              <span>nguyenvohoangphuc1404@gmail.com</span>
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <a
              href="#projects"
              className="rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-500 sm:text-base"
            >
              Khám phá dự án ↗
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-400 sm:text-base"
            >
              Gửi lời nhắn
            </a>
            <a
              href="https://github.com/nguyenvohoangphuc1404-max"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-400 sm:text-base"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="shrink-0 text-center">
          <div className="relative mx-auto h-48 w-44 overflow-hidden rounded-2xl border border-blue-500/40 bg-slate-900 p-1 shadow-sm dark:border-cyan-400/35 sm:h-56 sm:w-52">
            <img
              src={avatarImg}
              alt="Ảnh đại diện Nguyễn Võ Hoàng Phúc"
              className="h-full w-full rounded-xl object-cover object-top"
            />
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-8 dark:border-slate-800/80 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 text-center dark:border-slate-800 dark:bg-[#0f172a]">
          <div className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">09+</div>
          <div className="mt-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
            Dự án kỹ thuật & Nghiên cứu
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 text-center dark:border-slate-800 dark:bg-[#0f172a]">
          <div className="text-2xl font-black text-blue-600 dark:text-cyan-400 sm:text-3xl">HCMUS</div>
          <div className="mt-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
            Vật lý Tin học · GPA 7.41 / 10
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 text-center dark:border-slate-800 dark:bg-[#0f172a]">
          <div className="text-2xl font-black text-violet-600 dark:text-violet-400 sm:text-3xl">IoT · Quang học · AI</div>
          <div className="mt-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
            Lĩnh vực chuyên môn
          </div>
        </div>
      </div>
    </section>
  );
}