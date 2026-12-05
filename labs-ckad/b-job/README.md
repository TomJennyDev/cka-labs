# Job chạy 5 lần, 2 Pod song song, có hạn giờ

Domain: Thiết kế và build ứng dụng · 4 phút · namespace `ck-jobs`

## Cách làm

```bash
./lab ckad start b-job   # dựng tình huống, đặt namespace ck-jobs
# … làm bài …
./lab ckad check b-job   # chấm
./lab ckad reset b-job   # dọn
```

## Đề

Namespace ck-jobs. Tạo Job calc với image busybox:1.36 chạy lệnh sh -c 'echo $((6*7))'.
Job phải hoàn thành 5 lần, tối đa 2 Pod chạy cùng lúc, thử lại tối đa 2 lần và bị dừng nếu chạy quá 60 giây.
Đợi Job xong và in kết quả của một Pod.

## Gợi ý

k create job --dry-run=client -o yaml rồi thêm completions, parallelism, backoffLimit, activeDeadlineSeconds
