# Hướng Dẫn Vận Hành Miễn Phí 0₫/Tháng (Google Sheets + Netlify/Vercel)

## Bước 1: Tạo Database Google Sheets (2 phút)
1. Tạo một file **Google Sheets** mới trên Google Drive của shop (ví dụ: `Database_Thanh_Huong_Shop`).
2. Trên thanh menu của Google Sheets, chọn **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Xóa hết mã mặc định trong trình soạn thảo, mở file `Code.gs` trong gói này, copy toàn bộ và dán vào.
4. Sửa `ADMIN_USER`, `ADMIN_PASS` (và `NOTIFY_EMAIL` nếu muốn nhận email báo đơn mới) ở đầu file `Code.gs`, rồi bấm **Lưu (Ctrl+S)**.
5. Bấm **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)**:
   - Chọn loại: **Ứng dụng web (Web app)**
   - Thực thi dưới dạng: **Tôi (Me)**
   - Ai có quyền truy cập: **Bất kỳ ai (Anyone)**
   - Bấm **Triển khai (Deploy)** → Cấp quyền truy cập → Copy đường link **Web app URL** (dạng `https://script.google.com/macros/s/.../exec`).

## Bước 2: Gắn Web App URL vào 2 file giao diện
1. Mở `index.html` và `admin.html` bằng VS Code.
2. Tìm dòng `const GAS_WEBAPP_URL = '';` ở phần đầu `<script>` của cả 2 file và dán đường link **Web app URL** vừa copy vào giữa dấu nháy đơn:
   ```js
   const GAS_WEBAPP_URL = 'https://script.google.com/macros/s/xxxxxx/exec';
   ```
3. Lưu lại cả 2 file.

## Bước 3: Đưa lên mạng miễn phí 0₫ (Netlify hoặc Vercel)
1. Truy cập [app.netlify.com/drop](https://app.netlify.com/drop) (đăng nhập miễn phí bằng Google/GitHub).
2. Kéo thả cả thư mục chứa `index.html` và `admin.html` vào trang Netlify Drop.
3. Ngay lập tức bạn sẽ có đường link HTTPS chạy thật 24/7:
   - Trang khách hàng: `https://ten-shop-cua-ban.netlify.app`
   - Trang quản trị Admin: `https://ten-shop-cua-ban.netlify.app/admin.html`
