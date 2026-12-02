---
title: Có thể xuất Thời gian sử dụng ra CSV không?
description: Thời gian sử dụng không có nút xuất CSV. Trên Mac, bạn có thể dùng sqlite3 đọc knowledgeC.db; trên iPhone, cần chụp màn hình rồi nhập số liệu.
question: Làm sao để xuất dữ liệu Thời gian sử dụng thành tệp CSV?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Không xuất trực tiếp từ Thời gian sử dụng của Apple được; tính năng này không hỗ trợ CSV hay bất kỳ dạng xuất nào khác.** Trên Mac, bạn có thể tự tạo CSV bằng cách truy vấn cơ sở dữ liệu hệ thống `knowledgeC.db` với công cụ `sqlite3` có sẵn, sau khi cấp cho Terminal quyền truy cập đầy đủ vào ổ đĩa. Dữ liệu chỉ bao gồm khoảng bốn tuần gần nhất và số liệu có thể không khớp hoàn toàn với báo cáo của Apple. Nếu không có Mac, cách duy nhất là nhập số liệu từ ảnh chụp màn hình vào bảng tính.

## Tạo CSV từ knowledgeC.db trên Mac

1. Mở **menu Apple > Cài đặt hệ thống > Quyền riêng tư & Bảo mật > Quyền truy cập đầy đủ vào ổ đĩa**, bật cho **Terminal** (dùng nút **+** để thêm nếu chưa có trong danh sách), rồi thoát và mở lại Terminal.
2. Tạo thư mục làm việc: `mkdir -p ~/Desktop/screentime-copy`
3. Sao chép cơ sở dữ liệu cùng các tệp đi kèm để không chạm vào bản đang được hệ thống sử dụng: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Kiểm tra bản sao mở được: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` phải liệt kê các bảng, trong đó có `ZOBJECT` và `ZSOURCE`.
5. Chạy truy vấn bên dưới với đầu ra CSV, chuyển kết quả vào một tệp trên Màn hình nền.
6. Mở `screen-time.csv` bằng Numbers hoặc Excel.
7. Tắt lại quyền truy cập đầy đủ vào ổ đĩa của Terminal nếu không còn cần.

Truy vấn cộng thời gian sử dụng theo từng ngày và từng ứng dụng. Dấu thời gian trong cơ sở dữ liệu dùng thời gian tuyệt đối của Mac, tính bằng giây kể từ ngày 1 tháng 1 năm 2001, nên cộng 978307200 sẽ chuyển sang thời gian Unix thông thường:

```
sqlite3 -header -csv ~/Desktop/screentime-copy/knowledgeC.db "
SELECT
  date(o.ZSTARTDATE + 978307200, 'unixepoch', 'localtime') AS day,
  o.ZVALUESTRING AS app,
  ROUND(SUM(o.ZENDDATE - o.ZSTARTDATE) / 60.0, 1) AS minutes,
  s.ZDEVICEID AS device
FROM ZOBJECT o
LEFT JOIN ZSOURCE s ON o.ZSOURCE = s.Z_PK
WHERE o.ZSTREAMNAME = '/app/usage'
GROUP BY day, app, device
ORDER BY day, minutes DESC;
" > ~/Desktop/screen-time.csv
```

`app` là mã định danh gói, chẳng hạn `com.apple.Safari`. `device` phân biệt các dòng từ thiết bị khác nhau khi có dữ liệu của thiết bị khác. Thời gian dùng trang web nằm trong stream riêng `/app/webUsage`, có thể truy vấn theo cách tương tự.

## Đọc kết quả một cách thận trọng

- **Chỉ có khoảng thời gian ngắn.** Cơ sở dữ liệu được dọn theo lịch gần giống báo cáo, nên bạn lấy được khoảng bốn tuần. Hãy chạy lại định kỳ và giữ từng CSV nếu muốn lịch sử dài hơn.
- **Có thể không khớp Thời gian sử dụng.** Từ macOS 13, Apple còn ghi nhiều dữ liệu sử dụng vào kho mới tên Biome (`~/Library/Biome`), có định dạng không được công bố. Tùy phiên bản macOS, `knowledgeC.db` có thể thiếu một phần hoạt động, và các phiên chồng lấn hoặc rất ngắn được tính khác báo cáo của Apple.
- **Có thể ngừng hoạt động.** Apple không công bố tài liệu về các bảng này; bản cập nhật có thể đổi tên hoặc làm chúng trống. Nếu truy vấn không trả về gì, kiểm tra `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` để xem phiên bản của bạn lưu những stream nào.
- **“Operation not permitted”** nghĩa là Terminal chưa có quyền truy cập đầy đủ vào ổ đĩa, hoặc bạn chưa khởi động lại Terminal sau khi cấp quyền.

Tìm hiểu thêm về tệp tại [knowledgeC.db và Thời gian sử dụng](/knowledgec-db-screen-time/).

## Không có Mac: chụp màn hình và ghi chép thủ công

Trên iPhone không có tệp để truy vấn. Thay vào đó:

- Mở **Cài đặt > Thời gian sử dụng > Trung bình hàng ngày** (trên iOS 26 trở về trước: **Xem Hoạt động ứng dụng & web**), chụp từng chế độ **Tuần** hoặc **Ngày** cùng danh sách **Dùng nhiều nhất**.
- Tạo bảng tính có các cột ngày, ứng dụng và số phút, rồi nhập số liệu. Văn bản trực tiếp cho phép sao chép số ngay từ ảnh chụp màn hình.
- Lưu tệp dưới dạng CSV từ Numbers (**Tệp > Xuất sang > CSV**) hoặc Google Trang tính.

Cách này khá mất công với dữ liệu từng ứng dụng mỗi ngày, nhưng thực tế nếu chỉ cần tổng số theo tuần. Bạn cũng có thể bật **Chia sẻ trên các thiết bị** để dữ liệu iPhone đến Mac, rồi dùng cách ở trên. Xem [xuất dữ liệu từ iPhone](/export-screen-time-data-iphone/).

## Screen Time History giúp được gì?

[Screen Time History](/) là ứng dụng Mac đọc cùng dữ liệu Thời gian sử dụng bằng quyền truy cập đầy đủ vào ổ đĩa, nên bạn không cần Terminal hay SQL. Ứng dụng lưu từng ngày kể từ khi cài đặt, bao gồm iPhone khi bật Chia sẻ trên các thiết bị, và xuất thời gian theo từng ứng dụng, từng ngày cho toàn bộ lịch sử. Không thể xuất những ngày Apple đã xóa trước khi cài đặt.
