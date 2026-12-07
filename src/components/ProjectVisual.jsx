export default function ProjectVisual({ id }) {
  return (
    <div
      aria-hidden="true"
      className="mb-4 flex h-28 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-gradient-to-br from-brand-50/80 via-slate-50 to-slate-100 dark:border-slate-700/60 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"
    >
      {id === 'optical-spectrum' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-4">
          <defs>
            <linearGradient id="specGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          <path
            d="M10 68 Q 55 66, 75 35 T 110 62 T 155 14 T 195 65 L 230 68"
            fill="none"
            stroke="url(#specGrad)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line x1="10" y1="68" x2="230" y2="68" stroke="currentColor" className="text-slate-300 dark:text-slate-600" strokeWidth="1.5" />
        </svg>
      )}

      {id === 'smart-turtle' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6 text-brand-700 dark:text-brand-50">
          <rect x="30" y="22" width="44" height="36" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="52" y="44" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="bold">ESP32</text>
          <line x1="74" y1="40" x2="112" y2="40" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="130" cy="40" r="16" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="130" y="43" textAnchor="middle" fontSize="9" fill="currentColor">MQTT</text>
          <line x1="146" y1="40" x2="180" y2="40" stroke="currentColor" strokeWidth="2" />
          <rect x="180" y="25" width="32" height="30" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M188 44 Q196 34 204 44" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      )}

      {id === 'white-led-cri' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6">
          <path
            d="M15 65 C 45 65, 55 18, 70 18 C 85 18, 95 62, 120 55 C 145 48, 160 22, 178 22 C 196 22, 205 65, 225 65"
            fill="none"
            stroke="#d97706"
            strokeWidth="2.8"
          />
          <circle cx="178" cy="22" r="4" fill="#ef4444" />
          <text x="178" y="13" textAnchor="middle" fontSize="9" fill="#ef4444" fontWeight="bold">650 nm</text>
        </svg>
      )}

      {id === 'ultrasonic-radar' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6 text-emerald-600 dark:text-emerald-400">
          <path d="M60 70 A 60 60 0 0 1 180 70" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
          <path d="M85 70 A 35 35 0 0 1 155 70" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
          <line x1="120" y1="70" x2="162" y2="26" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="152" cy="36" r="4" fill="#ef4444" />
          <circle cx="120" cy="70" r="3.5" fill="currentColor" />
        </svg>
      )}

      {id === 'portfolio-v2' && (
        <svg viewBox="0 0 240 80" className="h-full w-full px-6 text-brand-700 dark:text-brand-50">
          <rect x="45" y="14" width="150" height="52" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="45" y1="26" x2="195" y2="26" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="55" cy="20" r="2" fill="currentColor" />
          <circle cx="62" cy="20" r="2" fill="currentColor" />
          <rect x="58" y="34" width="54" height="22" rx="4" fill="currentColor" opacity="0.15" />
          <rect x="122" y="34" width="60" height="8" rx="2" fill="currentColor" opacity="0.3" />
          <rect x="122" y="48" width="42" height="8" rx="2" fill="currentColor" opacity="0.2" />
        </svg>
      )}
    </div>
  );
}