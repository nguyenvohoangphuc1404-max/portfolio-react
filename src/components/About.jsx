export default function About() {
  return (
    <section
      id="about"
      className="mt-16 scroll-mt-20 border-t border-slate-200/80 pt-12 dark:border-slate-800"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Giới thiệu & Định hướng
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Kết hợp tư duy vật lý thực nghiệm với kỹ thuật lập trình nhúng và phát triển phần mềm
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
          <h3 className="text-base font-bold text-brand-700 dark:text-brand-50">
            Học vấn & Chuyên ngành
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Mình hiện là sinh viên ngành{' '}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Vật lý học – Chuyên ngành Vật lý Tin học
            </strong>{' '}
            tại Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM. Mình tập trung vào việc ứng dụng tin học, cảm biến và vi điều khiển để tự động hóa các phép đo vật lý và xử lý dữ liệu khoa học.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span>Hệ thống nhúng & IoT thời gian thực (ESP32, MQTT, Web Serial)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span>Đo lường quang phổ LED, Diode Laser & mô phỏng MATLAB</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span>Phát triển giao diện Web trực quan hóa dữ liệu (React, Next.js)</span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Phần cứng & IoT
            </span>
            <div className="mt-3">
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                ESP32 / S3
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Cảm biến quang, siêu âm, I2S audio, ThingsBoard
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Mô phỏng & Dữ liệu
            </span>
            <div className="mt-3">
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                Python & MATLAB
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Xử lý tín hiệu, khớp phổ Gaussian, IES TM-30-18
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Phát triển Web
            </span>
            <div className="mt-3">
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                React & Tailwind
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Component hóa, Custom Hooks, chuẩn Accessibility
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Lập trình hệ thống
            </span>
            <div className="mt-3">
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                C / C++ & SQL
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Lập trình hướng đối tượng OOP, cơ sở dữ liệu quan hệ
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}