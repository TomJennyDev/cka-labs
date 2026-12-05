# Blue/green bằng cách đổi selector của Service

Domain: Triển khai ứng dụng · 7 phút · namespace `ck-bg`

## Cách làm

```bash
./lab ckad start d-bluegreen   # dựng tình huống, đặt namespace ck-bg
# … làm bài …
./lab ckad check d-bluegreen   # chấm
./lab ckad reset d-bluegreen   # dọn
```

## Đề

Namespace ck-bg. Deployment shop-blue (nginx:1.27, 2 replicas, label app=shop, version=blue)
và Service shop (ClusterIP, port 80) chọn app=shop, version=blue.
Tạo shop-green (nginx:1.28, 2 replicas, version=green), đợi Ready, chuyển Service sang green rồi xóa shop-blue.

## Gợi ý

Deployment cần label riêng trong template; k patch svc để đổi selector
