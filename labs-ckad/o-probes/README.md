# Đủ ba loại probe

Domain: Quan sát và bảo trì · 6 phút · namespace `ck-probe`

## Cách làm

```bash
./lab ckad start o-probes   # dựng tình huống, đặt namespace ck-probe
# … làm bài …
./lab ckad check o-probes   # chấm
./lab ckad reset o-probes   # dọn
```

## Đề

Namespace ck-probe. Tạo Pod web (nginx:1.27, port 80) có:
startupProbe tcpSocket cổng 80 (tối đa 30 lần, mỗi 2 giây),
readinessProbe httpGet / cổng 80 mỗi 5 giây,
livenessProbe exec "ls /usr/share/nginx/html" bắt đầu sau 5 giây, mỗi 10 giây.

## Gợi ý

Lấy YAML bằng k run --dry-run=client -o yaml rồi thêm ba khối probe
