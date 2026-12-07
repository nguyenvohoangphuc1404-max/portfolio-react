import { useState } from 'react';
import { projects } from './data/projects.js';
import { series } from './data/measurements.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import TagFilter from './components/TagFilter.jsx';
import ProjectList from './components/ProjectList.jsx';
import GitHubRepos from './components/GitHubRepos.jsx';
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
    <div className="container">
      <Header />
      <Hero />

      <section id="projects" className="section">
        <h2 className="text-2xl font-bold">Dự án của mình</h2>
        <div className="toolbar">
          <TagFilter tags={tags} activeTag={activeTag} onChange={setActiveTag} />
          <input
            type="search"
            className="search-input"
            placeholder="Tìm theo tên dự án..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <p className="count-info">Đang hiện {shown.length} dự án</p>
        <ProjectList projects={shown} onReset={resetFilters} />
      </section>

      <section id="repos" className="section">
        <h2 className="mb-4 text-2xl font-bold">Repo GitHub</h2>
        <GitHubRepos username="nguyenvohoangphuc1404-max" />
      </section>

      <section id="measurements" className="section">
        <h2 className="mb-3 text-2xl font-bold">
          Số liệu đo: {currentSeries.label}
        </h2>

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

        <div className="chart-controls">
          <label>
            Số điểm hiển thị: <strong>{count}</strong>
            <input
              type="range"
              min="3"
              max={currentSeries.points.length}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            />
          </label>
        </div>

        <LineChart
          points={points}
          unit={currentSeries.unit}
          selected={safeSelected}
          onSelect={setSelected}
        />

        <div className="stats">
          <span>Số điểm: <strong>{points.length}</strong></span>
          <span>Trung bình: <strong>{avg} {currentSeries.unit}</strong></span>
          <span>
            Điểm đang chọn (#{safeSelected + 1}):{' '}
            <strong>{points[safeSelected]} {currentSeries.unit}</strong>
          </span>
        </div>
      </section>

      <section id="contact" className="section">
        <h2 className="mb-4 text-2xl font-bold">Liên hệ</h2>
        <ContactForm />
      </section>
    </div>
  );
}