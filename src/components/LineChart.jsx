const W = 520;
const H = 220;
const PAD = 32;

export default function LineChart({ points, unit, selected, onSelect }) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;

  const x = (i) =>
    PAD + (i / Math.max(points.length - 1, 1)) * (W - 2 * PAD);
  const y = (v) =>
    H - PAD - ((v - min) / span) * (H - 2 * PAD);

  const path = points.map((v, i) => `${x(i)},${y(v)}`).join(' ');

  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`}>
      <line className="axis" x1={PAD} y1={PAD} x2={PAD} y2={H - PAD} />
      <line className="axis" x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} />

      <polyline className="line" points={path} />

      {points.map((v, i) => (
        <circle
          key={i}
          cx={x(i)}
          cy={y(v)}
          r={selected === i ? 6 : 3.5}
          className={selected === i ? 'dot dot-on' : 'dot'}
          onClick={() => onSelect(i)}
        />
      ))}

      <text className="label" x={PAD + 6} y={PAD - 8}>
        Max: {max} {unit}
      </text>
      <text className="label" x={PAD + 6} y={H - 8}>
        Min: {min} {unit}
      </text>
    </svg>
  );
}