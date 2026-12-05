# Tìm và gỡ release Helm đang lỗi

Domain: Triển khai ứng dụng · 4 phút

## Cách làm

```bash
./lab ckad start d-helm-find   # dựng tình huống
# … làm bài …
./lab ckad check d-helm-find   # chấm
./lab ckad reset d-helm-find   # dọn
```

## Đề

Trên cluster có release bị kẹt ở trạng thái pending-install hoặc failed. Tìm chúng ở mọi namespace,
ghi tên release và namespace vào /opt/broken-releases.txt rồi gỡ chúng.

## Gợi ý

helm list -A --pending --failed; helm uninstall -n

## Tình huống được dựng sẵn (start chạy giúp bạn)

```bash
helm create /tmp/ck-bad >/dev/null
helm install stuck /tmp/ck-bad -n ck-helm --create-namespace --set image.tag=khong-ton-tai --wait --timeout 20s >/dev/null 2>&1 || true
helm list -n ck-helm -a
```
