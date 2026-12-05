# SecurityContext không root, không leo quyền

Domain: Môi trường, cấu hình và bảo mật · 6 phút · namespace `ck-secctx`

## Cách làm

```bash
./lab ckad start e-secctx   # dựng tình huống, đặt namespace ck-secctx
# … làm bài …
./lab ckad check e-secctx   # chấm
./lab ckad reset e-secctx   # dọn
```

## Đề

Namespace ck-secctx. Pod secure (busybox:1.36, sleep 3600) chạy với user 1000, group 3000, fsGroup 2000, runAsNonRoot.
Container không được leo quyền, root filesystem chỉ đọc, bỏ mọi capability.
Mount emptyDir ở /tmp để vẫn ghi được file tạm.

## Gợi ý

runAsUser, runAsGroup, fsGroup, runAsNonRoot ở cấp Pod; allowPrivilegeEscalation, readOnlyRootFilesystem, capabilities ở cấp container
