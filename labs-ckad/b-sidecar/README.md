# Sidecar đọc log qua emptyDir (sidecar kiểu mới)

Domain: Thiết kế và build ứng dụng · 6 phút · namespace `ck-multi`

## Cách làm

```bash
./lab ckad start b-sidecar   # dựng tình huống, đặt namespace ck-multi
# … làm bài …
./lab ckad check b-sidecar   # chấm
./lab ckad reset b-sidecar   # dọn
```

## Đề

Namespace ck-multi. Tạo Pod app gồm:
- container app (busybox:1.36) ghi một dòng date vào /var/log/app/app.log mỗi 2 giây;
- sidecar log-tail (busybox:1.36) chạy tail -F /var/log/app/app.log, khai báo là init container có restartPolicy: Always;
- cả hai dùng chung volume emptyDir tên logs.
Kiểm tra log của log-tail có dữ liệu.

## Gợi ý

Sidecar kiểu mới nằm trong initContainers với restartPolicy: Always, khởi động trước và chạy suốt đời Pod
