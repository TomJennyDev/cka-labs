# Canary 20% bằng số replicas

Domain: Triển khai ứng dụng · 6 phút · namespace `ck-canary`

## Cách làm

```bash
./lab ckad start d-canary   # dựng tình huống, đặt namespace ck-canary
# … làm bài …
./lab ckad check d-canary   # chấm
./lab ckad reset d-canary   # dọn
```

## Đề

Namespace ck-canary. Service api chọn app=api. Deployment api-stable (nginx:1.27, 4 replicas, track=stable)
và api-canary (nginx:1.28, 1 replica, track=canary), cả hai có label app=api, để khoảng 20% request vào bản mới.

## Gợi ý

Service chỉ chọn app=api nên phủ cả hai Deployment; tỉ lệ = số Pod
