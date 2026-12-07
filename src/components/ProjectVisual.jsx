export default function ProjectVisual({ id }) {
  return (
    <div
      aria-hidden="true"
      className="mb-4 flex h-28 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-br from-blue-50/70 via-slate-50 to-violet-50/60 dark:border-slate-800 dark:from-[#0d162c] dark:via-[#0b1120] dark:to-[#131029]"
    >
      {id === 'white-led-cri' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6">
          <path
            d="M15 65 C 45 65, 55 18, 70 18 C 85 18, 95 62, 120 55 C 145 48, 160 22, 178 22 C 196 22, 205 65, 225 65"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.8"
          />
          <circle cx="178" cy="22" r="4.5" fill="#f43f5e" />
          <text x="178" y="13" textAnchor="middle" fontSize="9" fill="#f43f5e" fontWeight="bold">
            CRI 76 → 96
          </text>
        </svg>
      )}

      {id === 'eureka-ies-tm30' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6 text-violet-600 dark:text-cyan-400">
          <circle cx="120" cy="40" r="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="120" cy="40" r="16" fill="none" stroke="#8b5cf6" strokeWidth="2" />
          <text x="120" y="43" textAnchor="middle" fontSize="9" fill="currentColor" fontWeight="bold">
            TM-30
          </text>
        </svg>
      )}

      {id === 'smart-turtle' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6 text-blue-600 dark:text-cyan-400">
          <rect x="30" y="22" width="44" height="36" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="52" y="44" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="bold">ESP32</text>
          <line x1="74" y1="40" x2="112" y2="40" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="130" cy="40" r="16" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="130" y="43" textAnchor="middle" fontSize="8.5" fill="currentColor">NOW</text>
          <line x1="146" y1="40" x2="180" y2="40" stroke="currentColor" strokeWidth="2" />
          <rect x="180" y="25" width="32" height="30" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M188 44 Q196 34 204 44" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      )}

      {id === 'pid-pso-lfc' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6 text-violet-600 dark:text-violet-400">
          <line x1="20" y1="40" x2="220" y2="40" stroke="#64748b" strokeOpacity="0.4" strokeDasharray="3 3" />
          <path
            d="M20 40 Q 45 10, 70 48 T 120 37 T 170 40 L 220 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
          />
          <text x="175" y="26" fontSize="9" fill="currentColor" fontWeight="bold">PID-PSO</text>
        </svg>
      )}

      {id === 'hand-tracking-sign' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6 text-blue-600 dark:text-cyan-400">
          <circle cx="120" cy="54" r="5" fill="currentColor" />
          {[
            [85, 28],
            [103, 18],
            [120, 15],
            [137, 19],
            [154, 30],
          ].map(([x, y], idx) => (
            <g key={idx}>
              <line x1="120" y1="54" x2={x} y2={y} stroke="currentColor" strokeWidth="2" opacity="0.7" />
              <circle cx={x} cy={y} r="3.5" fill="#8b5cf6" />
            </g>
          ))}
        </svg>
      )}

      {id === 'cd4017-digital-lock' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6 text-blue-600 dark:text-cyan-400">
          <rect x="82" y="20" width="76" height="40" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="120" y="44" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="bold">
            CD4017
          </text>
          {[28, 36, 44, 52].map((yPos) => (
            <g key={yPos}>
              <line x1="68" y1={yPos} x2="82" y2={yPos} stroke="currentColor" strokeWidth="2" />
              <line x1="158" y1={yPos} x2="172" y2={yPos} stroke="currentColor" strokeWidth="2" />
            </g>
          ))}
        </svg>
      )}

      {id === 'mnist-digit-ml' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6 text-violet-600 dark:text-cyan-400">
          <rect x="92" y="16" width="56" height="48" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="120" y="47" textAnchor="middle" fontSize="22" fill="currentColor" fontWeight="bold">
            0–9
          </text>
        </svg>
      )}

      {id === 'aqi-forecast-web' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6 text-blue-600 dark:text-blue-400">
          {[35, 52, 28, 60, 44, 55, 38].map((val, idx) => (
            <rect
              key={idx}
              x={45 + idx * 22}
              y={70 - val}
              width="12"
              height={val}
              rx="3"
              fill={idx === 3 ? '#22d3ee' : 'currentColor'}
              opacity="0.8"
            />
          ))}
        </svg>
      )}
    </div>
  );
}