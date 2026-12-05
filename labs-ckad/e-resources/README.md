# Requests, limits và lớp QoS

Domain: Môi trường, cấu hình và bảo mật · 4 phút · namespace `ck-res`

## Cách làm

```bash
./lab ckad start e-resources   # dựng tình huống, đặt namespace ck-res
# … làm bài …
./lab ckad check e-resources   # chấm
./lab ckad reset e-resources   # dọn
```

## Đề

Namespace ck-res. Tạo Pod g (nginx:1.27) có QoS Guaranteed với 100m CPU, 128Mi RAM
và Pod b (nginx:1.27) có QoS Burstable: requests 50m/64Mi, limits memory 256Mi.

## Gợi ý

Guaranteed: mọi container requests = limits cho cả CPU và RAM
