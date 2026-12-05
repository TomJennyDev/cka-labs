# Rolling update có ghi nguyên nhân, rồi quay lại bản cũ

Domain: Triển khai ứng dụng · 6 phút · namespace `ck-roll`

## Cách làm

```bash
./lab ckad start d-rolling   # dựng tình huống, đặt namespace ck-roll
# … làm bài …
./lab ckad check d-rolling   # chấm
./lab ckad reset d-rolling   # dọn
```

## Đề

Namespace ck-roll. Tạo Deployment web (nginx:1.27, 3 replicas) với maxSurge 1, maxUnavailable 0.
Cập nhật lên nginx:1.28 và ghi change-cause "upgrade to 1.28".
Xem lịch sử rollout, rồi quay lại revision 1 và xác nhận image là nginx:1.27.

## Gợi ý

k annotate deploy web kubernetes.io/change-cause=…; k rollout history; k rollout undo --to-revision=1
