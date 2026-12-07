import { useState } from 'react';
import { projects } from './data/projects.js';
import { series } from './data/measurements.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProjectList from './components/ProjectList.jsx';
import About from './components/About.jsx';
import Lab from './components/Lab.jsx';
import LineChart from './components/LineChart.jsx';
import GitHubRepos from './components/GitHubRepos.jsx';
import ContactForm from './components/ContactForm.jsx';
import './index.css';

const categories = ['all', 'IoT', 'Quang học', 'Tự động hóa'];

export default function App() {
  const [activeCat, setActiveCat] = useState('all');
  const [seriesIdx, setSeriesIdx] = useState(0);
  const [count, setCount] = useState(series[0].points.length);
  const [selected, setSelected] = useState(0);
  const [chartType, setChartType] = useState('line');
  const [copiedCsv, setCopiedCsv] = useState(false);

  const shown = projects.filter((p) => activeCat === 'all' || p.category === activeCat);

  const currentSeries = series[seriesIdx];
  const points = currentSeries.points.slice(0, count);
  const avg = (points.reduce((a, b) => a + b, 0) / points.length).toFixed(1);
  const maxVal = Math.max(...points).toFixed(1);
  const minVal = Math.min(...points).toFixed(1);
  const safeSelected = selected < points.length ? selected : 0;

  function handleCopyCsv() {
    const csv = ['Mau,Gia_tri_' + currentSeries.unit, ...points.map((v, i) => `${i + 1},${v}`)].join('\n');
    navigator.clipboard?.writeText(csv);
    setCopiedCsv(true);
    setTimeout(() => setCopiedCsv(false), 2000);
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-[1280px] px-4 py-8 sm:px-8">
        <Hero />

        {/* 03. Featured Projects */}
        <section id="projects" className="mt-14 scroll-mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-cyan-400">
                Core Research Areas
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Dự án nổi bật
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                    activeCat === cat
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-500 dark:border-slate-800 dark:bg-[#0b1120] dark:text-slate-300'
                  }`}
                >
                  {cat === 'all' ? 'Tất cả' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <ProjectList projects={shown} onReset={() => setActiveCat('all')} />
          </div>
        </section>

        {/* 04 - 06. About, Skills Bento Grid, Research Spotlight & Timeline */}
        <About />

        {/* 07. Physics & IoT Lab */}
        <Lab />

        {/* 08. Laboratory Analytics */}
        <section id="analytics" className="mt-14 scroll-mt-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-cyan-400">
                Laboratory Analytics
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Trực quan hóa số liệu đo: {currentSeries.label}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setChartType(chartType === 'line' ? 'bar' : 'line')}
                className="cursor-pointer rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold dark:border-slate-700 dark:bg-[#0b1120]"
              >
                {chartType === 'line' ? 'Chuyển sang Biểu đồ Cột' : 'Chuyển sang Biểu đồ Đường'}
              </button>
              <button
                type="button"
                onClick={handleCopyCsv}
                className="cursor-pointer rounded-xl bg-blue-600/15 px-3.5 py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-600/25 dark:text-cyan-400"
              >
                {copiedCsv ? '✓ Đã sao chép CSV' : 'Sao chép dữ liệu CSV'}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0b1120]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {series.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSeriesIdx(idx);
                      setCount(s.points.length);
                      setSelected(0);
                    }}
                    className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-bold ${
                      idx === seriesIdx
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <label className="flex items-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-300">
                <span>Số mẫu: {count}</span>
                <input
                  type="range"
                  min="3"
                  max={currentSeries.points.length}
                  value={count}
                  className="accent-blue-600"
                  onChange={(e) => setCount(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="mt-5">
              <LineChart
                points={points}
                unit={currentSeries.unit}
                selected={safeSelected}
                onSelect={setSelected}
                chartType={chartType}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs text-slate-500">Trung bình</div>
                <div className="mt-1 font-mono text-lg font-bold text-blue-600 dark:text-cyan-400">
                  {avg} {currentSeries.unit}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs text-slate-500">Cao nhất</div>
                <div className="mt-1 font-mono text-lg font-bold text-emerald-500">
                  {maxVal} {currentSeries.unit}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs text-slate-500">Thấp nhất</div>
                <div className="mt-1 font-mono text-lg font-bold text-violet-500">
                  {minVal} {currentSeries.unit}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs text-slate-500">Số mẫu đang xét</div>
                <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
                  {points.length} mẫu
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 09. GitHub Activity */}
        <section id="repos" className="mt-14 scroll-mt-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-cyan-400">
                Open Source & Code
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                GitHub Overview
              </h2>
            </div>
            <a
              href="https://github.com/nguyenvohoangphuc1404-max"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-bold text-blue-600 hover:underline dark:text-cyan-400"
            >
              View profile (@nguyenvohoangphuc1404-max) ↗
            </a>
          </div>
          <GitHubRepos username="nguyenvohoangphuc1404-max" />
        </section>

        {/* 10. Contact */}
        <section id="contact" className="mt-14 scroll-mt-20">
          <div className="grid gap-8 rounded-3xl border border-slate-200/90 bg-white p-7 dark:border-slate-800 dark:bg-[#0b1120] lg:grid-cols-5 sm:p-10">
            <div className="lg:col-span-2">
              <span className="font-mono text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-cyan-400">
                Contact
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                Let's work together.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Liên hệ để trao đổi về dự án nhúng IoT, mô phỏng quang học hoặc cơ hội hợp tác nghiên cứu và thực tập.
              </p>
              <div className="mt-6 space-y-2.5 text-sm">
                <p className="font-mono text-xs text-slate-500">EMAIL TRỰC TIẾP</p>
                <p className="font-bold text-blue-600 dark:text-cyan-400">
                  nguyenvohoangphuc1404@gmail.com
                </p>
                <p className="pt-2 font-mono text-xs text-slate-500">ĐƠN VỊ</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  ĐH Khoa học Tự nhiên, ĐHQG-HCM
                </p>
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="mt-16 border-t border-slate-200/80 bg-white/50 py-8 dark:border-slate-800 dark:bg-[#060913]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-base font-black text-blue-600 dark:text-cyan-400">
              HP.DEV
            </span>
            <span className="text-xs text-slate-500">
              © 2026 Nguyễn Võ Hoàng Phúc · Physics × Technology
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <a href="#projects" className="hover:text-blue-600 dark:hover:text-cyan-400">Dự án</a>
            <a href="#research" className="hover:text-blue-600 dark:hover:text-cyan-400">Nghiên cứu</a>
            <a href="#lab" className="hover:text-blue-600 dark:hover:text-cyan-400">Phòng Lab</a>
            <a
              href="https://github.com/nguyenvohoangphuc1404-max"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 dark:hover:text-cyan-400"
            >
              GitHub ↗
            </a>
            <a href="#" className="rounded-lg border border-slate-300 px-2.5 py-1 dark:border-slate-700">
              ↑ Đầu trang
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}