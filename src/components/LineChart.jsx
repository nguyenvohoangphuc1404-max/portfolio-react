import { useId, useState } from 'react';

export default function LineChart({ points, unit, selected, onSelect, chartType = 'line' }) {
  const uid = useId();
  const [hovered, setHovered] = useState(null);

  const w = 680;
  const h = 230;
  const pad = 36;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;

  const coords = points.map((v, i) => ({
    x: pad + (i * (w - pad * 2)) / Math.max(points.length - 1, 1),
    y: h - pad - ((v - min) / span) * (h - pad * 2),
    v,
  }));

  const polyPoints = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const areaPoints = `${coords[0].x},${h - pad} ${polyPoints} ${coords[coords.length - 1].x},${h - pad}`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label="Biểu đồ trực quan hóa số liệu đo"
      className="h-auto w-full select-none"
    >
      <defs>
        <linearGradient id={`areaGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
        </linearGradient>
      </defs>

      {/* Đường lưới ngang */}
      {[0, 0.5, 1].map((ratio) => {
        const yPos = h - pad - ratio * (h - pad * 2);
        const val = (min + ratio * span).toFixed(1);
        return (
          <g key={ratio}>
            <line
              x1={pad}
              y1={yPos}
              x2={w - pad}
              y2={yPos}
              stroke="#64748b"
              strokeOpacity="0.2"
              strokeDasharray="4 4"
            />
            <text x={4} y={yPos + 4} fontSize="10" fill="#64748b">
              {val}
            </text>
          </g>
        );
      })}

      {/* Trục cơ sở */}
      <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke="#64748b" strokeOpacity="0.4" />

      {chartType === 'line' ? (
        <>
          {/* Vùng tô mờ dưới đường (sửa lỗi đen đặc) */}
          <polygon points={areaPoints} fill={`url(#areaGrad-${uid})`} />
          <polyline
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polyPoints}
          />
        </>
      ) : (
        coords.map((c, i) => (
          <rect
            key={i}
            x={c.x - 10}
            y={c.y}
            width="20"
            height={Math.max(4, h - pad - c.y)}
            rx="4"
            fill={i === selected ? '#22d3ee' : '#3b82f6'}
            opacity="0.85"
            className="cursor-pointer transition-opacity hover:opacity-100"
            onClick={() => onSelect(i)}
          />
        ))
      )}

      {coords.map((c, i) => {
        const isActive = i === selected || i === hovered;
        return (
          <g
            key={i}
            className="cursor-pointer"
            onClick={() => onSelect(i)}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <circle
              cx={c.x}
              cy={c.y}
              r={isActive ? 7 : 4.5}
              fill={isActive ? '#22d3ee' : '#3b82f6'}
              stroke="#0f172a"
              strokeWidth="2"
            />
            {isActive && (
              <g>
                <rect x={c.x - 28} y={c.y - 30} width="56" height="20" rx="6" fill="#1e293b" />
                <text
                  x={c.x}
                  y={c.y - 16}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#38bdf8"
                >
                  {c.v} {unit}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}