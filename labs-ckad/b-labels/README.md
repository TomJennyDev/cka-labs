# Label, selector và annotation

Domain: Thiết kế và build ứng dụng · 4 phút · namespace `ck-labels`

## Cách làm

```bash
./lab ckad start b-labels   # dựng tình huống, đặt namespace ck-labels
# … làm bài …
./lab ckad check b-labels   # chấm
./lab ckad reset b-labels   # dọn
```

## Đề

Namespace ck-labels. Tạo 3 Pod nginx1, nginx2, nginx3 (nginx:1.27) có label app=v1.
Đổi label của nginx2 thành app=v2, thêm tier=web cho mọi Pod có app là v1 hoặc v2,
gắn annotation owner=marketing cho Pod app=v2, rồi liệt kê Pod có cột APP.

## Gợi ý

k label --overwrite; selector dạng tập hợp: -l 'app in (v1,v2)'; k get -L app
