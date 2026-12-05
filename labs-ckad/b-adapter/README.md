# Adapter đổi định dạng đầu ra

Domain: Thiết kế và build ứng dụng · 6 phút · namespace `ck-multi`

## Cách làm

```bash
./lab ckad start b-adapter   # dựng tình huống, đặt namespace ck-multi
# … làm bài …
./lab ckad check b-adapter   # chấm
./lab ckad reset b-adapter   # dọn
```

## Đề

Namespace ck-multi. Pod metrics có container app (busybox:1.36) cứ 3 giây ghi một dòng dạng "cpu=37,mem=512" vào /var/log/raw.log.
Thêm container adapter (busybox:1.36) đọc file đó và in ra stdout dạng "CPU 37% MEM 512Mi". Lệnh cho adapter được cho sẵn (đề thi thật cũng thường cho sẵn lệnh, phần bị chấm là YAML):
  tail -F /var/log/raw.log | awk -F'[=,]' '{print "CPU " $2 "% MEM " $4 "Mi"; fflush()}'
Việc của bạn: viết Pod có hai container dùng chung một volume emptyDir gắn ở /var/log.

## Gợi ý

Khai volumes: [{name: logs, emptyDir: {}}] ở spec, rồi volumeMounts cùng tên ở cả hai container. Lệnh adapter đặt trong command: ["sh", "-c", "..."]
