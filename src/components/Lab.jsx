const labStations = [
  {
    code: 'OPT-01 · OPTICAL LABORATORY',
    title: 'Trạm đo phổ & đặc tuyến quang học',
    status: 'Đang phát triển',
    statusColor: 'text-amber-500',
    specs: 'Nguồn nuôi Diode Laser · Cảm biến quang thu phổ · Bước sóng 400–800 nm',
    note: 'Hiệu chuẩn đường nền (dark current) và đo đáp ứng phổ theo dòng kích thích.',
  },
  {
    code: 'IOT-02 · EMBEDDED LABORATORY',
    title: 'Bàn thực hành vi điều khiển & Cảm biến',
    status: 'Hoàn thiện',
    statusColor: 'text-emerald-400',
    specs: 'ESP32-S3 · Micro I2S INMP441 · Khuếch đại MAX98357A · OLED I2C · PLC Omron CP2E',
    note: 'Kiểm thử giao tiếp bus I2C/SPI/I2S, telemetry MQTT và điều khiển relay công nghiệp.',
  },
];

export default function Lab() {
  return (
    <section id="lab" className="mt-14 scroll-mt-20">
      <div className="mb-6">
        <span className="font-mono text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-cyan-400">
          Experimental Setup
        </span>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Physics & IoT Laboratory
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {labStations.map((st) => (
          <div
            key={st.code}
            className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0b1120]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-blue-600 dark:text-cyan-400">
                {st.code}
              </span>
              <span className={`text-xs font-bold ${st.statusColor}`}>● {st.status}</span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{st.title}</h3>
            <div className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              {st.specs}
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{st.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}