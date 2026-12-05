# CronJob giữ lịch sử ngắn, không chạy chồng

Domain: Thiết kế và build ứng dụng · 4 phút · namespace `ck-cron`

## Cách làm

```bash
./lab ckad start b-cron   # dựng tình huống, đặt namespace ck-cron
# … làm bài …
./lab ckad check b-cron   # chấm
./lab ckad reset b-cron   # dọn
```

## Đề

Namespace ck-cron. Tạo CronJob report chạy mỗi 5 phút với image busybox:1.36, lệnh sh -c 'date; echo report'.
Chỉ giữ 2 Job thành công và 1 Job lỗi gần nhất, không cho hai lần chạy chồng lên nhau.
Sau đó chạy ngay một lần bằng tay thành Job tên report-manual.

## Gợi ý

successfulJobsHistoryLimit, failedJobsHistoryLimit, concurrencyPolicy: Forbid; k create job --from=cronjob/…
