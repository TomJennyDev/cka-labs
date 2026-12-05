# NetworkPolicy chỉ cho Pod có nhãn truy cập database

Domain: Service và mạng · 7 phút · namespace `ck-np`

## Cách làm

```bash
./lab ckad start n-netpol   # dựng tình huống, đặt namespace ck-np
# … làm bài …
./lab ckad check n-netpol   # chấm
./lab ckad reset n-netpol   # dọn
```

## Đề

Namespace ck-np. Pod db (nginx:1.27, label app=db). Tạo NetworkPolicy db-allow: Pod db chỉ nhận kết nối cổng 80
từ Pod có label access=granted trong cùng namespace. Kiểm tra bằng hai Pod busybox tạm, một có nhãn, một không.

## Gợi ý

podSelector chọn Pod được bảo vệ; ingress.from.podSelector chọn Pod được phép; policyTypes [Ingress]
