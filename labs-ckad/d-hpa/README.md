# Scale và HorizontalPodAutoscaler

Domain: Triển khai ứng dụng · 4 phút · namespace `ck-hpa`

## Cách làm

```bash
./lab ckad start d-hpa   # dựng tình huống, đặt namespace ck-hpa
# … làm bài …
./lab ckad check d-hpa   # chấm
./lab ckad reset d-hpa   # dọn
```

## Đề

Namespace ck-hpa. Tạo Deployment load (nginx:1.27) với requests cpu=50m, scale lên 3 replicas,
rồi tạo HPA giữ từ 2 tới 6 Pod, mục tiêu CPU 70%.

## Gợi ý

HPA tính % trên requests: không có requests thì TARGETS là <unknown>
