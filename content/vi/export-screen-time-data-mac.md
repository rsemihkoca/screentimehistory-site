---
title: Cách xuất dữ liệu Thời gian sử dụng trên Mac
description: Mac không có nút xuất Thời gian sử dụng. Bạn có thể ghi lại báo cáo, đọc cơ sở dữ liệu bằng sqlite3 sau khi cấp quyền, hoặc dùng ứng dụng.
question: Làm sao để xuất dữ liệu Thời gian sử dụng trên Mac?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Cài đặt hệ thống không thể xuất Thời gian sử dụng.** Khung Thời gian sử dụng trên Mac không có tùy chọn xuất, chia sẻ hay lưu. Để lấy dữ liệu ra, bạn có thể tự sao chép báo cáo, dùng Terminal đọc cơ sở dữ liệu bên dưới hoặc dùng ứng dụng đọc dữ liệu Thời gian sử dụng. Mọi cách đều chỉ lấy được những gì Apple còn giữ, tức khoảng bốn tuần gần nhất.

## Cách 1: sao chép báo cáo từ Cài đặt hệ thống

1. Chọn **menu Apple > Cài đặt hệ thống** rồi bấm **Thời gian sử dụng** trong thanh bên.
2. Bấm **Hoạt động ứng dụng & web**.
3. Chọn một thiết bị hoặc **Tất cả thiết bị** từ menu bật lên **Thiết bị**.
4. Dùng menu bật lên chọn ngày để chuyển giữa một ngày và một tuần, rồi dùng các nút mũi tên để lùi về trước.
5. Dùng menu bật lên **Hiển thị** dưới biểu đồ để liệt kê ứng dụng hoặc danh mục.
6. Chụp màn hình (**Shift-Command-4**, rồi kéo chọn vùng cửa sổ) hoặc nhập số liệu vào bảng tính.

Bạn có thể sao chép các khung **Thông báo** và **Mở máy** trong Thời gian sử dụng theo cách tương tự. Trang [Xem Hoạt động ứng dụng & web trong Thời gian sử dụng trên Mac](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac) của Apple giải thích từng thành phần điều khiển.

Cách này phù hợp nếu chỉ cần vài tổng số theo tuần. Nếu cần số liệu từng ứng dụng trong nhiều ngày, việc làm thủ công sẽ mất thời gian.

## Cách 2: tự đọc cơ sở dữ liệu (nâng cao)

macOS ghi lại hoạt động sử dụng ứng dụng trong các cơ sở dữ liệu hệ thống, nổi tiếng nhất là `knowledgeC.db` tại `~/Library/Application Support/Knowledge/knowledgeC.db`. Đây là tệp SQLite và macOS có sẵn công cụ dòng lệnh `sqlite3`, nên bạn có thể truy vấn rồi lưu kết quả.

Các bước chính:

- Cấp cho Terminal quyền truy cập đầy đủ vào ổ đĩa tại **Cài đặt hệ thống > Quyền riêng tư & Bảo mật > Quyền truy cập đầy đủ vào ổ đĩa**. Nếu chưa cấp, macOS sẽ chặn Terminal đọc tệp.
- Sao chép cơ sở dữ liệu (và các tệp nằm cạnh có tên kết thúc bằng `-wal` và `-shm`) vào thư mục riêng. Chỉ thao tác trên bản sao.
- Chạy truy vấn cộng thời gian sử dụng theo từng ứng dụng, từng ngày và chuyển đổi dấu thời gian, vốn đếm số giây kể từ ngày 1 tháng 1 năm 2001.

Các lệnh đầy đủ cùng truy vấn mẫu nằm ở [xuất Thời gian sử dụng ra CSV](/screen-time-csv-export/). Ý nghĩa của các bảng được giải thích tại [knowledgeC.db và Thời gian sử dụng](/knowledgec-db-screen-time/).

Hãy hiểu rõ giới hạn trước khi bắt đầu. Apple không công bố tài liệu về các cơ sở dữ liệu này. Từ macOS 13, nhiều dữ liệu sử dụng còn được ghi vào kho mới tên Biome (trong `~/Library/Biome`), nên `knowledgeC.db` có thể không chứa mọi thứ báo cáo Thời gian sử dụng hiển thị, và tổng số bạn tính có thể không khớp hoàn toàn với Apple. Định dạng có thể đổi sau bất kỳ bản cập nhật macOS nào, và các bản ghi cũng chỉ bao phủ khoảng thời gian ngắn như báo cáo.

## Cách 3: dùng ứng dụng đọc dữ liệu Thời gian sử dụng

Một ứng dụng có quyền truy cập đầy đủ vào ổ đĩa có thể đọc thay bạn, lưu dữ liệu từng ngày và xuất sau này. Quyền này là bắt buộc vì đây là cách duy nhất macOS cho phép ứng dụng đọc dữ liệu Thời gian sử dụng.

## Bao gồm dữ liệu iPhone

Mac chỉ có dữ liệu sử dụng iPhone khi **Chia sẻ trên các thiết bị** được bật trên cả iPhone (**Cài đặt > Thời gian sử dụng**) lẫn Mac (**Cài đặt hệ thống > Thời gian sử dụng**), và cả hai dùng cùng Tài khoản Apple. Khi đó, iPhone xuất hiện trong menu bật lên **Thiết bị** và dữ liệu sử dụng của nó có trên Mac. Xem [xuất dữ liệu từ iPhone](/export-screen-time-data-iphone/).

## Câu hỏi thường gặp

### Cấp cho Terminal quyền truy cập đầy đủ vào ổ đĩa có an toàn không?

Quyền này cho phép mọi thứ bạn chạy trong Terminal đọc các tệp được bảo vệ, nên chỉ cấp khi cần và tắt lại sau đó tại **Quyền riêng tư & Bảo mật > Quyền truy cập đầy đủ vào ổ đĩa**. Truy vấn trên bản sao cơ sở dữ liệu không làm thay đổi dữ liệu Thời gian sử dụng của bạn.

### Vì sao không thể xuất dữ liệu cũ hơn?

Vì dữ liệu đó không còn nữa. Sau khoảng bốn tuần, Apple xóa dữ liệu Thời gian sử dụng khỏi cả báo cáo lẫn các bản ghi bên dưới.

### Có thể chỉ xuất Thời gian sử dụng của một ứng dụng không?

Có. Với cách đọc cơ sở dữ liệu, bạn có thể lọc truy vấn theo mã định danh gói của ứng dụng. Trong Cài đặt hệ thống, chọn ứng dụng trong menu bật lên **Hiển thị** rồi sao chép số liệu của nó.

## Screen Time History giúp được gì?

[Screen Time History](/) là ứng dụng Mac dành cho macOS 14 trở lên, đọc dữ liệu Thời gian sử dụng bằng quyền truy cập đầy đủ vào ổ đĩa, lưu từng ngày kể từ khi cài đặt (bao gồm iPhone khi bật Chia sẻ trên các thiết bị) và xuất thời gian theo từng ứng dụng, từng ngày cho toàn bộ lịch sử. Ứng dụng không thể xuất những ngày Apple đã xóa trước khi bạn cài đặt.
