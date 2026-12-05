# ResourceQuota chặn Pod quá tay

Domain: Môi trường, cấu hình và bảo mật · 5 phút · namespace `ck-quota`

## Cách làm

```bash
./lab ckad start e-quota   # dựng tình huống, đặt namespace ck-quota
# … làm bài …
./lab ckad check e-quota   # chấm
./lab ckad reset e-quota   # dọn
```

## Đề

Namespace ck-quota. Tạo ResourceQuota team với requests.cpu=1, requests.memory=1Gi, limits.cpu=2, limits.memory=2Gi, pods=3.
Thử tạo Pod big xin requests cpu=2 (sẽ bị từ chối), rồi tạo Pod small (nginx:1.27) requests 500m/512Mi, limits 1/1Gi.

## Gợi ý

k create quota --hard=…; k describe quota xem Used/Hard
