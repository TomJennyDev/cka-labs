# ConfigMap qua env, envFrom và volume

Domain: Môi trường, cấu hình và bảo mật · 6 phút · namespace `ck-cfg`

## Cách làm

```bash
./lab ckad start e-cm   # dựng tình huống, đặt namespace ck-cfg
# … làm bài …
./lab ckad check e-cm   # chấm
./lab ckad reset e-cm   # dọn
```

## Đề

Namespace ck-cfg. Tạo ConfigMap app-cfg có MODE=dev và LEVEL=info.
Tạo Pod cfg (busybox:1.36, sleep 3600): biến APP_MODE lấy từ khóa MODE, nạp toàn bộ app-cfg làm biến môi trường,
và mount app-cfg ở /etc/app.

## Gợi ý

valueFrom.configMapKeyRef, envFrom.configMapRef, volumes.configMap
