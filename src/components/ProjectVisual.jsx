export default function ProjectVisual({ id, image, title }) {
  if (image) {
    return (
      <div className="mb-4 h-36 w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
        <img
          src={image}
          alt={`Hình minh họa dự án ${title}`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative mb-4 flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-br from-blue-50/80 via-slate-50 to-violet-50/70 dark:border-slate-800 dark:from-[#0d162c] dark:via-[#0b1120] dark:to-[#131029]"
    >
      {/* Lưới tọa độ nền kỹ thuật */}
      <svg className="absolute inset-0 h-full w-full opacity-25" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`grid-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#64748b" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${id})`} />
      </svg>

      {id === 'white-led-cri' && (
        <svg viewBox="0 0 240 80" className="relative h-full w-full px-6">
          <path
            d="M15 65 C 45 65, 55 18, 70 18 C 85 18, 95 62, 120 55 C 145 48, 160 22, 178 22 C 196 22, 205 65, 225 65"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.8"
          />
          <circle cx="178" cy="22" r="4.5" fill="#f43f5e" />
          <text x="178" y="13" textAnchor="middle" fontSize="9.5" fill="#f43f5e" fontWeight="bold">
            CRI 76 → 96
          </text>
        </svg>
      )}

      {id === 'eureka-ies-tm30' && (
        <svg viewBox="0 0 240 80" className="relative h-full w-full px-6 text-violet-600 dark:text-cyan-400">
          <circle cx="120" cy="40" r="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          <polygon points="120,16 142,34 134,58 106,58 98,34" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" strokeWidth="2" />
          <text x="120" y="43" textAnchor="middle" fontSize="9.5" fill="currentColor" fontWeight="bold">
            IES TM-30
          </text>
        </svg>
      )}

      {id === 'smart-turtle' && (
        <svg viewBox="0 0 240 80" className="relative h-full w-full px-6 text-blue-600 dark:text-cyan-400">
          <rect x="26" y="22" width="46" height="36" rx="6" fill="rgba(59,130,246,0.1)" stroke="currentColor" strokeWidth="2" />
          <text x="49" y="44" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="bold">ESP32</text>
          <line x1="72" y1="40" x2="108" y2="40" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="126" cy="40" r="17" fill="rgba(34,211,238,0.1)" stroke="currentColor" strokeWidth="2" />
          <text x="126" y="43" textAnchor="middle" fontSize="8.5" fill="currentColor" fontWeight="bold">MQTT</text>
          <line x1="143" y1="40" x2="176" y2="40" stroke="currentColor" strokeWidth="2" />
          <rect x="176" y="24" width="38" height="32" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="195" y="43" textAnchor="middle" fontSize="8.5" fill="currentColor">CLOUD</text>
        </svg>
      )}

      {id === 'pid-pso-lfc' && (
        <svg viewBox="0 0 240 80" className="relative h-full w-full px-6 text-violet-600 dark:text-violet-400">
          <line x1="20" y1="40" x2="220" y2="40" stroke="#64748b" strokeOpacity="0.5" strokeDasharray="3 3" />
          <path
            d="M20 40 Q 45 8, 70 50 T 120 36 T 170 40 L 220 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
          />
          <text x="180" y="24" fontSize="9.5" fill="currentColor" fontWeight="bold">PID-PSO</text>
        </svg>
      )}

      {id === 'cd4017-digital-lock' && (
        <svg viewBox="0 0 240 80" className="relative h-full w-full px-6 text-blue-600 dark:text-cyan-400">
          <rect x="78" y="18" width="84" height="44" rx="6" fill="rgba(59,130,246,0.1)" stroke="currentColor" strokeWidth="2" />
          <text x="120" y="44" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="bold">
            IC CD4017
          </text>
          {[26, 35, 44, 53].map((yPos) => (
            <g key={yPos}>
              <line x1="62" y1={yPos} x2="78" y2={yPos} stroke="currentColor" strokeWidth="2" />
              <line x1="162" y1={yPos} x2="178" y2={yPos} stroke="currentColor" strokeWidth="2" />
            </g>
          ))}
        </svg>
      )}

      {id === 'hand-tracking-sign' && (
        <svg viewBox="0 0 240 80" className="relative h-full w-full px-6 text-blue-600 dark:text-cyan-400">
          <circle cx="120" cy="56" r="5" fill="currentColor" />
          {[
            [85, 28],
            [103, 18],
            [120, 14],
            [137, 19],
            [154, 30],
          ].map(([x, y], idx) => (
            <g key={idx}>
              <line x1="120" y1="56" x2={x} y2={y} stroke="currentColor" strokeWidth="2" opacity="0.75" />
              <circle cx={x} cy={y} r="3.5" fill="#8b5cf6" />
            </g>
          ))}
        </svg>
      )}

      {id === 'mnist-digit-ml' && (
        <svg viewBox="0 0 240 80" className="relative h-full w-full px-6 text-violet-600 dark:text-cyan-400">
          <rect x="88" y="14" width="64" height="52" rx="8" fill="rgba(139,92,246,0.1)" stroke="currentColor" strokeWidth="2" />
          <text x="120" y="47" textAnchor="middle" fontSize="21" fill="currentColor" fontWeight="bold">
            0 – 9
          </text>
        </svg>
      )}

      {id === 'aqi-forecast-web' && (
        <svg viewBox="0 0 240 80" className="relative h-full w-full px-6 text-blue-600 dark:text-blue-400">
          {[35, 52, 28, 60, 44, 55, 38].map((val, idx) => (
            <rect
              key={idx}
              x={45 + idx * 22}
              y={70 - val}
              width="12"
              height={val}
              rx="3"
              fill={idx === 3 ? '#22d3ee' : 'currentColor'}
              opacity="0.85"
            />
          ))}
        </svg>
      )}

      {id === 'finance-planner-fullstack' && (
        <svg viewBox="0 0 240 80" className="relative h-full w-full px-6 text-emerald-500">
          <rect x="55" y="16" width="130" height="48" rx="8" fill="rgba(16,185,129,0.08)" stroke="currentColor" strokeWidth="2" />
          <path d="M72 50 L98 38 L122 44 L152 26 L168 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}