# Lấy log đúng container, đúng khoảng

Domain: Quan sát và bảo trì · 4 phút · namespace `ck-logs`

## Cách làm

```bash
./lab ckad start o-logs   # dựng tình huống, đặt namespace ck-logs
# … làm bài …
./lab ckad check o-logs   # chấm
./lab ckad reset o-logs   # dọn
```

## Đề

Namespace ck-logs. Tạo Pod counter (busybox:1.36) in "i: <date>" mỗi giây với i tăng dần.
Ghi 5 dòng log mới nhất vào /opt/counter.log. Cho biết lệnh lấy log của lần chạy trước nếu container đã restart.

## Gợi ý

k logs --tail=5 > file; k logs --previous
