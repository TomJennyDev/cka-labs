# Lời giải: Build image, đổi tag và lưu ra file

```bash
cd /opt/web
cat > Dockerfile <<'EOF'
FROM nginx:1.27-alpine
COPY index.html /usr/share/nginx/html/
EOF
podman build -t web:1.0 .
podman tag web:1.0 registry.lab:5000/web:1.0
podman save -o /opt/web-1.0.tar web:1.0
podman images | grep web            # kiểm tra
podman image history web:1.0        # mỗi dòng Dockerfile một layer
```
