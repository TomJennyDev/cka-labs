# Build image, đổi tag và lưu ra file

Domain: Thiết kế và build ứng dụng · 6 phút

## Cách làm

```bash
./lab ckad start b-image   # dựng tình huống
# … làm bài …
./lab ckad check b-image   # chấm
./lab ckad reset b-image   # dọn
```

## Đề

Trong thư mục /opt/web có file index.html.
1. Viết Dockerfile dùng nginx:1.27-alpine, chép index.html vào /usr/share/nginx/html/.
2. Build image tên web:1.0 bằng podman (hoặc docker).
3. Gắn thêm tag registry.lab:5000/web:1.0 và lưu image web:1.0 ra file /opt/web-1.0.tar.

## Gợi ý

podman build -t, podman tag, podman save -o

## Tình huống được dựng sẵn (start chạy giúp bạn)

```bash
mkd /opt/web
echo '<h1>web 1.0</h1>' > /opt/web/index.html
```
