# DaemonSet chạy trên mọi node, kể cả control plane

Domain: Thiết kế và build ứng dụng · 4 phút · namespace `ck-ds`

## Cách làm

```bash
./lab ckad start b-ds   # dựng tình huống, đặt namespace ck-ds
# … làm bài …
./lab ckad check b-ds   # chấm
./lab ckad reset b-ds   # dọn
```

## Đề

Namespace ck-ds. Tạo DaemonSet node-agent (image busybox:1.36, lệnh sleep 3600) chạy một Pod trên mọi node,
kể cả node control plane đang có taint node-role.kubernetes.io/control-plane:NoSchedule.

## Gợi ý

Không có lệnh create daemonset: tạo Deployment dry-run rồi đổi kind, bỏ replicas và strategy, thêm toleration
