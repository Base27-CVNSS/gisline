# GISLINE

WebGIS tiếng Việt để đọc một hồ sơ giả lập về tài khoản ChatGPT Plus được rao bán giá thấp. Chọn một sự kiện trên bản đồ hoặc trong dòng thời gian để xem giả thuyết, liên hệ và chứng cứ cần đối chiếu. Bộ lọc giai đoạn áp dụng đồng thời cho hai chế độ xem.

Mở `index.html` bằng trình duyệt, hoặc chạy `python3 -m http.server 8000` tại thư mục này rồi mở http://localhost:8000. Ứng dụng chạy ngoại tuyến, không cần khóa API.

Dữ liệu sự kiện nằm trong `app.js`. Thứ tự và thời gian là giả lập. Tọa độ đại diện quốc gia, đường nối biểu thị quan hệ trong hồ sơ mẫu. Mô tả do người dùng cung cấp chưa được kiểm chứng. Giai đoạn đối soát là phần bổ sung cho việc xem xét chứng cứ.

Bản đồ nền được giản lược từ dữ liệu Natural Earth (public domain) trong world_map.gpkg của QGIS. Phép chiếu trụ cách đều, kinh độ/vĩ độ WGS84.
