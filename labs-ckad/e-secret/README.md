# Secret qua volume chỉ đọc và một biến môi trường

Domain: Môi trường, cấu hình và bảo mật · 5 phút · namespace `ck-sec`

## Cách làm

```bash
./lab ckad start e-secret   # dựng tình huống, đặt namespace ck-sec
# … làm bài …
./lab ckad check e-secret   # chấm
./lab ckad reset e-secret   # dọn
```

## Đề

Namespace ck-sec. Tạo Secret db có username=admin, password=s3cr3t.
Pod db-client (busybox:1.36, sleep 3600) mount Secret ở /etc/db chỉ đọc và có biến DB_USER lấy từ khóa username.
In ra giá trị password đã giải mã bằng kubectl.

## Gợi ý

k create secret generic --from-literal; jsonpath .data.password | base64 -d
