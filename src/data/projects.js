export const projects = [
  {
    id: 'white-led-cri',
    code: '01 — OPTICAL RESEARCH',
    title: 'Tối ưu chỉ số hoàn màu CRI cho LED ánh sáng trắng',
    category: 'Quang học',
    year: '2026',
    tags: ['MATLAB', 'OriginLab', 'IES TM-30-18'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Xây dựng mô hình quang học mô phỏng phổ phát xạ chip LED xanh lam và phốt-pho trên MATLAB; bổ sung dải phổ đỏ (600–750 nm) nhằm nâng cao chỉ số hoàn màu CRI (Ra, R9) và đánh giá độ trung thực màu Rf, Rg theo chuẩn IES TM-30-18[cite: 16].',
    role: 'Xây dựng mô hình toán học hàm Gaussian bất đối xứng trên MATLAB, phân tích số liệu phổ trên OriginLab & Color Calculator.',
    techStack: 'MATLAB R2025b, OriginLab Origin 2026, Color Calculator, IES TM-30-18',
    architecture:
      'Dữ liệu phổ thực nghiệm → Khớp hàm Gaussian bất đối xứng → Tối ưu tương quan chéo chuẩn hóa (NCC) → Đánh giá CRI & IES TM-30-18.',
    results:
      'Nâng chỉ số hoàn màu CRI từ 76 lên 96 và cải thiện rõ rệt chỉ số tái tạo màu đỏ sâu R9[cite: 16].',
    limitations:
      'Cần thử nghiệm đóng gói mẫu thực tế để đối chiếu độ ổn định nhiệt của lớp phốt-pho đỏ.',
  },
  {
    id: 'optical-spectrum',
    code: '02 — OPTICAL ENGINEERING',
    title: 'Hệ thống đo phổ & đặc tuyến Diode Laser',
    category: 'Quang học',
    year: '2026',
    tags: ['Python', 'Optics', 'Hardware'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Xây dựng hệ thống thu nhận và phân tích phổ phát xạ quang học của Diode Laser, tự động hóa đo đặc tuyến dòng – áp – công suất quang phục vụ thực nghiệm quang học.',
    role: 'Thiết kế quy trình đo, lập trình phần mềm thu thập & phân tích dữ liệu phổ bằng Python.',
    techStack: 'Diode Laser, Cảm biến quang phổ, Python (NumPy, SciPy, Matplotlib)',
    architecture:
      'Nguồn dòng điều khiển → Diode Laser → Hệ tán sắc/cảm biến → Thu nhận dữ liệu PC → Xác định bước sóng đỉnh & đường đặc tuyến.',
    results:
      'Tự động xác định bước sóng đỉnh (peak wavelength), độ rộng phổ bán cực đại (FWHM) và ngưỡng phát laser.',
    limitations:
      'Cần bổ sung buồng ổn nhiệt TEC để giảm trôi bước sóng khi đo liên tục thời gian dài.',
  },
  {
    id: 'smart-turtle',
    code: '03 — EMBEDDED & IOT',
    title: 'Hệ thống nuôi rùa thông minh IoT (ESP32)',
    category: 'IoT',
    year: '2026',
    tags: ['ESP32', 'MQTT', 'ThingsBoard'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Tự động hóa chu kỳ cấp thức ăn theo cảm biến quang Photodiode-TH373 và cảm biến siêu âm HC-SR04; giám sát mực nước, điều khiển bơm mini 5V và đồng bộ dữ liệu thời gian thực lên ThingsBoard MQTT[cite: 16].',
    role: 'Phát triển firmware ESP32, tích hợp cảm biến, servo SG90, bơm 5V và cấu hình dashboard ThingsBoard (mô-đun relay do thành viên khác phụ trách).',
    techStack: 'ESP32, Servo SG90, HC-SR04, Photodiode-TH373, Bơm mini 5V, ThingsBoard MQTT',
    architecture:
      'Cảm biến (HC-SR04, TH373) → ESP32 xử lý logic → Điều khiển Servo SG90 & Bơm 5V ↔ Giao thức MQTT ↔ ThingsBoard Cloud.',
    results:
      'Giám sát mực nước và ánh sáng theo thời gian thực với độ trễ < 1 giây, tự động nhả thức ăn chính xác theo lịch.',
    limitations:
      'Chưa tích hợp nguồn pin dự phòng UPS khi mất điện lưới.',
  },
  {
    id: 'pid-pso-lfc',
    code: '04 — CONTROL & AUTOMATION',
    title: 'Tối ưu bộ điều khiển PID bằng giải thuật PSO cho hệ LFC',
    category: 'Tự động hóa',
    year: '2026',
    tags: ['MATLAB', 'Simulink', 'PSO Control'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Xây dựng mô hình điều khiển tải tần số (LFC) trên MATLAB/Simulink; ứng dụng thuật toán tối ưu bầy đàn (PSO) tối ưu thông số PID theo chỉ tiêu ITAE[cite: 17].',
    role: 'Mô hình hóa sơ đồ khối hệ LFC trên Simulink và viết kịch bản tối ưu bầy đàn PSO tìm bộ tham số Kp, Ki, Kd.',
    techStack: 'MATLAB R2025b, Simulink, Particle Swarm Optimization (PSO)',
    architecture:
      'Mô hình LFC Simulink ↔ Hàm mục tiêu ITAE ↔ Thuật toán bầy đàn PSO cập nhật tham số PID → Đáp ứng quá độ tần số.',
    results:
      'Giảm độ vọt lố và rút ngắn thời gian xác lập của hệ thống trước biến thiên tải ngẫu nhiên[cite: 17].',
    limitations:
      'Đang mở rộng khảo sát cho hệ thống điện liên kết đa vùng có xét đến phi tuyến.',
  },
  {
    id: 'ultrasonic-radar',
    code: '05 — HARDWARE & SOFTWARE',
    title: 'Radar siêu âm quét vật cản thời gian thực',
    category: 'Tự động hóa',
    year: '2026',
    tags: ['ESP32', 'Web Serial', 'Canvas'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Hệ thống quét khoảng cách vật cản theo góc quay 180° và hiển thị trực quan trên giao diện radar mô phỏng ngay trên trình duyệt web.',
    role: 'Lập trình điều khiển góc quét trên ESP32 và xây dựng giao diện radar HTML5 Canvas kết nối qua Web Serial API.',
    techStack: 'ESP32, Cảm biến siêu âm, Servo quét góc, HTML5 Canvas, Web Serial API',
    architecture:
      'Servo quay 0°–180° + Cảm biến siêu âm → ESP32 gửi gói tin (Góc, Khoảng cách) qua UART → Trình duyệt đọc Web Serial → Vẽ Canvas.',
    results:
      'Hiển thị mượt mà vùng quét 180° với vệt mờ radar và cảnh báo vị trí vật cản theo thời gian thực.',
    limitations:
      'Bị giới hạn tốc độ quét bởi thời gian phản hồi của sóng siêu âm ở khoảng cách xa.',
  },
  {
    id: 'hand-tracking-ai',
    code: '06 — COMPUTER VISION & AI',
    title: 'Nhận diện cử chỉ tay & Ngôn ngữ ký hiệu (Hand Tracking)',
    category: 'AI & Dữ liệu',
    year: '2026',
    tags: ['Python', 'OpenCV', 'MediaPipe'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Thu thập, tiền xử lý tọa độ khớp bàn tay và huấn luyện mô hình Machine Learning nhận diện cử chỉ tay / ngôn ngữ ký hiệu thời gian thực qua webcam[cite: 17].',
    role: 'Xây dựng pipeline trích xuất 21 điểm mốc bàn tay bằng MediaPipe, huấn luyện bộ phân loại và tích hợp giao tiếp phần cứng.',
    techStack: 'Python, OpenCV, MediaPipe, Scikit-learn, PySerial',
    architecture:
      'Webcam Frame → MediaPipe Hand Landmarks → Chuẩn hóa vector tọa độ → Mô hình phân loại ML → Hiển thị nhãn / Điều khiển Serial.',
    results:
      'Nhận diện ổn định cử chỉ tay theo thời gian thực ở tốc độ khung hình webcam tiêu chuẩn[cite: 17].',
    limitations:
      'Độ chính xác giảm nhẹ khi môi trường thiếu sáng hoặc bàn tay bị che khuất một phần.',
  },
  {
    id: 'aqi-mnist-ml',
    code: '07 — MACHINE LEARNING',
    title: 'Dự báo chất lượng không khí (AQI) & Nhận dạng EMNIST',
    category: 'AI & Dữ liệu',
    year: '2026',
    tags: ['Python', 'Random Forest', 'Google Colab'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Phân tích dữ liệu khám phá (EDA) tập ảnh ký tự EMNIST Balanced và xây dựng mô hình hồi quy Random Forest dự báo chỉ số chất lượng không khí (AQI)[cite: 18].',
    role: 'Tiền xử lý dữ liệu chuỗi thời gian khí tượng, trích xuất đặc trưng, huấn luyện và đánh giá sai số RMSE/MAE trên Google Colab.',
    techStack: 'Python, Scikit-learn, Pandas, NumPy, Google Colab',
    architecture:
      'Dữ liệu thô (AQI / EMNIST) → Làm sạch & Chuẩn hóa đặc trưng → Huấn luyện Random Forest → Đánh giá chỉ số sai số & Trực quan hóa.',
    results:
      'Đạt độ chính xác phân loại cao và giảm thiểu sai số dự báo AQI trên tập kiểm thử[cite: 18].',
    limitations:
      'Cần bổ sung thêm dữ liệu quan trắc theo mùa để tăng khả năng tổng quát hóa.',
  },
];