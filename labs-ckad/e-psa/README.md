# Admission Pod Security: làm Pod hợp lệ với restricted

Domain: Môi trường, cấu hình và bảo mật · 6 phút · namespace `ck-psa`

## Cách làm

```bash
./lab ckad start e-psa   # dựng tình huống, đặt namespace ck-psa
# … làm bài …
./lab ckad check e-psa   # chấm
./lab ckad reset e-psa   # dọn
```

## Đề

Gắn label pod-security.kubernetes.io/enforce=restricted cho namespace ck-psa.
Tạo Pod hardened (busybox:1.36, sleep 3600) được admission chấp nhận.

## Gợi ý

Thiếu trường nào thì thông báo lỗi liệt kê đúng trường đó: thử --dry-run=server
