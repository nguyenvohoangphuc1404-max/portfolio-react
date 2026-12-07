const skillGroups = [
  {
    icon: '🔌',
    title: 'Embedded Systems',
    items: ['ESP32', 'Arduino', 'C / C++', 'I2C', 'UART', 'SPI', 'Proteus PCB'],
  },
  {
    icon: '📡',
    title: 'Internet of Things',
    items: ['MQTT', 'ThingsBoard', 'ESP-NOW', 'HC-SR04', 'Photodiode'],
  },
  {
    icon: '💻',
    title: 'Software & AI',
    items: ['Python', 'OpenCV', 'MediaPipe', 'React', 'JavaScript', 'Tailwind CSS', 'SQL'],
  },
  {
    icon: '🔬',
    title: 'Physics & Optics',
    items: ['Spectroscopy', 'White LED CRI', 'MATLAB', 'OriginLab', 'IES TM-30-18'],
  },
  {
    icon: '⚙️',
    title: 'Industrial Automation',
    items: ['PLC Omron CP2E', 'Ladder Logic', 'CX-Programmer', 'PID-PSO'],
  },
  {
    icon: '📊',
    title: 'Data & Simulation',
    items: ['Data Analysis', 'Signal Processing', 'Random Forest', 'Numerical Methods'],
  },
];

const certificates = [
  {
    badge: 'NGOẠI NGỮ',
    title: 'Chứng chỉ Tiếng Anh (VSTEP)',
    desc: 'Đạt chuẩn năng lực ngoại ngữ theo Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam; đọc hiểu tài liệu nghiên cứu chuyên ngành và giao tiếp học thuật[cite: 15].',
  },
  {
    badge: 'CNTT',
    title: 'Chứng chỉ Tin học cơ sở',
    desc: 'Chuẩn kỹ năng sử dụng CNTT cơ bản theo Thông tư 03/2014/TT-BTTTT; thành thạo tin học văn phòng và khai thác công cụ phục vụ nghiên cứu[cite: 15].',
  },
];

const timeline = [
  {
    period: '2023 – Hiện tại',
    title: 'Trường Đại học Khoa học Tự nhiên – ĐHQG-HCM (HCMUS)',
    place: 'Ngành: Vật lý học – Chuyên ngành Vật lý Tin học · GPA: 7.41 / 10[cite: 14]',
    desc: 'Tập trung vào đo lường vật lý bằng máy tính, lập trình hệ thống nhúng, xử lý tín hiệu số và mô phỏng quang học.',
  },
  {
    period: '2026',
    title: 'Hội nghị Khoa học Trẻ ĐHQG-HCM 2026',
    place: 'Báo cáo nghiên cứu tối ưu chỉ số hoàn màu CRI cho LED ánh sáng trắng',
    desc: 'Mô phỏng phổ phát xạ vùng 600–750 nm trên MATLAB, đánh giá độ trung thực màu theo chuẩn IES TM-30-18.',
  },
  {
    period: '2025',
    title: 'Tham gia Giải thưởng Khoa học Sinh viên Euréka lần thứ 27',
    place: 'Thí sinh đề tài: Đánh giá chất lượng màu LED theo chuẩn quốc tế IES TM-30-18[cite: 16]',
    desc: 'Khảo sát chỉ số trung thực Rf, chỉ số dải màu Rg, đồ thị vector màu (CVG) và kiểm soát độ lệch màu Duv qua OriginLab[cite: 16].',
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

      {/* Khu vực Nghiên cứu khoa học nổi bật */}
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
            Euréka lần thứ 27 · Hội nghị KH Trẻ ĐHQG-HCM
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          Nghiên cứu giải quyết nhược điểm thiếu hụt vùng phổ đỏ ở LED ánh sáng trắng thương mại thông qua việc bổ sung thành phần phát xạ đỏ trong dải bước sóng{' '}
          <strong className="text-slate-900 dark:text-white">600–750 nm</strong>. Sử dụng mô hình hàm Gaussian bất đối xứng trên MATLAB để mô phỏng phổ tổng hợp, nâng chỉ số hoàn màu CRI từ{' '}
          <strong className="text-slate-900 dark:text-white">76 lên 96</strong> và đánh giá chất lượng màu sắc theo hệ tiêu chuẩn{' '}
          <strong className="text-slate-900 dark:text-white">IES TM-30-18 (Rf, Rg, CVG)</strong>[cite: 16].
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="text-xs text-slate-500 dark:text-slate-400">Vùng phổ bổ sung</div>
            <div className="mt-1 font-mono text-lg font-bold text-blue-600 dark:text-cyan-400">
              600 – 750 nm
            </div>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="text-xs text-slate-500 dark:text-slate-400">Cải thiện chỉ số CRI</div>
            <div className="mt-1 font-mono text-lg font-bold text-emerald-500">
              76 → 96 (Ra)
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

      {/* Học vấn, Hoạt động & Chứng chỉ chuyên môn */}
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="mb-5">
            <span className="font-mono text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-cyan-400">
              Education & Milestones
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Học vấn & Hoạt động nghiên cứu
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
                <div className="mt-0.5 text-xs font-semibold text-blue-600/90 dark:text-cyan-300/90">
                  {item.place}
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="mb-5">
            <span className="font-mono text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-cyan-400">
              Certifications
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Chứng chỉ chuyên môn
            </h2>
          </div>

          <div className="space-y-4">
            {certificates.map((cert) => (
              <div
                key={cert.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1120]"
              >
                <span className="rounded-md bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-blue-600 dark:text-cyan-400">
                  {cert.badge}
                </span>
                <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}