# Thun Game Developer Portfolio

Portfolio cá nhân dành cho vị trí **Lập trình Game (Game Developer / Programmer)**.

## Hệ thống CI/CD
- Tự động đồng bộ lên iNET WordPress Hosting (WP-H1) qua **GitHub Actions** & **FTPS**.
- Nhánh triển khai: `main`.
- Trang chủ nằm trong `portfolio.php`; `.htaccess` dùng `DirectoryIndex` và rewrite `/index.php` tới tệp này để tránh cập nhật WordPress ghi đè trang portfolio.
- Sau mỗi triển khai, Actions kiểm tra nội dung trang chủ, URL dự án và tài nguyên CSS/JS. Có thể kiểm tra thủ công bằng `node .github/scripts/verify-site.mjs`.
- FTP deploy so sánh với tệp trạng thái lần triển khai trước, không tự phát hiện mọi thay đổi ngoài Git trên hosting. Nếu tệp bị thay trên host, cần khôi phục tệp hoặc triển khai bản sửa có nội dung mới.

## Công nghệ sử dụng
- **Backend & Routing**: PHP 8.x
- **Dữ liệu**: Flat-file JSON (Quản lý dự án game & đa ngôn ngữ qua Git)
- **Frontend**: Vanilla HTML5, CSS3 (Design Tokens, Glassmorphism, Theme Dark/Light), Modern JavaScript
