# ServiceAccount riêng, chỉ được đọc Pod

Domain: Môi trường, cấu hình và bảo mật · 6 phút · namespace `ck-rbac`

## Cách làm

```bash
./lab ckad start e-sa   # dựng tình huống, đặt namespace ck-rbac
# … làm bài …
./lab ckad check e-sa   # chấm
./lab ckad reset e-sa   # dọn
```

## Đề

Namespace ck-rbac. Tạo ServiceAccount reader, Role pod-reader (get, list, watch pods) và RoleBinding gắn hai thứ đó.
Tạo Pod viewer (busybox:1.36, sleep 3600) dùng SA reader. Xác nhận SA đọc được Pod nhưng không xóa được.

## Gợi ý

k create sa/role/rolebinding --serviceaccount=ck-rbac:reader; k auth can-i --as=system:serviceaccount:…
