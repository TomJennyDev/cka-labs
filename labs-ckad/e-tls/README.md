# Secret kiểu TLS từ cặp file

Domain: Môi trường, cấu hình và bảo mật · 4 phút · namespace `ck-sec`

## Cách làm

```bash
./lab ckad start e-tls   # dựng tình huống, đặt namespace ck-sec
# … làm bài …
./lab ckad check e-tls   # chấm
./lab ckad reset e-tls   # dọn
```

## Đề

Tạo khóa và chứng chỉ tự ký cho shop.lab bằng openssl (hạn 30 ngày), rồi tạo Secret shop-tls kiểu kubernetes.io/tls trong ck-sec.

## Gợi ý

openssl req -x509 -newkey rsa:2048 -nodes; k create secret tls --cert --key
