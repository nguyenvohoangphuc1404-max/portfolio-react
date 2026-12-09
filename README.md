
# Portfolio v2 – React

**Sinh viên:** Nguyễn Võ Hoàng Phúc

**Môn học:** PHY10615 – Phát triển ứng dụng web

## Giới thiệu

Website Portfolio cá nhân giới thiệu hồ sơ học tập,
kỹ năng chuyên môn và 9 dự án thuộc các lĩnh vực
Vật lý Tin học, Quang học, IoT, Tự động hóa,
AI và Phát triển Web.

## Công nghệ sử dụng

- React
- Vite
- JavaScript (JSX)
- Tailwind CSS v4
- HTML5 và SVG
- GitHub REST API
- ESLint
- Vercel

## Tính năng chính

- Hiển thị thông tin cá nhân và kỹ năng chuyên môn.
- Danh sách 9 dự án có hình ảnh minh họa.
- Lọc dự án theo lĩnh vực bằng React State.
- Hộp thoại hiển thị thông tin chi tiết dự án.
- Chuyển đổi giao diện sáng/tối.
- Biểu đồ SVG tương tác cho cảm biến LM35 và LDR.
- Thay đổi số mẫu và loại biểu đồ đường/cột.
- Tính toán giá trị trung bình, lớn nhất và nhỏ nhất.
- Sao chép dữ liệu CSV.
- Hiển thị repository thông qua GitHub API.
- Lưu cache dữ liệu GitHub trong 30 phút.
- Form liên hệ sử dụng Controlled Component.
- Giao diện responsive.

## Cấu trúc Component

- Header: Thanh điều hướng.
- Hero: Giới thiệu thông tin cá nhân.
- About: Kỹ năng và thông tin học tập.
- ProjectList: Danh sách dự án.
- ProjectCard: Thẻ hiển thị dự án.
- ProjectVisual: Hình ảnh minh họa dự án.
- ProjectDialog: Hộp thoại chi tiết dự án.
- TagFilter: Lọc dự án theo lĩnh vực.
- LineChart: Trực quan hóa dữ liệu bằng SVG.
- ContactForm: Biểu mẫu liên hệ.
- GitHubRepos: Hiển thị kho mã nguồn GitHub.
- RepoSkeleton: Giao diện chờ tải dữ liệu.
- ThemeToggle: Chuyển đổi giao diện sáng/tối.

## Quản lý dữ liệu và tương tác

- Sử dụng useState để quản lý trạng thái giao diện.
- Sử dụng useEffect để tải dữ liệu từ GitHub API.
- Sử dụng props để truyền dữ liệu giữa các component.
- Tách dữ liệu dự án và dữ liệu cảm biến thành file riêng.
- Không thao tác DOM trực tiếp bằng document.querySelector.

Dữ liệu cảm biến được sử dụng để minh họa chức năng
trực quan hóa và xử lý dữ liệu.

## Hướng dẫn chạy

Cài đặt thư viện:

    npm install

Chạy môi trường phát triển:

    npm run dev

Kiểm tra mã nguồn:

    npm run lint

Tạo bản production:

    npm run build

## Kết quả kiểm tra

- ESLint: Không lỗi, không cảnh báo.
- Production build: Thành công.

## Liên kết nộp bài

- GitHub: https://github.com/nguyenvohoangphuc1404-max/portfolio-react
- Vercel: https://portfolio-react-khaki-iota.vercel.app
