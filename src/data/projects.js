export const projects = [
  {
    id: 'white-led-cri',
    code: '01 — OPTICAL RESEARCH',
    title: 'Nghiên cứu mô hình quang tối ưu chỉ số CRI của đèn LED ánh sáng trắng',
    category: 'Quang học',
    year: '2026',
    summary:
      'Xây dựng mô hình quang học mô phỏng phổ phát xạ chip LED xanh lam và phốt-pho trên MATLAB; bổ sung dải phổ đỏ (600–750 nm) nâng chỉ số hoàn màu CRI từ 76 lên 96 và tối ưu dải đỏ sâu R9.',
    tags: ['MATLAB', 'OriginLab', 'IES TM-30-18'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Giải quyết nhược điểm thiếu hụt vùng phổ đỏ ở đèn LED ánh sáng trắng thương mại bằng cách mô phỏng bổ sung thành phần phát xạ đỏ trong dải bước sóng 600–750 nm.',
    role: 'Xây dựng mô hình hàm Gaussian bất đối xứng trên MATLAB, tối ưu tương quan chéo chuẩn hóa (NCC) và phân tích phổ trên OriginLab & Color Calculator.',
    techStack: 'MATLAB R2025b, OriginLab Origin 2026, Color Calculator, IES TM-30-18',
    architecture:
      'Dữ liệu phổ thực nghiệm → Khớp hàm Gaussian bất đối xứng → Tối ưu phổ đỏ (600–750 nm) → Đánh giá CRI (Ra, R9) & IES TM-30-18.',
    results:
      'Nâng chỉ số hoàn màu CRI từ 76 lên 96, tối ưu dải đỏ sâu R9 và kiểm soát độ lệch màu Duv trong ngưỡng chuẩn.',
    limitations:
      'Cần thử nghiệm đóng gói mẫu thực tế để đối chiếu độ ổn định nhiệt của lớp phốt-pho đỏ.',
  },
  {
    id: 'optical-spectrum',
    code: '02 — OPTICAL ENGINEERING',
    title: 'Hệ thống đo phổ & đặc tuyến Diode Laser',
    category: 'Quang học',
    year: '2026',
    summary:
      'Xây dựng hệ thống thu nhận và phân tích phổ phát xạ quang học của Diode Laser, tự động hóa đo đặc tuyến dòng – áp – công suất quang phục vụ thực nghiệm quang học.',
    tags: ['Python', 'Optics', 'Hardware'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Tự động hóa quy trình thu nhận phổ phát xạ và khảo sát đường đặc tuyến dòng – áp – công suất của Diode Laser trong phòng thí nghiệm quang học.',
    role: 'Thiết kế quy trình đo, lập trình phần mềm thu thập và xử lý số liệu phổ bằng Python.',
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
    summary:
      'Tự động hóa chu kỳ cấp thức ăn theo cảm biến quang Photodiode-TH373 và cảm biến siêu âm HC-SR04; giám sát mực nước, điều khiển bơm mini 5V và đồng bộ dữ liệu thời gian thực lên ThingsBoard MQTT.',
    tags: ['ESP32', 'MQTT', 'ThingsBoard'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Hệ thống giám sát và chăm sóc tự động môi trường bể nuôi rùa bán cạn theo thời gian thực qua nền tảng IoT.',
    role: 'Phát triển firmware ESP32, tích hợp cảm biến HC-SR04, Photodiode-TH373, servo SG90, bơm mini 5V và dashboard ThingsBoard MQTT (mô-đun relay do thành viên khác phụ trách).',
    techStack: 'ESP32, Servo SG90, HC-SR04, Photodiode-TH373, Bơm mini 5V, ThingsBoard MQTT',
    architecture:
      'Cảm biến (HC-SR04, TH373) → ESP32 xử lý logic → Điều khiển Servo SG90 & Bơm 5V ↔ Giao thức MQTT ↔ ThingsBoard Cloud.',
    results:
      'Giám sát mực nước và cường độ sáng liên tục với độ trễ < 1 giây, tự động nhả thức ăn chính xác theo lịch.',
    limitations:
      'Chưa tích hợp nguồn pin dự phòng UPS khi mất điện lưới.',
  },
  {
    id: 'pid-pso-lfc',
    code: '04 — CONTROL & AUTOMATION',
    title: 'Tối ưu bộ điều khiển PID bằng giải thuật PSO cho hệ LFC',
    category: 'Tự động hóa',
    year: '2026',
    summary:
      'Xây dựng mô hình điều khiển tải tần số (LFC) trên MATLAB/Simulink; ứng dụng thuật toán tối ưu bầy đàn (PSO) tối ưu thông số PID theo chỉ tiêu ITAE, nâng cao độ ổn định trước biến thiên tải.',
    tags: ['MATLAB', 'Simulink', 'PSO Control'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Mô hình hóa và tối ưu hóa bộ điều khiển ổn định tần số lưới điện (Load Frequency Control) khi xuất hiện nhiễu tải đột ngột.',
    role: 'Xây dựng sơ đồ khối hệ LFC trên Simulink và lập trình giải thuật tối ưu bầy đàn PSO tìm bộ tham số Kp, Ki, Kd.',
    techStack: 'MATLAB R2025b, Simulink, Particle Swarm Optimization (PSO)',
    architecture:
      'Mô hình LFC Simulink ↔ Hàm mục tiêu ITAE ↔ Thuật toán bầy đàn PSO cập nhật tham số PID → Đáp ứng quá độ tần số.',
    results:
      'Giảm rõ rệt độ vọt lố (overshoot) và rút ngắn thời gian xác lập của hệ thống so với phương pháp chỉnh định truyền thống.',
    limitations:
      'Đang mở rộng khảo sát cho hệ thống điện liên kết đa vùng có xét đến phi tuyến.',
  },
  {
    id: 'gesture-led-esp32',
    code: '05 — COMPUTER VISION & HARDWARE',
    title: 'Hệ thống điều khiển LED bằng cử chỉ tay (OpenCV & ESP32)',
    category: 'IoT',
    year: '2026',
    summary:
      'Sử dụng Python, OpenCV và MediaPipe nhận diện số lượng ngón tay qua webcam theo thời gian thực, truyền tín hiệu qua cổng nối tiếp PySerial để bật/tắt 5 đèn LED trên vi điều khiển ESP32.',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'ESP32'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Kết nối thị giác máy tính trên máy tính với phần cứng vi điều khiển ESP32 để điều khiển thiết bị không chạm thông qua đếm số ngón tay.',
    role: 'Lập trình thuật toán đếm ngón tay từ 21 điểm mốc bàn tay MediaPipe, giao tiếp UART PySerial và viết firmware điều khiển LED trên ESP32.',
    techStack: 'Python, OpenCV, MediaPipe, PySerial, ESP32, Arduino IDE',
    architecture:
      'Webcam → MediaPipe nhận diện 21 khớp tay → Đếm số ngón tay (0–5) → PySerial (UART) → ESP32 điều khiển 5 LED tương ứng.',
    results:
      'Phản hồi bật/tắt chính xác 5 kênh LED trên phần cứng ngay lập tức theo cử chỉ bàn tay trước webcam.',
    limitations:
      'Phụ thuộc điều kiện ánh sáng môi trường của webcam và yêu cầu kết nối cáp Serial với máy tính.',
  },
  {
    id: 'cd4017-digital-lock',
    code: '06 — DIGITAL ELECTRONICS',
    title: 'Mạch khóa số điện tử bảo mật dùng IC CD4017',
    category: 'Tự động hóa',
    year: '2026',
    summary:
      'Thiết kế sơ đồ nguyên lý mạch đếm giải mã tuần tự dùng IC thập phân CD4017, tầng kích transistor và relay; mô phỏng hoạt động trên Proteus ISIS và thiết kế layout mạch in PCB.',
    tags: ['Proteus', 'PCB Design', 'CD4017'],
    github: 'https://github.com/nguyenvohoangphuc1404-max',
    overview:
      'Xây dựng mạch khóa điện tử thuần phần cứng không dùng vi điều khiển, hoạt động dựa trên nguyên lý dịch trạng thái của IC đếm thập phân CD4017.',
    role: 'Thiết kế sơ đồ nguyên lý, mô phỏng kiểm thử trên Proteus ISIS và xuất bản vẽ mạch in PCB.',
    techStack: 'IC CD4017, Transistor driver, Relay 5V, Proteus ISIS & ARES PCB',
    architecture:
      'Bàn phím nút nhấn mật khẩu → IC đếm giải mã CD4017 → Tầng khuếch đại Transistor → Đóng/ngắt Relay mở khóa.',
    results:
      'Mô phỏng hoạt động chính xác trình tự nhập mã đúng để kích hoạt relay và tự động reset khi bấm sai phím.',
    limitations:
      'Mật khẩu cố định theo đấu nối phần cứng trên chân IC, muốn đổi mã cần thay đổi thứ tự chân cắm.',
  },
];