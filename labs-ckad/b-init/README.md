# Init container chuẩn bị nội dung cho nginx

Domain: Thiết kế và build ứng dụng · 5 phút · namespace `ck-multi`

## Cách làm

```bash
./lab ckad start b-init   # dựng tình huống, đặt namespace ck-multi
# … làm bài …
./lab ckad check b-init   # chấm
./lab ckad reset b-init   # dọn
```

## Đề

Namespace ck-multi. Tạo Pod web với container nginx (nginx:1.27) phục vụ /usr/share/nginx/html.
Thêm init container prepare (busybox:1.36) ghi chữ "Hello CKAD" vào index.html của một emptyDir dùng chung,
để nginx trả về nội dung đó.

## Gợi ý

Init container ghi vào emptyDir mount ở /work, nginx mount cùng volume ở /usr/share/nginx/html
