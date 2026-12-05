# Tắt token tự gắn và xin token có hạn

Domain: Môi trường, cấu hình và bảo mật · 3 phút · namespace `ck-rbac`

## Cách làm

```bash
./lab ckad start e-token   # dựng tình huống, đặt namespace ck-rbac
# … làm bài …
./lab ckad check e-token   # chấm
./lab ckad reset e-token   # dọn
```

## Đề

Namespace ck-rbac. Tạo ServiceAccount batch với automountServiceAccountToken: false.
Xin một token cho batch có hạn 10 phút và lưu vào /opt/batch.token.

## Gợi ý

k patch sa; k create token --duration
