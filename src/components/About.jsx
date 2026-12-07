const skillGroups = [
  {
    icon: '🔌',
    title: 'Embedded Systems',
    items: ['ESP32', 'Arduino', 'C / C++', 'I2C', 'UART', 'SPI'],
  },
  {
    icon: '📡',
    title: 'Internet of Things',
    items: ['MQTT', 'ThingsBoard', 'ESP-NOW', 'HC-SR04', 'Photodiode'],
  },
  {
    icon: '💻',
    title: 'Software Development',
    items: ['Python', 'React', 'JavaScript', 'HTML5', 'Tailwind CSS', 'SQL'],
  },
  {
    icon: '🔬',
    title: 'Physics & Research',
    items: ['Optics', 'Spectroscopy', 'White LED CRI', 'MATLAB', 'IES TM-30-18'],
  },
  {
    icon: '⚙️',
    title: 'Industrial Automation',
    items: ['PLC Omron CP2E', 'Ladder Logic', 'CX-Programmer'],
  },
  {
    icon: '📊',
    title: 'Data & Simulation',
    items: ['Data Analysis', 'Signal Processing', 'Numerical Methods', 'OriginLab'],
  },
];

const timeline = [
  {
    period: '2023 – Hiện tại',
    title: 'Sinh viên Vật lý học – Chuyên ngành Vật lý Tin học',
    place: 'Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM (MSSV: 23130203)',
    desc: 'Tập trung vào đo lường vật lý bằng máy tính, lập trình hệ thống nhúng, xử lý tín hiệu số và mô phỏng quang học.',
  },
  {
    period: '2026',
    title: 'Nghiên cứu Khoa học & Hội nghị Khoa học Trẻ ĐHQG-HCM',
    place: 'Đề tài tối ưu chỉ số hoàn màu CRI cho LED ánh sáng trắng',
    desc: 'Mô phỏng phổ phát xạ vùng 600–750 nm trên MATLAB, đánh giá độ trung thực màu theo chuẩn IES TM-30-18.',
  },
  {
    period: '2025 – 2026',
    title: 'Phát triển các hệ thống nhúng IoT & Tự động hóa PLC',
    place: 'Dự án thực hành Phòng thí nghiệm & Cuộc thi học thuật',
    desc: 'Triển khai hệ thống nuôi rùa thông minh ESP32 MQTT, radar siêu âm Web Serial và lập trình điều khiển PLC Omron.',
  },
];

export default function About() {
  return (
    <section id="about" className="mt-14 scroll-mt-20 space-y-12">
      {/* Bento Grid Kỹ năng */}
      <div>
        <div className="mb-6">
          <span className="font-mono text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-cyan-400">
            Technical Stack
          </span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Kỹ năng & Công nghệ chuyên môn
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-blue-500/50 dark:border-slate-800 dark:bg-[#0b1120]"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-lg">
                  {group.icon}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Khu vực Nghiên cứu khoa học nổi bật (LED ánh sáng trắng & CRI) */}
      <div
        id="research"
        className="scroll-mt-20 rounded-3xl border border-blue-500/25 bg-gradient-to-br from-blue-50/70 via-white to-violet-50/60 p-7 dark:border-blue-500/20 dark:from-[#0b132b] dark:via-[#0b1120] dark:to-[#130f26] sm:p-9"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-bold tracking-wider text-violet-600 uppercase dark:text-violet-400">
              Scientific Research Spotlight
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              Nghiên cứu LED ánh sáng trắng & Tối ưu chỉ số hoàn màu (CRI)
            </h2>
          </div>
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-bold text-violet-700 dark:text-violet-300">
            Hội nghị Khoa học Trẻ ĐHQG-HCM 2026
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          Nghiên cứu giải quyết nhược điểm thiếu hụt vùng phổ đỏ ở LED ánh sáng trắng thương mại thông qua việc bổ sung thành phần phát xạ đỏ trong dải bước sóng{' '}
          <strong className="text-slate-900 dark:text-white">600–750 nm</strong>. Sử dụng mô hình hàm Gaussian bất đối xứng trên MATLAB để mô phỏng phổ tổng hợp và đánh giá toàn diện chất lượng màu sắc theo hệ tiêu chuẩn{' '}
          <strong className="text-slate-900 dark:text-white">CIE CRI (Ra, R9)</strong> và{' '}
          <strong className="text-slate-900 dark:text-white">IES TM-30-18 (Rf, Rg)</strong>.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="text-xs text-slate-500 dark:text-slate-400">Vùng phổ bổ sung</div>
            <div className="mt-1 font-mono text-lg font-bold text-blue-600 dark:text-cyan-400">
              600 – 750 nm
            </div>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="text-xs text-slate-500 dark:text-slate-400">Công cụ mô phỏng</div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
              MATLAB & NCC
            </div>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="text-xs text-slate-500 dark:text-slate-400">Chuẩn đánh giá</div>
            <div className="mt-1 font-mono text-lg font-bold text-violet-600 dark:text-violet-400">
              IES TM-30-18
            </div>
          </div>
        </div>
      </div>

      {/* Education Timeline */}
      <div>
        <div className="mb-6">
          <span className="font-mono text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-cyan-400">
            Education & Milestones
          </span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Quá trình học tập & Phát triển
          </h2>
        </div>

        <div className="space-y-4 border-l-2 border-blue-500/40 pl-6">
          {timeline.map((item) => (
            <div
              key={item.title}
              className="relative rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1120]"
            >
              <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-blue-500 bg-white dark:bg-[#060913]" />
              <span className="font-mono text-xs font-bold text-blue-600 dark:text-cyan-400">
                {item.period}
              </span>
              <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.place}
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}