export const projects = [
  {
    id: 'white-led-cri',
    code: '01 — OPTICAL RESEARCH',
    title: 'Nghiên cứu mô hình quang tối ưu chỉ số CRI của đèn LED ánh sáng trắng',
    category: 'Quang học',
    year: '2026',
    summary:
      'Xây dựng mô hình quang học mô phỏng phổ phát xạ chip LED xanh lam và phốt-pho trên MATLAB; tính toán bổ sung dải phổ đỏ (600–750 nm) giúp nâng chỉ số hoàn màu CRI từ 76 lên đến 96 và tối ưu dải đỏ sâu R9.',
    tags: ['Quang-học', 'MATLAB', 'OriginLab', 'Mô-phỏng'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Xây dựng mô hình quang học mô phỏng phổ phát xạ chip LED xanh lam và phốt-pho trên MATLAB nhằm bổ sung dải phổ đỏ (600–750 nm), khắc phục sự thiếu hụt vùng đỏ của LED ánh sáng trắng.',
    role: 'Xây dựng mô hình toán học hàm Gaussian bất đối xứng trên MATLAB, tối ưu tham số phổ và kiểm tra bằng OriginLab.',
    techStack: 'MATLAB R2025b, OriginLab Origin 2026, Mô hình hàm Gaussian bất đối xứng',
    architecture:
      'Dữ liệu phổ thực nghiệm → Khớp hàm Gaussian bất đối xứng → Tối ưu tương quan chéo chuẩn hóa (NCC) → Tính toán CRI (Ra, R9).',
    results:
      'Nâng chỉ số hoàn màu CRI từ 76 lên đến 96 và tối ưu đáng kể dải đỏ sâu R9.',
    limitations:
      'Cần thử nghiệm đóng gói mẫu thực tế để đánh giá độ ổn định nhiệt của lớp phốt-pho đỏ.',
  },
  {
    id: 'eureka-ies-tm30',
    code: '02 — EUREKA 27TH RESEARCH',
    title: 'Đề tài Euréka lần 27: Đánh giá chất lượng màu LED theo IES TM-30-18',
    category: 'Quang học',
    year: '2025',
    summary:
      'Khảo sát chỉ số trung thực Rf, chỉ số dải màu Rg và đồ thị vectơ màu (CVG); xác định CCT, tọa độ sắc độ CIE và kiểm soát độ lệch màu Duv qua phần mềm Color Calculator & OriginLab.',
    tags: ['Euréka', 'Quang-học', 'OriginLab', 'IES-TM30'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Đề tài tham gia Giải thưởng Khoa học Sinh viên Euréka lần thứ 27, đánh giá toàn diện chất lượng ánh sáng nguồn LED theo hệ tiêu chuẩn quốc tế IES TM-30-18.',
    role: 'Tính toán các thông số Rf, Rg, CCT, tọa độ sắc độ CIE, độ lệch màu Duv và trực quan hóa đồ thị vectơ màu (CVG).',
    techStack: 'IES TM-30-18, Color Calculator, OriginLab Origin 2026',
    architecture:
      'Dữ liệu phổ phát xạ → Color Calculator & OriginLab → Trích xuất Rf, Rg, CVG, CCT, Duv → Đối chiếu chuẩn quốc tế.',
    results:
      'Hoàn thiện bộ số liệu đánh giá chất lượng màu toàn diện cho nguồn sáng LED trắng theo chuẩn IES TM-30-18.',
    limitations:
      'Mở rộng khảo sát thêm nhiều dải nhiệt độ màu tương quan (CCT) khác nhau trong thực tế.',
  },
  {
    id: 'smart-turtle',
    code: '03 — EMBEDDED & IOT',
    title: 'Hệ sinh thái thông minh bảo tồn & ấp nở rùa biển (IoT ESP32)',
    category: 'IoT',
    year: '2026',
    summary:
      'Xây dựng hệ thống tự động hóa chu kỳ cấp thức ăn theo cảm biến quang TH373 và cảm biến siêu âm HC-SR04; giám sát mực nước và điều khiển bơm mini; thiết lập giao tiếp không dây ESP-NOW liên trạm và đồng bộ dữ liệu thời gian thực lên ThingsBoard.',
    tags: ['IoT', 'Nhúng', 'C++', 'ESP32'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Xây dựng hệ sinh thái IoT tự động hóa việc cho ăn, giám sát mực nước, cường độ sáng và truyền dữ liệu không dây liên trạm phục vụ bảo tồn & ấp nở rùa.',
    role: 'Lập trình firmware ESP32, tích hợp cảm biến TH373, HC-SR04, servo SG90, bơm mini 5V, giao tiếp ESP-NOW và dashboard ThingsBoard MQTT (mô-đun relay do thành viên khác phụ trách).',
    techStack: 'ESP32, C++, ESP-NOW, ThingsBoard MQTT, Photodiode-TH373, HC-SR04, Servo SG90',
    architecture:
      'Cảm biến (TH373, HC-SR04) → ESP32 xử lý & truyền ESP-NOW ↔ ThingsBoard Cloud → Điều khiển Servo & Bơm mini.',
    results:
      'Đồng bộ dữ liệu môi trường theo thời gian thực lên ThingsBoard với độ trễ thấp, tự động hóa chu kỳ cấp thức ăn chính xác.',
    limitations:
      'Cần bổ sung nguồn năng lượng mặt trời và pin dự phòng cho các trạm đặt ngoài thực địa.',
  },
  {
    id: 'pid-pso-lfc',
    code: '04 — CONTROL & SIMULATION',
    title: 'Tối ưu bộ điều khiển PID bằng giải thuật PSO cho hệ LFC',
    category: 'Tự động hóa',
    year: '2026',
    summary:
      'Xây dựng mô hình điều khiển tải tần số (LFC) trên MATLAB/Simulink; ứng dụng thuật toán tối ưu bầy đàn (PSO) tối ưu thông số PID theo chỉ tiêu ITAE, nâng cao độ ổn định trước biến thiên tải ngẫu nhiên.',
    tags: ['MATLAB', 'Điều-khiển', 'Mô-phỏng'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Xây dựng mô hình điều khiển tải tần số (Load Frequency Control) trên MATLAB/Simulink và tối ưu bộ điều khiển PID bằng thuật toán bầy đàn PSO.',
    role: 'Thiết kế sơ đồ khối hệ LFC trên Simulink và lập trình giải thuật tối ưu PSO theo hàm mục tiêu ITAE.',
    techStack: 'MATLAB R2025b, Simulink, Particle Swarm Optimization (PSO)',
    architecture:
      'Mô hình LFC Simulink ↔ Hàm mục tiêu ITAE ↔ Thuật toán bầy đàn PSO cập nhật Kp, Ki, Kd → Đáp ứng tần số.',
    results:
      'Giảm độ vọt lố và rút ngắn thời gian xác lập đáng kể trước biến thiên tải ngẫu nhiên.',
    limitations:
      'Đang mở rộng khảo sát cho hệ thống điện liên kết đa vùng có xét đến phi tuyến.',
  },
  {
    id: 'hand-tracking-sign',
    code: '05 — COMPUTER VISION & AI',
    title: 'Hệ thống nhận diện ngôn ngữ ký hiệu qua Hand Tracking',
    category: 'AI & Dữ liệu',
    year: '2026',
    summary:
      'Thu thập, tiền xử lý tập dữ liệu cử chỉ tay; huấn luyện mô hình Machine Learning nhận diện ngôn ngữ ký hiệu thời gian thực sử dụng MediaPipe & Python.',
    tags: ['AI', 'Python', 'Computer-Vision'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Xây dựng hệ thống nhận diện ngôn ngữ ký hiệu qua webcam theo thời gian thực dựa trên trích xuất điểm mốc bàn tay MediaPipe.',
    role: 'Thu thập dữ liệu cử chỉ tay, chuẩn hóa tọa độ 21 điểm mốc MediaPipe và huấn luyện mô hình phân loại Machine Learning bằng Python.',
    techStack: 'Python, MediaPipe, OpenCV, Scikit-learn',
    architecture:
      'Webcam Frame → MediaPipe Hand Landmarks → Tiền xử lý vector tọa độ → Mô hình Machine Learning → Nhãn ngôn ngữ ký hiệu.',
    results:
      'Nhận diện mượt mà và chính xác các cử chỉ ngôn ngữ ký hiệu theo thời gian thực.',
    limitations:
      'Độ chính xác chịu ảnh hưởng nhẹ khi ánh sáng yếu hoặc tay di chuyển quá nhanh.',
  },
  {
    id: 'cd4017-digital-lock',
    code: '06 — DIGITAL HARDWARE',
    title: 'Mạch khóa số điện tử bảo mật dùng IC CD4017',
    category: 'Tự động hóa',
    year: '2026',
    summary:
      'Thiết kế sơ đồ nguyên lý mạch đếm giải mã, mô phỏng hoạt động trên Proteus, thiết kế layout PCB và gia công hàn hoàn thiện bo mạch phần cứng.',
    tags: ['Phần-cứng', 'Proteus', 'Mạch-điện-tử'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Thiết kế và thi công hoàn chỉnh mạch khóa số điện tử sử dụng IC đếm thập phân CD4017, tầng kích transistor và relay điều khiển.',
    role: 'Vẽ sơ đồ nguyên lý, mô phỏng trên Proteus ISIS, thiết kế mạch in PCB và gia công hàn linh kiện hoàn thiện bo mạch.',
    techStack: 'IC CD4017, Transistor driver, Relay 5V, Proteus ISIS & PCB',
    architecture:
      'Bàn phím nút nhấn mật khẩu → IC giải mã tuần tự CD4017 → Tầng kích Transistor → Đóng/ngắt Relay mở khóa.',
    results:
      'Hoàn thiện bo mạch phần cứng thực tế hoạt động ổn định, đóng mở relay chính xác theo chuỗi mật khẩu.',
    limitations:
      'Thay đổi mật khẩu bằng cách hoán đổi thứ tự chân đấu nối phần cứng trên bo mạch.',
  },
  {
    id: 'mnist-digit-ml',
    code: '07 — MACHINE LEARNING',
    title: 'Phân loại và nhận dạng chữ số viết tay (MNIST)',
    category: 'AI & Dữ liệu',
    year: '2026',
    summary:
      'Xây dựng, huấn luyện và đánh giá các mô hình học máy (Machine Learning) phân loại chữ số viết tay trên Google Colab; tối ưu siêu tham số đạt độ chính xác cao.',
    tags: ['AI', 'Python', 'Data'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Phân tích dữ liệu khám phá (EDA), huấn luyện và so sánh hiệu năng các mô hình học máy phân loại chữ số & ký tự viết tay (MNIST / EMNIST).',
    role: 'Tiền xử lý dữ liệu ảnh, huấn luyện mô hình và tinh chỉnh siêu tham số (hyperparameter tuning) trên Google Colab.',
    techStack: 'Python, Scikit-learn, NumPy, Matplotlib, Google Colab',
    architecture:
      'Tập dữ liệu MNIST → Chuẩn hóa đặc trưng ảnh → Huấn luyện & Tối ưu siêu tham số → Ma trận nhầm lẫn & Độ chính xác.',
    results:
      'Đạt độ chính xác phân loại cao trên tập kiểm thử sau khi tối ưu siêu tham số.',
    limitations:
      'Có thể mở rộng sang kiến trúc mạng nơ-ron tích chập (CNN) để tăng độ bền vững với ảnh nhiễu.',
  },
  {
    id: 'aqi-forecast-web',
    code: '08 — DATA SCIENCE & WEB',
    title: 'Hệ thống Web dự báo chất lượng không khí (AQI)',
    category: 'AI & Dữ liệu',
    year: '2026',
    summary:
      'Xử lý dữ liệu chuỗi thời gian khí tượng, trích xuất đặc trưng và huấn luyện mô hình học máy dự báo chỉ số AQI; trực quan hóa dữ liệu trên nền tảng Web.',
    tags: ['Web', 'AI', 'Data'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Xây dựng quy trình xử lý dữ liệu khí tượng chuỗi thời gian, huấn luyện mô hình dự báo chỉ số chất lượng không khí (AQI) và trực quan hóa lên giao diện Web.',
    role: 'Xử lý dữ liệu, trích xuất đặc trưng, huấn luyện mô hình hồi quy Random Forest và đánh giá sai số dự báo.',
    techStack: 'Python, Random Forest, Pandas, Scikit-learn, Web Visualization',
    architecture:
      'Dữ liệu khí tượng chuỗi thời gian → Trích xuất đặc trưng → Mô hình Random Forest → Dự báo AQI & Biểu đồ Web.',
    results:
      'Dự báo sát xu hướng biến động chỉ số AQI và hiển thị trực quan các thông số môi trường.',
    limitations:
      'Cần tích hợp luồng dữ liệu trạm quan trắc thời gian thực để cập nhật dự báo tự động.',
  },
];