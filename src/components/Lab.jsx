const labItems = [
  {
    code: 'OPT-01',
    name: 'Hệ đo phổ & đặc tuyến Diode Laser',
    tools: 'Thu nhận phổ quang học, phân tích đỉnh bước sóng & công suất',
    status: 'Đang phát triển',
  },
  {
    code: 'IOT-02',
    name: 'Trạm giám sát & cho ăn tự động (ESP32)',
    tools: 'HC-SR04, Photodiode-TH373, Servo SG90, MQTT ThingsBoard',
    status: 'Hoàn thiện',
  },
  {
    code: 'SIM-03',
    name: 'Mô phỏng phổ LED ánh sáng trắng CRI cao',
    tools: 'MATLAB R2025b, tối ưu hàm Gaussian bất đối xứng vùng 600–750 nm',
    status: 'Hoàn thiện',
  },
  {
    code: 'RAD-04',
    name: 'Giao diện quét Radar siêu âm Web Serial',
    tools: 'ESP32 UART, HTML5 Canvas 2D quét góc thời gian thực',
    status: 'Hoàn thiện',
  },
];

export default function Lab() {
  return (
    <section
      id="lab"
      className="mt-16 scroll-mt-20 border-t border-slate-200/80 pt-12 dark:border-slate-800"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Góc Thí nghiệm & Thiết bị (Physics & IoT Lab)
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Các hệ đo thực nghiệm, mô-đun phần cứng và môi trường mô phỏng đang triển khai
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {labItems.map((item) => (
          <div
            key={item.code}
            className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-800/40"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-brand-700/10 px-2 py-0.5 font-mono text-xs font-bold text-brand-700 dark:bg-brand-500/20 dark:text-brand-50">
                  {item.code}
                </span>
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  ● {item.status}
                </span>
              </div>
              <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                {item.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {item.tools}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}