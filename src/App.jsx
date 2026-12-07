import { useState } from 'react';
import { projects } from './data/projects.js';
import { series } from './data/measurements.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import TagFilter from './components/TagFilter.jsx';
import ProjectList from './components/ProjectList.jsx';
import GitHubRepos from './components/GitHubRepos.jsx';
import Lab from './components/Lab.jsx';
import LineChart from './components/LineChart.jsx';
import ContactForm from './components/ContactForm.jsx';
import './index.css';

const tags = [...new Set(projects.flatMap((p) => p.tags))];

export default function App() {
  const [activeTag, setActiveTag] = useState('all');
  const [query, setQuery] = useState('');

  const [seriesIdx, setSeriesIdx] = useState(0);
  const [count, setCount] = useState(series[0].points.length);
  const [selected, setSelected] = useState(0);

  const shown = projects
    .filter((p) => activeTag === 'all' || p.tags.includes(activeTag))
    .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));

  const currentSeries = series[seriesIdx];
  const points = currentSeries.points.slice(0, count);
  const avg = (points.reduce((a, b) => a + b, 0) / points.length).toFixed(1);
  const safeSelected = selected < points.length ? selected : 0;

  function resetFilters() {
    setActiveTag('all');
    setQuery('');
  }

  return (
    <div className="min-h-screen px-4 pb-12 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Header />
        <Hero />
        <About />

        <section id="projects" className="mt-16 scroll-mt-20 border-t border-slate-200/80 pt-12 dark:border-slate-800">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Dự án nổi bật
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Các đề tài nghiên cứu vật lý, hệ thống nhúng IoT và phát triển phần mềm
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              Đang hiện {shown.length} / {projects.length} dự án
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40">
            <TagFilter tags={tags} activeTag={activeTag} onChange={setActiveTag} />
            <input
              type="search"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-700 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:w-64"
              placeholder="Tìm theo tên dự án..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="mt-6">
            <ProjectList projects={shown} onReset={resetFilters} />
          </div>
        </section>

        <section id="repos" className="mt-16 scroll-mt-20 border-t border-slate-200/80 pt-12 dark:border-slate-800">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Kho mã nguồn GitHub
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Cập nhật tự động từ tài khoản @nguyenvohoangphuc1404-max
            </p>
          </div>
          <GitHubRepos username="nguyenvohoangphuc1404-max" />
        </section>

        <Lab />

        <section id="measurements" className="mt-16 scroll-mt-20 border-t border-slate-200/80 pt-12 dark:border-slate-800">
          <div className="mb-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Trực quan hóa số liệu đo: {currentSeries.label}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Kéo thanh trượt để thay đổi số mẫu hoặc nhấp trực tiếp vào từng điểm dữ liệu trên đồ thị
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="filters">
                {series.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={idx === seriesIdx ? 'active' : ''}
                    onClick={() => {
                      setSeriesIdx(idx);
                      setCount(s.points.length);
                      setSelected(0);
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <label className="flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                <span>
                  Số điểm: <strong className="text-brand-700 dark:text-brand-50">{count}</strong>
                </span>
                <input
                  type="range"
                  min="3"
                  max={currentSeries.points.length}
                  value={count}
                  className="accent-brand-700"
                  onChange={(e) => setCount(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="mt-5 overflow-x-auto">
              <LineChart
                points={points}
                unit={currentSeries.unit}
                selected={safeSelected}
                onSelect={setSelected}
              />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/70">
                <div className="text-xs text-slate-500 dark:text-slate-400">Tổng số mẫu</div>
                <div className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  {points.length} điểm
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/70">
                <div className="text-xs text-slate-500 dark:text-slate-400">Giá trị trung bình</div>
                <div className="mt-1 text-lg font-bold text-brand-700 dark:text-brand-50">
                  {avg} {currentSeries.unit}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/70">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Điểm đang chọn (#{safeSelected + 1})
                </div>
                <div className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  {points[safeSelected]} {currentSeries.unit}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-16 scroll-mt-20 border-t border-slate-200/80 pt-12 dark:border-slate-800">
          <div className="grid gap-8 md:grid-cols-5">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Kết nối & Liên hệ
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Bạn có câu hỏi về các dự án IoT, mô phỏng quang học hoặc muốn trao đổi học thuật? Hãy để lại lời nhắn nhé.
              </p>
              <div className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <p>
                  <strong className="text-slate-900 dark:text-white">Email:</strong>{' '}
                  nguyenvohoangphuc1404@gmail.com
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-white">Đơn vị:</strong>{' '}
                  ĐH Khoa học Tự nhiên, ĐHQG-HCM
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-800/60 md:col-span-3">
              <ContactForm />
            </div>
          </div>
        </section>

        <footer className="mt-16 border-t border-slate-200/80 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © 2026 Nguyễn Võ Hoàng Phúc · Xây dựng với React, Vite & Tailwind CSS v4
        </footer>
      </div>
    </div>
  );
}