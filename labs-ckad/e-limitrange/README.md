# LimitRange tự điền requests

Domain: Môi trường, cấu hình và bảo mật · 4 phút · namespace `ck-lr`

## Cách làm

```bash
./lab ckad start e-limitrange   # dựng tình huống, đặt namespace ck-lr
# … làm bài …
./lab ckad check e-limitrange   # chấm
./lab ckad reset e-limitrange   # dọn
```

## Đề

Namespace ck-lr. Tạo LimitRange defaults cho Container: defaultRequest cpu 100m / memory 128Mi,
default (limit) cpu 200m / memory 256Mi, max memory 512Mi. Tạo Pod plain (nginx:1.27) không khai resources
và xác nhận nó nhận giá trị mặc định.

## Gợi ý

LimitRange không có lệnh create: viết YAML; xem kết quả trong spec của Pod
