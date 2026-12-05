# Lời giải: CronJob giữ lịch sử ngắn, không chạy chồng

```bash
k config set-context --current --namespace=ck-cron
k create cronjob report --image=busybox:1.36 --schedule='*/5 * * * *' -- sh -c 'date; echo report'
k patch cj report --type=merge -p '{"spec":{"successfulJobsHistoryLimit":2,"failedJobsHistoryLimit":1,"concurrencyPolicy":"Forbid"}}'
k create job report-manual --from=cronjob/report
k wait --for=condition=complete job/report-manual --timeout=90s && k logs job/report-manual
```
